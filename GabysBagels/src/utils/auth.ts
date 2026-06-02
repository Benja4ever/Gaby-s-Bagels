// src/utils/auth.ts
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  id: string;
  role: string;
  exp: number; // Timestamp de expiración en segundos
  iat?: number; // Timestamp de emisión
}

/**
 * Verifica si un token JWT ha expirado
 * @param token - Token JWT a verificar
 * @returns true si el token ha expirado, false si aún es válido
 */
export const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    
    // exp está en segundos, Date.now() en milisegundos
    const currentTime = Date.now() / 1000;
    
    // Retornar true si el token ha expirado
    return decoded.exp < currentTime;
  } catch (error) {
    console.error('Error al decodificar el token:', error);
    return true; // Si hay error al decodificar, considerarlo expirado
  }
};

/**
 * Obtiene un token válido del localStorage
 * Si el token ha expirado o no existe, limpia el almacenamiento y retorna null
 * @returns El token válido o null si no existe o ha expirado
 */
export const getValidToken = (): string | null => {
  try {
    const token = localStorage.getItem('token');
    
    if (!token) {
      return null;
    }
    
    if (isTokenExpired(token)) {
      console.warn('⚠️ Token expirado. Limpiando sesión...');
      clearAuthData();
      return null;
    }
    
    return token;
  } catch (error) {
    console.error('Error al validar el token:', error);
    clearAuthData();
    return null;
  }
};

/**
 * Limpia todos los datos de autenticación del localStorage
 */
export const clearAuthData = (): void => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('firstLogin');
};

/**
 * Decodifica un token JWT y retorna su información
 * @param token - Token JWT a decodificar
 * @returns La información decodificada o null si hay error
 */
export const decodeToken = (token: string): DecodedToken | null => {
  try {
    return jwtDecode<DecodedToken>(token);
  } catch (error) {
    console.error('Error al decodificar el token:', error);
    return null;
  }
};

/**
 * Verifica si el usuario tiene un rol específico
 * @param requiredRoles - Array de roles permitidos
 * @returns true si el usuario tiene uno de los roles requeridos
 */
export const hasRequiredRole = (requiredRoles: string[]): boolean => {
  try {
    const storedUser = localStorage.getItem('user');
    
    if (!storedUser) {
      return false;
    }
    
    const user = JSON.parse(storedUser);
    
    if (!user?.role) {
      return false;
    }
    
    return requiredRoles.includes(user.role);
  } catch (error) {
    console.error('Error al verificar el rol del usuario:', error);
    return false;
  }
};

/**
 * Obtiene el tiempo restante hasta la expiración del token en minutos
 * @param token - Token JWT
 * @returns Minutos restantes o 0 si ha expirado
 */
export const getTokenExpirationTime = (token: string): number => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    const currentTime = Date.now() / 1000;
    const timeLeft = decoded.exp - currentTime;
    
    return timeLeft > 0 ? Math.floor(timeLeft / 60) : 0;
  } catch (error) {
    return 0;
  }
};