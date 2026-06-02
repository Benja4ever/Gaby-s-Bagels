export type CookieConsentValue = "accepted" | "rejected";

const STORAGE_KEY = "gabysbagels_cookie_consent";

/**
 * Obtiene el consentimiento guardado.
 * - Devuelve "accepted" | "rejected" si existe.
 * - Devuelve null si aún no hay decisión.
 */
export const getCookieConsent = (): CookieConsentValue | null => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value === "accepted" || value === "rejected") return value;
    return null;
  } catch {
    // En algunos entornos (SSR / privacidad extrema) localStorage puede fallar
    return null;
  }
};

/**
 * Guarda el consentimiento del usuario.
 */
export const setCookieConsent = (value: CookieConsentValue): void => {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // noop
  }
};

/**
 * Elimina el consentimiento guardado.
 */
export const clearCookieConsent = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // noop
  }
};