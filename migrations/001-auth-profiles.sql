-- Membuat tabel 'profiles' untuk menyimpan data profil user
create table public.profiles (
  id uuid not null references auth.users on delete cascade, -- ID user, terhubung ke tabel auth.users, otomatis hapus jika user dihapus
  name text,                                                -- Nama user
  role text,                                                -- Peran user (misalnya admin, user, dll)
  avatar_url text,                                          -- URL foto profil
  created_at timestamp with time zone default timezone('utc'::text, now()) not null, -- Waktu dibuat
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null, -- Waktu diperbarui

  primary key (id) -- ID jadi primary key
);

-- Mengaktifkan Row Level Security agar tiap user hanya bisa akses datanya sendiri
alter table public.profiles enable row level security;

-- Fungsi otomatis menambah data ke 'profiles' saat user baru dibuat di auth.users
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  -- Menyisipkan data profil baru berdasarkan info dari auth.users
  insert into public.profiles (id, name, role, avatar_url)
  values (new.id, new.raw_user_meta_daya ->> 'name', new.raw_user_meta_daya ->> 'role', new.raw_user_meta_daya ->> 'avatar_url');
  return new;
end;
$$;

-- Trigger: jalankan fungsi di atas setiap kali user baru ditambahkan di auth.users
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Fungsi otomatis menghapus data profil ketika user dihapus dari auth.users
create function public.handle_delete_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  delete from public.profiles where id = old.id; -- Hapus profil user yang dihapus
  return old;
end;
$$;

-- Trigger: jalankan fungsi di atas setiap kali user dihapus di auth.users
create trigger on_auth_user_deleted
  after delete on auth.users
  for each row execute procedure public.handle_delete_user();
