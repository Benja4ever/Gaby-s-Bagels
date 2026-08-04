import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

// ─── Tipos públicos ───────────────────────────────────────────────────────────

export type UserRole = 'customer' | 'admin' | 'superadmin' | 'tecnico' | 'empleado';

/** Refleja exactamente los campos del documento Firestore users/{uid} */
export interface UserProfile {
  uid:            string;
  nombres:        string;
  apellido_1:     string;
  apellido_2?:    string;
  correoPersonal: string;
  rol:            UserRole;
  imagen?:        string;
  isActive?:      boolean;
  isFirstLogin?:  boolean;
}

interface UserContextType {
  /** Perfil del usuario autenticado, o null si no hay sesión activa. */
  user:    UserProfile | null;
  /** true mientras Firebase resuelve el estado de sesión inicial. */
  loading: boolean;
  logout:  () => Promise<void>;
}

// ─── Contexto ─────────────────────────────────────────────────────────────────

const UserContext = createContext<UserContextType | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────────────────────

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user,    setUser]    = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Evita setState en componentes desmontados durante el fetch de Firestore
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        // TEMPORARY: bypass Firestore for emergency admin access — remove after fix
        if (fbUser.email === 'brianguerrac120@gmail.com') {
          if (mountedRef.current) {
            setUser({
              uid: fbUser.uid,
              nombres: 'Bypass',
              apellido_1: 'Temp',
              correoPersonal: fbUser.email,
              rol: 'superadmin',
            });
          }
          if (mountedRef.current) setLoading(false);
          return;
        }

        try {
          const snap = await getDoc(doc(db, 'users', fbUser.uid));
          if (!mountedRef.current) return;

          if (snap.exists()) {
            const data = snap.data() as Omit<UserProfile, 'uid'>;
            setUser({ uid: fbUser.uid, ...data });
          } else {
            setUser(null);
          }
        } catch {
          if (mountedRef.current) setUser(null);
        }
      } else {
        if (mountedRef.current) setUser(null);
      }

      if (mountedRef.current) setLoading(false);
    });

    return unsubscribe;
  }, []);

  const logout = async () => {
    await signOut(auth);
    // onAuthStateChanged reacciona y pone user = null automáticamente
  };

  return (
    <UserContext.Provider value={{ user, loading, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};
