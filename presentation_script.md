# Script Presentasi: Aplikasi Manajemen Pegawai

## Persiapan Sebelum Presentasi
- Jalankan aplikasi dengan `npm run dev`
- Siapkan browser terbuka di `http://localhost:3000`
- Siapkan akun demo:
  - Admin: admin@gmail.com / 232013
  - User: Buat akun baru atau gunakan yang ada
- Pastikan database sudah di-setup dengan data sample
- Siapkan slide pendukung (opsional, tapi fokus pada demo live)

---

## Bagian 1: Pengenalan (1-2 menit)

**Slide 1: Judul Presentasi**
- "Aplikasi Manajemen Pegawai: Sistem Digital untuk Pengelolaan Karyawan"
- Nama presenter dan tanggal

**Script:**
"Halo teman-teman, hari ini saya akan mempresentasikan aplikasi web yang saya buat untuk mengelola data pegawai dan presensi karyawan. Aplikasi ini dibuat menggunakan teknologi modern web development dan dirancang untuk membantu perusahaan kecil hingga menengah dalam mengelola sumber daya manusia mereka."

**Slide 2: Deskripsi Aplikasi**
- Aplikasi web sederhana untuk mengelola data pegawai, presensi, dan analitik kehadiran
- Dua peran utama: Admin dan User (Karyawan)
- Dibuat dengan Node.js, Express, MySQL, dan Tailwind CSS

**Script:**
"Aplikasi ini memiliki dua peran utama:
- Admin: Bertugas mengelola data karyawan, melihat laporan presensi, dan analitik kehadiran
- User/Karyawan: Dapat melihat data pribadi dan melakukan check in/out presensi

Teknologi yang digunakan adalah Node.js untuk backend, MySQL untuk database, Express.js sebagai web framework, EJS untuk templating, dan Tailwind CSS untuk styling yang responsif."

---

## Bagian 2: Demo Login dan Register (2 menit)

**Script:**
"Mari kita mulai dengan melihat sistem autentikasi aplikasi ini. Pertama, saya akan tunjukkan halaman login."

*(Buka browser ke http://localhost:3000)*

**Demo Login Admin:**
1. Masukkan email: admin@gmail.com
2. Password: 232013
3. Klik "Login"
4. "Seperti yang Anda lihat, setelah login sebagai admin, kita langsung diarahkan ke dashboard admin."

**Demo Register User Baru:**
1. Kembali ke halaman login
2. Klik "Register"
3. Isi form: nama, email, password
4. "Sistem ini melakukan validasi email dan password minimal 6 karakter. Setelah register, user akan diarahkan ke halaman login."

**Script:**
"Sistem autentikasi menggunakan bcryptjs untuk mengenkripsi password, sehingga data user aman. Kita juga menggunakan express-session untuk mengelola session login."

---

## Bagian 3: Dashboard Admin (4-5 menit)

**Script:**
"Sekarang mari kita lihat apa yang bisa dilakukan admin di aplikasi ini."

### 3.1 Manajemen Karyawan
*(Navigasi ke /admin/karyawan)*

**Script:**
"Di halaman manajemen karyawan, admin dapat melihat semua data pegawai dalam bentuk tabel. Kita bisa menambah, mengedit, atau menghapus data karyawan."

**Demo Tambah Karyawan:**
1. Klik tombol "Tambah Karyawan Baru"
2. Isi form dengan data lengkap (nama, email, password, umur, jabatan, gaji, status)
3. "Sistem akan memvalidasi input dan menampilkan error jika ada data yang kurang."

**Demo Edit Karyawan:**
1. Klik tombol "Edit" pada salah satu karyawan
2. Ubah data (misalnya gaji atau jabatan)
3. "Perubahan akan langsung tersimpan ke database."

**Demo Hapus Karyawan:**
1. Klik tombol "Hapus" (tapi jangan hapus admin sendiri karena ada validasi)

### 3.2 Sistem Presensi
*(Navigasi ke /admin/presensi)*

**Script:**
"Halaman presensi menampilkan data kehadiran karyawan untuk tanggal tertentu. Admin bisa melihat siapa yang hadir, terlambat, atau tidak hadir."

**Demo:**
1. Pilih tanggal berbeda menggunakan date picker
2. "Sistem menampilkan statistik: jumlah hadir, tidak hadir, dan terlambat, beserta persentase perubahan dari hari sebelumnya."

### 3.3 Analitik dan Laporan
*(Navigasi ke /admin/analitik)*

**Script:**
"Di halaman analitik, admin mendapatkan insight penting tentang karyawan dan kehadiran."

**Demo:**
1. Tunjukkan grafik distribusi jabatan
2. "Rata-rata usia karyawan"
3. "Tingkat kehadiran bulan ini"
4. "Tren kehadiran 6 bulan terakhir"

---

## Bagian 4: Dashboard User/Karyawan (2-3 menit)

**Script:**
"Sekarang mari kita lihat perspektif dari sisi karyawan. Saya akan logout dari admin dan login sebagai user biasa."

*(Logout dan login sebagai user)*

### 4.1 Dashboard User
*(Halaman /user)*

**Script:**
"Dashboard user menampilkan informasi pribadi karyawan seperti nama, jabatan, gaji, dan status."

### 4.2 Presensi Karyawan
*(Navigasi ke /user/presensi)*

**Script:**
"Di halaman presensi, karyawan dapat melakukan check in dan check out, serta melihat riwayat kehadiran mereka."

**Demo Check In:**
1. Klik tombol "Check In"
2. "Sistem akan mencatat waktu check in saat ini dan menyimpan ke database."

**Demo Check Out:**
1. Klik tombol "Check Out"
2. "Waktu check out akan dicatat."

**Script:**
"Sistem menggunakan JavaScript untuk mendapatkan waktu real-time dan mengirim request AJAX ke server. Data disimpan dengan query 'ON DUPLICATE KEY UPDATE' untuk mencegah duplikasi entry."

---

## Bagian 5: Kesimpulan (1-2 menit)

**Script:**
"Untuk menyimpulkan, aplikasi ini memiliki fitur-fitur utama:

1. Sistem autentikasi yang aman dengan enkripsi password
2. Manajemen karyawan lengkap (CRUD operations)
3. Sistem presensi real-time dengan check in/out
4. Laporan dan analitik kehadiran dengan grafik
5. Interface yang responsif dan user-friendly

Teknologi yang digunakan:
- Backend: Node.js + Express.js
- Database: MySQL dengan mysql2
- Frontend: EJS templating + Tailwind CSS
- Keamanan: bcryptjs dan express-session

Aplikasi ini siap digunakan untuk perusahaan kecil dan dapat dikembangkan lebih lanjut dengan fitur seperti notifikasi email, upload foto profil, atau integrasi dengan sistem payroll lainnya."

---

## Tips untuk Presentasi yang Efektif

1. **Fokus pada Demo Live**: Jangan terlalu banyak slide, prioritaskan demo aplikasi berjalan
2. **Jelaskan Setiap Fitur**: Saat menunjukkan fitur, jelaskan fungsi dan manfaatnya
3. **Siapkan untuk Pertanyaan**: 
   - "Mengapa memilih Node.js? Karena JavaScript full-stack dan ecosystem yang besar"
   - "Keamanan password menggunakan bcrypt dengan salt rounds 10"
   - "Database menggunakan MySQL karena relational dan cocok untuk data terstruktur"
4. **Waktu Management**: Pastikan presentasi tidak melebihi 15 menit
5. **Error Handling**: Jika ada error saat demo, jelaskan bahwa itu normal dalam development dan tunjukkan bagaimana debugging

---

## Script Lengkap dalam Format Narasi

*(Untuk latihan, baca script ini keras-keras)*

"Halo teman-teman, hari ini saya akan mempresentasikan aplikasi manajemen pegawai yang saya buat. Aplikasi ini membantu perusahaan mengelola karyawan dan presensi secara digital.

Pertama, mari kita lihat sistem login. (Demo login admin) Seperti yang Anda lihat, setelah login kita masuk ke dashboard admin.

Di sini admin bisa mengelola karyawan. (Demo tambah karyawan) Sistem memvalidasi input dan menyimpan ke database.

Selanjutnya, sistem presensi. (Demo halaman presensi) Admin bisa melihat kehadiran harian dengan statistik detail.

Ada juga halaman analitik dengan grafik kehadiran. (Demo analitik) Ini membantu admin membuat keputusan berdasarkan data.

Dari sisi karyawan, mereka bisa check in/out. (Demo sebagai user) Sistem mencatat waktu real-time.

Secara keseluruhan, aplikasi ini menggunakan teknologi modern dan siap untuk production. Terima kasih atas perhatiannya."