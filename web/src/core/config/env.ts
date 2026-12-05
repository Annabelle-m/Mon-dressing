const required = (key: string): string => {
  const value = import.meta.env[key] as string | undefined;
  if (!value) throw new Error(`Variable d'environnement manquante : ${key}`);
  return value;
};

/** Par défaut, l'API est servie par le même site (fonction Vercel sous /api). */
const DEFAULT_API_URL = '/api';

export const ENV = {
  supabaseUrl: required('VITE_SUPABASE_URL'),
  supabaseAnonKey: required('VITE_SUPABASE_ANON_KEY'),
  apiUrl: ((import.meta.env.VITE_API_URL as string | undefined) ?? DEFAULT_API_URL).replace(/\/$/, ''),
  /** Active le bouton Google une fois le fournisseur configuré dans Supabase. */
  googleAuthEnabled: import.meta.env.VITE_GOOGLE_AUTH_ENABLED === 'true',
} as const;
