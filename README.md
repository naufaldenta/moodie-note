# Moodie - Aplikasi Catatan Digital

![Laravel](https://img.shields.io/badge/Laravel-12-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

Moodie adalah aplikasi catatan digital modern yang terinspirasi dari Notion. Dibangun dengan Laravel 12 dan React 19, menyediakan pengalaman menulis yang intuitif dengan dukungan rich text editing, upload gambar, dan organisasi konten yang powerful.

## Fitur Utama

- **Rich Text Editor** dengan toolbar lengkap (Bold, Italic, Headers, Lists, Links)
- **Background Images** sebagai cover untuk setiap catatan (seperti Notion)
- **Inline Image Upload** langsung dalam konten catatan
- **Sistem Folder** untuk mengorganisir catatan
- **Tag System** dengan warna kustom
- **Favorit System** untuk catatan penting
- **Search & Filter** berdasarkan judul, folder, dan tags
- **Responsive Design** - Desktop dan Mobile friendly
- **Collapsible Sidebar** dengan persistent state
- **Dark/Light Mode** support

## Tech Stack

### Backend
- **Laravel 12** - PHP Framework terbaru
- **PHP 8.2+** - Bahasa pemrograman
- **Inertia.js** - SPA experience tanpa API
- **SQLite** - Database (development)
- **Laravel Storage** - File management

### Frontend
- **React 19** - JavaScript library terbaru
- **TypeScript 5.7** - Static typing
- **Tailwind CSS 4.0** - Utility-first CSS
- **Radix UI** - Accessible components
- **Vite 7.0** - Build tool super cepat

## Requirements

Pastikan sistem Anda memiliki:

- **PHP 8.2** atau lebih tinggi
- **Composer** (PHP package manager)
- **Node.js 18+** dan **npm**
- **Git** (untuk cloning repository)

## Cara Menjalankan di Localhost

### 1. Clone Repository

```bash
git clone <repository-url>
cd uas
```

### 2. Install Dependencies

#### Backend Dependencies
```bash
composer install
```

#### Frontend Dependencies
```bash
npm install
```

### 3. Setup Environment

#### Copy file environment
```bash
cp .env.example .env
```

#### Generate application key
```bash
php artisan key:generate
```

### 4. Setup Database

#### Buat file database SQLite
```bash
touch database/database.sqlite
```

#### Jalankan migrations
```bash
php artisan migrate
```

#### (Opsional) Seed data contoh
```bash
php artisan db:seed
```

### 5. Setup Storage

#### Buat symbolic link untuk storage
```bash
php artisan storage:link
```

### 6. Jalankan Aplikasi

#### Opsi 1: Jalankan semua service sekaligus (Recommended)
```bash
composer dev
```

Perintah ini akan menjalankan:
- Laravel development server (port 8000)
- Queue worker
- Vite development server dengan hot reload

#### Opsi 2: Jalankan service secara terpisah

**Terminal 1 - Laravel Server:**
```bash
php artisan serve
```

**Terminal 2 - Frontend Development:**
```bash
npm run dev
```

**Terminal 3 - Queue Worker (untuk background jobs):**
```bash
php artisan queue:work
```

### 7. Akses Aplikasi

Buka browser dan kunjungi:
```
http://localhost:8000
```

## Struktur Project

```
uas/
├── app/                    # Laravel application
│   ├── Http/Controllers/   # Controllers
│   ├── Models/            # Eloquent models
│   └── Policies/          # Authorization policies
├── database/              # Database files
│   ├── migrations/        # Database migrations
│   └── seeders/          # Database seeders
├── resources/             # Frontend resources
│   ├── js/               # React/TypeScript files
│   │   ├── components/   # Reusable components
│   │   ├── layouts/      # Layout components
│   │   └── pages/        # Page components
│   └── views/            # Blade templates
├── routes/               # Application routes
├── storage/              # File storage
└── public/               # Public assets
```

## Cara Penggunaan

### 1. **Registrasi/Login**
- Kunjungi halaman login
- Daftar akun baru atau masuk dengan akun existing

### 2. **Membuat Catatan**
- Klik tombol "Catatan Baru" di sidebar
- Tambahkan judul catatan
- Upload background image (opsional)
- Gunakan rich text editor untuk konten
- Pilih folder dan tambahkan tags
- Simpan catatan

### 3. **Upload Gambar**
- **Background Image**: Klik area upload di header
- **Content Image**: Gunakan tombol gambar di toolbar editor
- Drag & drop file atau klik untuk browse
- Support format: JPEG, PNG, GIF, WebP (max 5MB)

### 4. **Organisasi Konten**
- **Folders**: Buat folder untuk kategorisasi
- **Tags**: Tambahkan tags dengan warna kustom
- **Search**: Gunakan fitur pencarian di dashboard
- **Filter**: Filter berdasarkan folder, tags, atau favorit

## Development Commands

```bash
# Build untuk production
npm run build

# Linting dan formatting
npm run lint          # ESLint check
npm run format        # Prettier formatting
npm run types         # TypeScript check

# Testing
php artisan test      # Run PHPUnit tests

# Database operations
php artisan migrate:fresh    # Reset database
php artisan migrate:rollback # Rollback migrations
```

## Mobile Experience

Aplikasi ini fully responsive dan optimized untuk mobile:
- **Bottom Navigation** dengan 3 menu utama (Dashboard, Buat, Favorit)
- **Touch-friendly** interface
- **Optimized layouts** untuk layar kecil

## Troubleshooting

### Error "Permission denied" pada storage
```bash
chmod -R 755 storage
chmod -R 755 bootstrap/cache
```

### Error npm packages
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Error Composer dependencies
```bash
composer install --no-cache
```

### Database issues
```bash
php artisan migrate:fresh
php artisan db:seed
```

## Contributing

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push ke branch (`git push origin feature/amazing-feature`)
5. Buat Pull Request

## License

Project ini menggunakan [MIT License](LICENSE).

## Developer

Dibuat menggunakan Laravel + React + TypeScript

---

**Happy Coding! **

Jika ada pertanyaan atau issue, silakan buat GitHub issue atau hubungi developer.
