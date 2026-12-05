const required = (key: string): string => {
  const value = import.meta.env[key] as string | undefined;
  if (!value) throw new Error(`Variable d'environnement manquante : ${key}`);
  return value;
};

export const ENV = {
  supabaseUrl: required('VITE_SUPABASE_URL'),
  supabaseAnonKey: required('VITE_SUPABASE_ANON_KEY'),
  /** Optionnelle : sans backend, seules les fonctions IA sont indisponibles. */
  apiUrl: ((import.meta.env.VITE_API_URL as string | undefined) ?? '').replace(/\/$/, ''),
  /** Active le bouton Google une fois le fournisseur configuré dans Supabase. */
  googleAuthEnabled: import.meta.env.VITE_GOOGLE_AUTH_ENABLED === 'true',
} as const;
