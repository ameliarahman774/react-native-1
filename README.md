# Amelia Rahman - Dompet

Aplikasi React Native (Expo) untuk mencatat dompet dan saldo dengan Supabase.

## Fitur dompet

- Home dompet dengan kartu total saldo terhitung dari semua dompet.
- Daftar “Dompet Saya” berbentuk kartu horizontal.
- Tambah dompet dengan preview kartu, nama dompet, saldo awal, pilihan desain kartu, dan warna huruf/aksen.
- Cash-In dan Cash-Out untuk mengubah saldo dompet terpilih.
- Transaksi terakhir tersimpan lokal di perangkat setelah Cash-In/Cash-Out.
- Halaman profil dengan data pengguna dan Sign Out.

Tampilan dompet diadaptasi dari `satalesmana/react-native-latihan` (MIT) ke struktur JavaScript/React Navigation repo ini.

## Menjalankan aplikasi

```bash
npm install
npx expo start
```

Salin `.env.example` menjadi `.env`, lalu isi URL dan publishable key Supabase:

```bash
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

## Tabel Supabase

Aplikasi memakai tabel `dompet` dengan kolom utama:

- `id`
- `user_id`
- `name`
- `balance`
- `cardbackground`
- `cardcolor`

Kode juga membaca kolom lama `cardBackground` dan `cardColor` bila tabel lama memakai nama tersebut.
