# Panduan API key Gemini untuk Roda Berkah Bike Studio

## 1. Buat API key di Google AI Studio

1. Buka [Google AI Studio – API Keys](https://aistudio.google.com/api-keys) dan masuk dengan akun Google yang punya akses ke proyek tim.
2. Klik **Create API key**. Pilih proyek Google Cloud yang dipakai untuk Bike Studio. Untuk percobaan pribadi, kamu bisa memilih atau membuat proyek yang kamu kelola sendiri.
3. Beri nama yang mudah dikenali, misalnya `Roda Berkah Bike Studio`, lalu salin key baru.
4. Simpan key di konfigurasi lokal atau pengaturan server. Hindari menempelkannya di chat, source code, tangkapan layar, atau GitHub.

Jika proyek tim belum muncul di AI Studio, impor dari halaman **Projects**. Jika tombol pembuatan key tidak bisa digunakan, minta akses ke pengelola proyek. [Panduan resmi API key Gemini](https://aistudio.google.com/docs/api-key)

## 2. Pasang atau ganti key di komputer

Setelah clone, buka PowerShell dari root repo `bike-studio` dan jalankan:

```powershell
Set-Location frontend-bike-studio/roda-berkah-app
npm ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
notepad .env.local
```

Di `.env.local`, ganti `GEMINI_API_KEY` dengan key baru. Pertahankan `GEMINI_MODEL` dari template selama model tersedia untuk proyekmu. Contoh di bawah memakai placeholder.

```dotenv
GEMINI_API_KEY=ISI_KEY_DARI_GOOGLE_AI_STUDIO
GEMINI_MODEL=gemini-3.5-flash-lite
```

Simpan file. Jika server sedang berjalan, hentikan dengan **Ctrl+C**, lalu jalankan `npm run dev` lagi. Kalau kamu hanya mengganti key, cukup edit `.env.local` dan mulai ulang server. `.env.local` diabaikan oleh Git, sedangkan `.env.example` adalah template yang boleh di-commit.

## 3. Ganti key di web yang sudah di-deploy

- **Docker Compose.** Edit `.env` di root repo, satu folder dengan `docker-compose.yml`. Ganti nilai `GEMINI_API_KEY` dan simpan. Dari folder yang sama, jalankan `docker compose up -d --no-deps web` untuk memuat konfigurasi baru.
- **Hosting lain.** Buka pengaturan **Environment Variables** di proyek hosting. Perbarui `GEMINI_API_KEY` untuk lingkungan yang dipakai, lalu mulai ulang atau deploy ulang sesuai cara kerja hosting tersebut.

GitHub menyimpan kode dan template konfigurasi. Jika workflow GitHub Actions juga membutuhkan key, simpan nilainya di **Settings → Secrets and variables → Actions** dan pastikan workflow meneruskannya ke proses yang membutuhkan. [Panduan GitHub Actions Secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)

## 4. Pastikan rekomendasinya memakai Gemini

1. Buka [Bike Studio lokal](http://localhost:3000/customize) atau URL web yang sudah di-deploy.
2. Buka tab **Network** di Developer Tools sebelum mengirim prompt.
3. Kirim `Aku butuh sepeda untuk kuliah`. Pilih permintaan `demo-recommend`, lalu buka **Response**.
4. Nilai `"source": "gemini"` berarti rekomendasi berasal dari Gemini. Nilai `"source": "local"` berarti Bike Studio memakai aturan katalog sebagai cadangan. Rekomendasi yang tampil saja belum cukup untuk memastikan Gemini aktif.

Setelah key baru teruji di semua lingkungan yang memakainya, cabut key lama dari halaman **API Keys**. Jika key lama pernah dibagikan, lakukan penggantian secepatnya. [Panduan penggantian API key](https://aistudio.google.com/docs/api-key#migrate-to-auth-key)

## Kalau Gemini belum aktif

| Gejala | Yang perlu diperiksa |
| --- | --- |
| Respons memakai `source: local` | Pastikan key dan model sudah diisi di file atau pengaturan yang benar, lalu mulai ulang server. Lihat log server untuk mengetahui kode error Gemini. |
| Gemini mengembalikan `401` atau `403` | Periksa apakah key sudah aktif dan memiliki akses ke proyek. Key yang baru dibuat bisa membutuhkan waktu sekitar satu menit untuk aktif. |
| Gemini mengembalikan `429` | Cek [kuota proyek di AI Studio](https://aistudio.google.com/rate-limit). Key baru di proyek yang sama tetap memakai kuota proyek tersebut. [Panduan kuota Gemini](https://aistudio.google.com/docs/rate-limits) |
