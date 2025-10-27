// Berbeda dengan middleware yang ada di folder supabase, ini middleware utama Next.js
// File ini akan dieksekusi sejak pertama kali masuk ke aplikasi Next.js

import { NextRequest } from "next/server";
import { updateSession } from "./lib/supabase/middleware";

export async function middleware(request: NextRequest) {
    return await updateSession(request);
};

export const config = {
  matcher: [
    /*
     * Cocokkan (match) semua jalur permintaan (request paths), kecuali yang diawali dengan:
     * - _next/static → file statis bawaan Next.js
     * - _next/image → file hasil optimasi gambar bawaan Next.js
     * - favicon.ico → ikon kecil di tab browser
     *
     * Kamu bebas mengubah pola (pattern) ini untuk menambahkan pengecualian lain.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
