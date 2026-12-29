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

## Login demo dan E2E

Login demo (tidak terhubung ke backend): `demo@finebank.test` / `DemoPass123!`.

Jalankan server dengan `npm run dev`, lalu jalankan tes headless dengan `npm run cypress:run` atau buka runner dengan `npm run cypress:open`.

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
