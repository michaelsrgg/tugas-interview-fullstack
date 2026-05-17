# Task Manager — Fullstack Application

Aplikasi Manajemen Tugas (*Task Manager*) sederhana dengan arsitektur *fullstack* yang dibangun sebagai tugas seleksi posisi **Fullstack Intern Developer**. Proyek ini menggunakan:

- **Go (Gin Framework)** — REST API Backend
- **Angular (Standalone Component)** — Frontend Antarmuka Pengguna
- **PostgreSQL** — Database Utama

---

## 📁 Struktur Repositori

```
tugas-interview-fullstack/
├── backend/
│   ├── config/
│   │   └── config.go            # Konfigurasi database & environment variable
│   ├── handlers/
│   │   └── task_handler.go      # HTTP Request Handlers (logika CRUD)
│   ├── models/
│   │   └── task.go              # Struct model GORM
│   ├── repositories/
│   │   └── task_repository.go   # Layer akses query database
│   ├── routes/
│   │   └── routes.go            # Definisi endpoint routing API
│   ├── go.mod
│   ├── go.sum
│   └── main.go                  # Entry point aplikasi Go
├── frontend/
│   └── src/
│       └── app/
│           ├── core/services/
│           │   └── task.service.ts       # Service komunikasi REST API (HttpClient)
│           ├── features/tasks/
│           │   ├── task-detail/          # Komponen detail tugas
│           │   ├── task-form/            # Komponen form tambah & edit tugas
│           │   └── task-list/            # Komponen daftar tugas dengan filter
│           ├── shared/models/
│           │   └── task.model.ts         # Tipe data Task di sisi client
│           ├── app-routing-module.ts     # Konfigurasi routing Angular
│           ├── app.css
│           └── app.html
└── README.md

---

## 🛠️ Setup Database (PostgreSQL)

Pastikan layanan PostgreSQL sudah berjalan di mesin Anda, lalu buat database baru dengan menjalankan perintah SQL berikut:

```sql
CREATE DATABASE task_manager;
```

> **Catatan:** Anda **tidak perlu** membuat tabel secara manual. GORM Auto Migrate akan otomatis membuat tabel `tasks` beserta kolom-kolomnya saat server backend pertama kali dijalankan.

---

## 🔑 Environment Variable

Aplikasi backend **tidak melakukan hardcode** kredensial database. Konfigurasi koneksi dibaca dari *environment variable* sistem operasi. Berikut adalah daftar variabel yang digunakan beserta nilai *fallback* (default) untuk pengujian lokal:

| Variabel       | Kegunaan                         | Nilai Default  |
|----------------|----------------------------------|----------------|
| `DB_HOST`      | Alamat host server database      | `localhost`    |
| `DB_PORT`      | Port layanan PostgreSQL          | `5432`         |
| `DB_USER`      | Nama pengguna database           | `postgres`     |
| `DB_PASSWORD`  | Kata sandi pengguna database     | `postgres`     |
| `DB_NAME`      | Nama database                    | `task_manager` |

Jika kredensial PostgreSQL di mesin Anda berbeda dari nilai default, atur variabel lingkungan sebelum menjalankan server:


**Windows (Command Prompt):**
```cmd
set DB_USER=username_anda
set DB_PASSWORD=password_anda
```

**Windows (PowerShell):**
```powershell
$env:DB_USER="username_anda"
$env:DB_PASSWORD="password_anda"
```

---

## 🚀 Cara Menjalankan Proyek

Buka **dua jendela terminal terpisah** — satu untuk backend, satu untuk frontend.

### 1. Menjalankan Server Backend (Go)

```bash
# Masuk ke direktori backend
cd backend

# Unduh dan bersihkan dependensi modul Go
go mod tidy

# Jalankan server
go run main.go
```

Server backend akan aktif di **http://localhost:8080**.

Pastikan log berikut muncul di terminal sebagai konfirmasi:
```
Koneksi ke PostgreSQL sukses!
Migrasi tabel PostgreSQL berhasil, tabel siap digunakan!
```

---

### 2. Menjalankan Aplikasi Frontend (Angular)

```bash
# Masuk ke direktori frontend
cd frontend

# Install semua dependensi Node.js
npm install

# Jalankan development server
npm start
```

Atau gunakan Angular CLI secara langsung:

```bash
ng serve
```

Setelah kompilasi selesai, buka browser dan akses aplikasi di:

**http://localhost:4200/tasks**

---

## ✅ Fitur Aplikasi

- **Operasi CRUD Lengkap** — Membuat, menampilkan, memperbarui, dan menghapus tugas melalui REST API yang terintegrasi dengan PostgreSQL.
- **Filter Status Reaktif** — Penyaringan tugas berdasarkan status (`pending`, `in_progress`, `done`) secara dinamis tanpa reload halaman.
- **Validasi Sisi Klien** — Form dikelola dengan Angular Reactive Forms; field `title` wajib diisi dengan minimal 3 karakter.
- **Loading State Asinkronus** — Indikator loading menggunakan `ChangeDetectorRef` untuk sinkronisasi antarmuka saat proses HTTP berlangsung.
- **Konfirmasi Sebelum Hapus** — Dialog konfirmasi ditampilkan sebelum data dihapus dari server.