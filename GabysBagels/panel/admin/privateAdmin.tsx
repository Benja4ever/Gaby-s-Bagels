import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useUser } from '../../src/context/UserContext';
import type { UserRole } from '../../src/context/UserContext';

// ─── Roles con acceso al panel de administración ──────────────────────────────

const ADMIN_ROLES: UserRole[] = ['admin', 'superadmin', 'tecnico', 'empleado'];

interface Props {
  children: ReactNode;
}

const PrivateAdminRoute = ({ children }: Props) => {
  const { user, loading } = useUser();

  // Mientras Firebase resuelve la sesión, mostrar pantalla de carga
  // para evitar redirecciones prematuras y parpadeos de UI
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-1 border-t-transparent" />
      </div>
    );
  }

  // Sin sesión o sin rol autorizado → redirigir al login
  if (!user || !ADMIN_ROLES.includes(user.rol)) {
    return <Navigate to="/register" replace />;
  }

  return <>{children}</>;
};

export default PrivateAdminRoute;
