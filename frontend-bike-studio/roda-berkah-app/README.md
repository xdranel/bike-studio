This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Setelah clone, masuk ke folder `frontend-bike-studio/roda-berkah-app` dan jalankan:

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Isi `GEMINI_API_KEY` di `.env.local` lewat editor lokal sebelum menjalankan server jika ingin memakai Gemini. Pakai `GEMINI_MODEL` dari template atau ganti dengan model yang tersedia untuk proyekmu. Salin template sekali saat setup. Jika key atau model berubah, edit `.env.local` dan jalankan ulang server. Bike Studio memakai aturan katalog sebagai cadangan jika Gemini tidak tersedia.

Buka [Bike Studio lokal](http://localhost:3000/customize) dan coba `Aku butuh sepeda untuk kuliah`.

Saat deploy, simpan `GEMINI_API_KEY` dan `GEMINI_MODEL` di pengaturan environment server. Untuk Docker Compose, isi variabel tersebut di `.env` pada root repo sebelum menjalankan layanan. Setelah mengganti key di Compose, jalankan `docker compose up -d --no-deps web` agar layanan web membaca nilai terbaru. File `.env.example` boleh masuk Git. Simpan key asli di environment lokal atau server.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
