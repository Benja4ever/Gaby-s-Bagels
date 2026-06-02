import { deleteApp, initializeApp, type FirebaseApp } from 'firebase/app';
import { createUserWithEmailAndPassword, getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

// ─── Validación de variables de entorno ──────────────────────────────────────
const requiredEnvVars = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
} as const;

const missingVars = Object.entries(requiredEnvVars)
  .filter(([, value]) => !value)
  .map(([key]) => `VITE_FIREBASE_${key.replace(/([A-Z])/g, '_$1').toUpperCase()}`);

if (missingVars.length > 0) {
  throw new Error(
    `[Firebase] Faltan las siguientes variables de entorno en .env.local:\n` +
    missingVars.map((v) => `  → ${v}`).join('\n'),
  );
}

// ─── App + servicios principales ─────────────────────────────────────────────
const app: FirebaseApp = initializeApp(requiredEnvVars);

export const auth:    Auth            = getAuth(app);
export const db:      Firestore       = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);

// ─── Helper: crear usuario en Auth sin reemplazar la sesión actual ────────────
// Firebase cambia la sesión al crear un usuario con createUserWithEmailAndPassword.
// Para evitarlo usamos una instancia temporal de Firebase App que se destruye
// al terminar, preservando intacta la sesión del administrador activo.
export const createUserWithoutSignIn = async (
  email: string,
  password: string,
): Promise<string> => {
  const tempApp  = initializeApp(requiredEnvVars, `admin-create-${Date.now()}`);
  const tempAuth = getAuth(tempApp);
  try {
    const { user } = await createUserWithEmailAndPassword(tempAuth, email, password);
    return user.uid;
  } finally {
    await deleteApp(tempApp);
  }
};
