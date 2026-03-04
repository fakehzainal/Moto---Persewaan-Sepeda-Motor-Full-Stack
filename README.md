# Sewa Motor Web App

Aplikasi manajemen rental/sewa motor berbasis **Laravel 12 + Inertia + React (TypeScript)**.

## Prasyarat

- PHP `>= 8.2`
- Composer `>= 2`
- Node.js `>= 20` dan npm
- Database: SQLite (default) atau MySQL/MariaDB

## Instalasi dari Clone GitHub

1. Clone repository

```bash
git clone <URL_REPO_ANDA>
cd sewa-motor
```

2. Install backend + frontend

```bash
composer install
npm install
```

3. Siapkan environment

```bash
cp .env.example .env
php artisan key:generate
```

Untuk Windows PowerShell jika `cp` tidak berjalan:

```powershell
Copy-Item .env.example .env
```

4. Setup database

Default project ini memakai SQLite (`DB_CONNECTION=sqlite` pada `.env.example`).

Linux/macOS:

```bash
mkdir -p database
touch database/database.sqlite
php artisan migrate
```

Windows PowerShell:

```powershell
if (!(Test-Path database\database.sqlite)) { New-Item database\database.sqlite -ItemType File | Out-Null }
php artisan migrate
```

Alternatif MySQL/MariaDB:
- Ubah `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` di file `.env`
- Pastikan databasenya sudah dibuat
- Jalankan `php artisan migrate`

5. Jalankan aplikasi (mode development)

```bash
composer run dev
```

Perintah ini menjalankan:
- Laravel server
- Queue listener
- Vite dev server

Akses aplikasi di `http://127.0.0.1:8000` (atau URL yang muncul di terminal).

## Opsi Cepat (Sekali Jalan)

Jika ingin setup otomatis (install dependency, `.env`, key, migrate, build):

```bash
composer run setup
```

Setelah selesai:

```bash
composer run dev
```

## Build untuk Production

```bash
npm run build
php artisan optimize
```

Lalu jalankan dengan web server (Nginx/Apache) yang mengarah ke folder `public/`.

## Troubleshooting Singkat

1. Error koneksi database
- Cek isi `.env` dan pastikan service database aktif.
- Jika SQLite, pastikan file `database/database.sqlite` ada.

2. Asset frontend tidak muncul
- Jalankan ulang `npm install` dan `npm run dev` (lokal) atau `npm run build` (production).

3. Perubahan konfigurasi tidak terbaca

```bash
php artisan optimize:clear
```
