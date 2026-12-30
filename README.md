# Admin UI | React

Aplikasi dashboard keuangan dengan halaman autentikasi, latihan React, dan contoh integrasi API.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Pemeriksaan sebelum deployment:

```bash
npm run lint
npm run build
```

## Firebase Authentication

1. Buat project Firebase, aktifkan **Authentication > Email/Password**, lalu tambahkan web app.
2. Salin `.env.example` menjadi `.env.local` dan isi konfigurasi web Firebase dari Project Settings.
3. Tambahkan akun mahasiswa lewat **Authentication > Users** atau form register; isi Display name dengan nama lengkap.
4. Tambahkan nilai `VITE_FIREBASE_*` yang sama di Vercel Project Settings, lalu deploy ulang.

Jangan memasukkan password atau service-account key ke source/commit. Password pengguna dikelola dan diverifikasi oleh Firebase Authentication. Tanpa konfigurasi Firebase, dashboard hanya dapat dipreview saat development; production akan meminta konfigurasi sebelum membuka halaman keuangan.

Jalankan server dengan `npm run dev`, lalu tes headless dengan `npm run cypress:run` atau buka runner dengan `npm run cypress:open`. Untuk tes login valid opsional, set `CYPRESS_FIREBASE_TEST_EMAIL` dan `CYPRESS_FIREBASE_TEST_PASSWORD` ke akun uji non-pribadi di environment lokal.

## Halaman

- `/` dan `/dashboard`: overview dengan saldo, goals, tagihan, transaksi, statistik, dan rincian pengeluaran.
- `/balances`, `/transactions`, `/bills`, `/expenses`, `/goals`, `/settings`: halaman untuk enam menu keuangan lainnya.
- `/login` dan `/register`: halaman autentikasi.
- `/latihan/prop-drilling`: demonstrasi state yang diteruskan melalui props.
- `/posts` dan `/posts/:postId`: daftar post, pencarian, detail, serta form GET dan POST.

## Materi React

- Atomic Design dan komponen reusable pada `src/Latihan/atoms`, `molecules`, `organisms`, dan `pages`.
- React Router untuk navigasi client-side. `vercel.json` mengarahkan rute kembali ke aplikasi SPA.
- Hooks untuk state, loading, error, pencarian, dan pengiriman form.
- Context untuk tema dan latihan counter.
- MUI Icons pada navigasi dashboard.
- Fetch API untuk mengambil dan mengirim post ke JSONPlaceholder.

> **Catatan:** JSONPlaceholder adalah API demo. POST mengembalikan respons sukses simulasi, tetapi data tidak tersimpan permanen.
