// File ini berguna untuk mengatur configurasi .env (environtment)
// Jadi nanti tidak perlu menulis panjang, cukup nama constants nya yang dipanggil saat menggunakan salah satu url/key nya di file lain.
export const environment = {
    // "SUPABASE_URL" Tulis dengan kapital, karena sebuah constants (variabel yang nilainya tetap)
    // process nya diambil dari env, jika tidak ada, kosong (|| '')
    SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
}