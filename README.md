# Aplikasi Manajemen Pegawai

Aplikasi web sederhana untuk mengelola data pegawai, presensi, dan analitik kehadiran. Dibuat menggunakan Node.js, Express, MySQL, dan Tailwind CSS.

## Deskripsi

Aplikasi ini dirancang untuk membantu perusahaan kecil hingga menengah dalam mengelola karyawan. Ada dua peran utama:
- **Admin**: Mengelola data karyawan, melihat presensi, analitik, dan laporan.
- **User (Karyawan)**: Melihat data pribadi dan melakukan check in/out presensi.

## Fitur Utama

- ✅ Sistem login dan register dengan autentikasi aman
- ✅ Dashboard terpisah untuk admin dan user
- ✅ Manajemen karyawan (tambah, edit, hapus)
- ✅ Sistem presensi real-time (check in/out)
- ✅ Laporan presensi harian
- ✅ Analitik kehadiran dengan grafik
- ✅ Manajemen gaji karyawan
- ✅ Responsive design dengan Tailwind CSS

## Teknologi yang Digunakan

- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **Frontend**: EJS (templating) + Tailwind CSS
- **Keamanan**: bcryptjs (enkripsi password), express-session
- **Lainnya**: multer (untuk upload file), Chart.js (grafik)

## Instalasi

### Prasyarat
- Node.js (versi 14 atau lebih baru)
- MySQL Server
- Git

### Langkah Instalasi
1. **Clone repository**:
   ```bash
   git clone <url-repository-ini>
   cd pegawai-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Setup database**:
   - Buat database MySQL baru (nama: `projek_pegawai`)
   - Import schema dari `schema.sql`:
     ```bash
     mysql -u root -p projek_pegawai < schema.sql
     ```

4. **Konfigurasi environment**:
   - Buat file `.env` di root folder:
     ```
     PORT=3000
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=projek_pegawai
     SESSION_SECRET=your_secret_key
     ```

5. **Jalankan aplikasi**:
   ```bash
   npm start
   ```
   Atau untuk development (dengan auto-reload CSS):
   ```bash
   npm run dev
   ```

6. **Akses aplikasi**:
   - Buka browser ke `http://localhost:3000`
   - Login sebagai admin: `admin@gmail.com` / `232013`

## Cara Kerja Kode

### Struktur Utama
- `server.js`: File utama server Express. Menangani routing, middleware, dan koneksi database.
- `db.js`: Koneksi ke database MySQL.
- `views/`: Template EJS untuk halaman web.
- `public/`: File statis (CSS, gambar).
- `schema.sql`: Struktur database.

### Alur Kerja Utama
1. **Autentikasi**:
   - User login → Cek email/password di database → Set session → Redirect ke dashboard sesuai role.

2. **Dashboard Admin**:
   - Query semua user dari tabel `users`.
   - Tampilkan di halaman dengan opsi CRUD.

3. **Presensi**:
   - User check in → Insert/update tabel `attendance` dengan waktu sekarang.
   - Admin lihat presensi → Query join antara `users` dan `attendance`.

4. **Middleware**:
   - `isAuthenticated`: Cek apakah user sudah login via session.
   - Refresh session data dari database setiap request.

### Contoh Kode Penting
- **Routing di server.js**:
  ```javascript
  app.get('/admin', isAuthenticated, (req, res) => {
    if (req.session.user.role !== 'admin') return res.redirect('/user');
    const query = 'SELECT * FROM users';
    db.query(query, (err, users) => {
      res.render('admin', { admin: req.session.user, users });
    });
  });
  ```
  Ini menangani route `/admin`, cek autentikasi, query database, dan render template.

- **Database Query**:
  Menggunakan mysql2 untuk query. Contoh: Insert presensi dengan `ON DUPLICATE KEY UPDATE` untuk mencegah duplikasi.

## Panduan Presentasi

### Persiapan
- Jalankan aplikasi dengan `npm run dev`.
- Siapkan akun demo: Admin (admin@gmail.com / 232013) dan user biasa.
- Gunakan browser untuk demo live.

### Struktur Presentasi (10-15 menit)
1. **Pengenalan (1-2 min)**: Jelaskan aplikasi dan teknologi.
2. **Demo Login/Register (2 min)**: Tunjukkan autentikasi.
3. **Dashboard Admin (3-4 min)**: Manajemen karyawan, presensi, analitik.
4. **Dashboard User (2-3 min)**: Presensi karyawan.
5. **Kesimpulan (1-2 min)**: Ringkas fitur dan teknologi.

### Tips untuk Pemula
- Fokus pada demo live, bukan slide.
- Jelaskan fungsi setiap fitur saat menunjukkan.
- Jika ada error, jelaskan bahwa itu normal dalam coding.

## Belajar untuk Presentasi (untuk Pemula)

Karena Anda pemula, mulailah dari dasar-dasar web development. Berikut sumber belajar gratis:

### 1. **HTML/CSS/JavaScript Dasar**
   - [freeCodeCamp: Responsive Web Design](https://www.freecodecamp.org/learn/responsive-web-design/) - Belajar HTML, CSS, dan dasar web.
   - [W3Schools](https://www.w3schools.com/) - Tutorial interaktif HTML/CSS/JS.

### 2. **Node.js dan Express**
   - [Node.js Official Tutorial](https://nodejs.org/en/docs/guides/getting-started-guide/)
   - [Express.js Guide](https://expressjs.com/en/starter/hello-world.html)
   - [freeCodeCamp: Back End Development](https://www.freecodecamp.org/learn/back-end-development-and-apis/)

### 3. **Database MySQL**
   - [MySQL Tutorial](https://www.mysqltutorial.org/)
   - [SQLZoo](https://sqlzoo.net/) - Latihan query SQL.

### 4. **Tailwind CSS**
   - [Tailwind CSS Docs](https://tailwindcss.com/docs/installation) - Mulai dari utility classes.

### 5. **Proyek Lengkap**
   - [MDN Web Docs](https://developer.mozilla.org/) - Referensi lengkap.
   - [The Odin Project](https://www.theodinproject.com/) - Kurikulum full-stack gratis.

### Tips Belajar
- Mulai dengan membuat halaman HTML sederhana.
- Coba buat server Express kecil sebelum proyek besar.
- Praktikkan dengan mengubah kode aplikasi ini.
- Tonton video YouTube: "Traversy Media" atau "Academind" untuk tutorial Node.js.

## Kontribusi

Silakan fork repository dan buat pull request untuk perbaikan atau fitur baru.

## Lisensi

MIT License - bebas digunakan untuk belajar dan proyek pribadi.
