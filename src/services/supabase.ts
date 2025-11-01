import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

// Type-safe database schema (auto-generated types would go here in production)
export type Database = {
  public: {
    Tables: {
      users: any;
      admins: any;
      kyc_documents: any;
      wallets: any;
      positions: any;
      orders: any;
      transactions: any;
    };
  };
};
