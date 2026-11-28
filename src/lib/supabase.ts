/**
 * Boilerplate Client Supabase untuk Azitera
 *
 * Saat integrasi database siap dilakukan:
 * 1. Jalankan: `pnpm add @supabase/supabase-js`
 * 2. Pastikan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY tersedia di `.env.local`
 * 3. Aktifkan kode inisialisasi di bawah ini.
 */

export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
};

/*
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  supabaseConfig.url,
  supabaseConfig.anonKey
);
*/
