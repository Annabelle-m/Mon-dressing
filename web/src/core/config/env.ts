const required = (key: string): string => {
  const value = import.meta.env[key] as string | undefined;
  if (!value) throw new Error(`Variable d'environnement manquante : ${key}`);
  return value;
};

export const ENV = {
  supabaseUrl: required('VITE_SUPABASE_URL'),
  supabaseAnonKey: required('VITE_SUPABASE_ANON_KEY'),
  apiUrl: required('VITE_API_URL').replace(/\/$/, ''),
} as const;
