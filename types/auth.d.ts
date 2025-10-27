// src\types\auth.d.ts
// Fungsi file ini adalah untuk mendefinisikan tipe data dan menghandle server action untuk state yang digunakan dalam proses autentikasi.

export type AuthFormState = { // Ini digunakan di file (auth)/login/actions.ts , sebagai tipe data prevState
    status?: string;
    errors: {
        email?: string[];
        password?: string[];
        name?: string[];
        role?: string[];
        avatar_url?: string[];
        _form?: string[]; // untuk error umum yang tidak spesifik ke field manapun
    }
}