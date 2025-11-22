// server.js - Server utama aplikasi manajemen pegawai

require('dotenv').config(); // Load konfigurasi .env
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const path = require('path');
const multer = require('multer');
const db = require('./db');


const app = express();
const PORT = process.env.PORT || 3000;

// Middleware umum
app.use(express.urlencoded({ extended: true })); // Parsing form HTML
app.use(express.static('public')); // File statis
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware session
app.use(session({
  secret: process.env.SESSION_SECRET || 'default_secret',
  resave: false,
  saveUninitialized: false
}));

// Middleware auth
function isAuthenticated(req, res, next) {
  if (req.session.user) {
    // Refresh user data from database to sync with admin changes
    const query = 'SELECT * FROM users WHERE id = ?';
    db.query(query, [req.session.user.id], (err, results) => {
      if (!err && results.length > 0) {
        req.session.user = {
          id: results[0].id,
          nama: results[0].nama,
          role: results[0].role,
          gaji: results[0].gaji,
          umur: results[0].umur,
          jabatan: results[0].jabatan,
          status: results[0].status,
          profile_photo: results[0].profile_photo
        };
      }
      return next();
    });
  } else {
    res.redirect('/');
  }
}

// === ROUTE UTAMA ===
app.get('/', (req, res) => {
  if (req.session.user) {
    return req.session.user.role === 'admin'
      ? res.redirect('/admin')
      : res.redirect('/user');
  }
  res.redirect('/login');
});

// === LOGIN ===
app.get('/login', (req, res) => {
  res.render('login');
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM users WHERE email = ?';
  db.query(query, [email], (err, results) => {
    if (err) return res.status(500).send('Server error');
    if (results.length === 0) return res.render('login', { error: 'Email tidak ditemukan' });

    const user = results[0];
    if (bcrypt.compareSync(password, user.password)) {
      req.session.user = { id: user.id, nama: user.nama, role: user.role };
      return user.role === 'admin'
        ? res.redirect('/admin')
        : res.redirect('/user');
    } else {
      return res.render('login', { error: 'Password salah' });
    }
  });
}); // ✅ DITUTUP DI SINI, sebelumnya hilang

// === REGISTER ===
app.get('/register', (req, res) => {
  res.render('register');
});

app.post('/register', (req, res) => {
  const { nama, email, password } = req.body;
  if (!nama || !email || !password)
    return res.render('register', { error: 'Semua field harus diisi' });
  if (password.length < 6)
    return res.render('register', { error: 'Password minimal 6 karakter' });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email))
    return res.render('register', { error: 'Format email tidak valid' });

  const hashedPassword = bcrypt.hashSync(password, 10);
  const query = `
    INSERT INTO users (nama, email, password, role, gaji, umur, jabatan, status)
    VALUES (?, ?, ?, 'user', 0, 0, '', 'aktif')
  `;
  db.query(query, [nama, email, hashedPassword], (err) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY')
        return res.render('register', { error: 'Email sudah terdaftar' });
      return res.status(500).send('Gagal registrasi');
    }
    res.redirect('/login');
  });
});



// === LOGOUT ===
app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).send('Logout gagal');
    res.redirect('/');
  });
});

// === ADMIN ROUTES ===
app.get('/admin', isAuthenticated, (req, res) => {
  if (req.session.user.role !== 'admin') return res.redirect('/user');
  const query = 'SELECT * FROM users';
  db.query(query, (err, users) => {
    if (err) return res.status(500).send('Server error');
    res.render('admin', { admin: req.session.user, users });
  });
});

app.get('/admin/karyawan', isAuthenticated, (req, res) => {
  if (req.session.user.role !== 'admin') return res.redirect('/user');
  const query = 'SELECT * FROM users';
  db.query(query, (err, users) => {
    if (err) return res.status(500).send('Server error');
    res.render('admin/karyawan', { admin: req.session.user, users });
  });
});

app.get('/admin/presensi', isAuthenticated, (req, res) => {
  if (req.session.user.role !== 'admin') return res.redirect('/user');
  const selectedDate = req.query.date || new Date().toISOString().split('T')[0];

  // Calculate previous date
  const prevDate = new Date(selectedDate);
  prevDate.setDate(prevDate.getDate() - 1);
  const prevDateStr = prevDate.toISOString().split('T')[0];

  const query = `
    SELECT u.id, u.nama, u.jabatan, a.check_in_time, a.check_out_time, a.status
    FROM users u
    LEFT JOIN attendance a ON u.id = a.user_id AND a.date = ?
  `;

  // Query for current date
  db.query(query, [selectedDate], (err, currentResults) => {
    if (err) return res.status(500).send('Server error');

    // Query for previous date
    db.query(query, [prevDateStr], (err, prevResults) => {
      if (err) return res.status(500).send('Server error');

      // Calculate statistics for current date
      const presentCount = currentResults.filter(att => att.check_in_time).length;
      const absentCount = currentResults.length - presentCount;
      const lateCount = currentResults.filter(att => {
        if (!att.check_in_time) return false;
        const checkInTime = att.check_in_time;
        const workStart = '08:00:00';
        return checkInTime > workStart;
      }).length;

      // Calculate statistics for previous date
      const prevPresentCount = prevResults.filter(att => att.check_in_time).length;
      const prevAbsentCount = prevResults.length - prevPresentCount;
      const prevLateCount = prevResults.filter(att => {
        if (!att.check_in_time) return false;
        const checkInTime = att.check_in_time;
        const workStart = '08:00:00';
        return checkInTime > workStart;
      }).length;

      // Calculate percentage changes
      const presentChange = prevPresentCount > 0 ? Math.round(((presentCount - prevPresentCount) / prevPresentCount) * 100) : 0;
      const absentChange = prevAbsentCount > 0 ? Math.round(((absentCount - prevAbsentCount) / prevAbsentCount) * 100) : 0;
      const lateChange = prevLateCount > 0 ? Math.round(((lateCount - prevLateCount) / prevLateCount) * 100) : 0;

      const stats = {
        present: { count: presentCount, change: presentChange },
        absent: { count: absentCount, change: absentChange },
        late: { count: lateCount, change: lateChange },
        total: { count: currentResults.length, change: 0 } // Total karyawan tidak berubah
      };

      res.render('admin/presensi', { admin: req.session.user, attendance: currentResults, today: selectedDate, stats });
    });
  });
});

app.get('/admin/analitik', isAuthenticated, (req, res) => {
  if (req.session.user.role !== 'admin') return res.redirect('/user');

  // Query untuk distribusi jabatan
  const jabatanQuery = `
    SELECT jabatan, COUNT(*) as count
    FROM users
    WHERE jabatan IS NOT NULL AND jabatan != ''
    GROUP BY jabatan
    ORDER BY count DESC
  `;

  // Query untuk rata-rata usia
  const usiaQuery = `
    SELECT AVG(umur) as avg_age, COUNT(*) as total_users
    FROM users
    WHERE umur > 0
  `;

  // Query untuk tingkat kehadiran bulan ini
  const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
  const attendanceQuery = `
    SELECT
      COUNT(CASE WHEN a.status = 'present' THEN 1 END) as present_count,
      COUNT(*) as total_records
    FROM attendance a
    WHERE DATE_FORMAT(a.date, '%Y-%m') = ?
  `;

  // Query untuk tren kehadiran (6 bulan terakhir)
  const trendQuery = `
    SELECT
      DATE_FORMAT(date, '%Y-%m') as month,
      COUNT(CASE WHEN status = 'present' THEN 1 END) as present,
      COUNT(*) as total
    FROM attendance
    WHERE date >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
    GROUP BY DATE_FORMAT(date, '%Y-%m')
    ORDER BY month
  `;

  db.query(jabatanQuery, (err, jabatanData) => {
    if (err) return res.status(500).send('Server error');

    db.query(usiaQuery, (err, usiaData) => {
      if (err) return res.status(500).send('Server error');

      db.query(attendanceQuery, [currentMonth], (err, attendanceData) => {
        if (err) return res.status(500).send('Server error');

        db.query(trendQuery, (err, trendData) => {
          if (err) return res.status(500).send('Server error');

          const analytics = {
            jabatan: jabatanData,
            avgAge: usiaData[0]?.avg_age || 0,
            totalUsers: usiaData[0]?.total_users || 0,
            attendanceRate: attendanceData[0]?.total_records > 0 ?
              (attendanceData[0].present_count / attendanceData[0].total_records * 100) : 0,
            attendanceTrend: trendData
          };

          res.render('admin/analitik', { admin: req.session.user, analytics });
        });
      });
    });
  });
});

// === ADMIN CRUD ROUTES ===

// Add new employee
app.post('/admin/add', isAuthenticated, (req, res) => {
  if (req.session.user.role !== 'admin') return res.redirect('/user');
  const { nama, email, password, umur, jabatan, gaji, status, role } = req.body;
  if (!nama || !email || !password)
    return res.render('admin', { admin: req.session.user, users: [], error: 'Nama, email, dan password harus diisi' });

  const hashedPassword = bcrypt.hashSync(password, 10);
  const query = `
    INSERT INTO users (nama, email, password, role, gaji, umur, jabatan, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(query, [nama, email, hashedPassword, role || 'user', gaji || 0, umur || 0, jabatan || '', status || 'aktif'], (err) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY')
        return res.render('admin/karyawan', { admin: req.session.user, users: [], error: 'Email sudah terdaftar' });
      return res.status(500).send('Gagal menambah pegawai');
    }
    res.redirect('/admin/karyawan');
  });
});

// Edit employee - GET
app.get('/admin/edit/:id', isAuthenticated, (req, res) => {
  if (req.session.user.role !== 'admin') return res.redirect('/user');
  const userId = req.params.id;
  const query = 'SELECT * FROM users WHERE id = ?';
  db.query(query, [userId], (err, results) => {
    if (err || results.length === 0) return res.status(404).send('Pegawai tidak ditemukan');
    res.render('edit', { user: results[0] });
  });
});

// Edit employee - POST
app.post('/admin/edit/:id', isAuthenticated, (req, res) => {
  if (req.session.user.role !== 'admin') return res.redirect('/user');
  const userId = req.params.id;
  const { nama, email, password, gaji, umur, jabatan, status, role } = req.body;

  let query, params;
  if (password) {
    const hashedPassword = bcrypt.hashSync(password, 10);
    query = `
      UPDATE users SET nama = ?, email = ?, password = ?, gaji = ?, umur = ?, jabatan = ?, status = ?, role = ?
      WHERE id = ?
    `;
    params = [nama, email, hashedPassword, gaji, umur, jabatan, status, role, userId];
  } else {
    query = `
      UPDATE users SET nama = ?, email = ?, gaji = ?, umur = ?, jabatan = ?, status = ?, role = ?
      WHERE id = ?
    `;
    params = [nama, email, gaji, umur, jabatan, status, role, userId];
  }

  db.query(query, params, (err) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY')
        return res.render('edit', { user: { id: userId, nama, email, gaji, umur, jabatan, status, role }, error: 'Email sudah terdaftar' });
      return res.status(500).send('Gagal update pegawai');
    }
    res.redirect('/admin/karyawan');
  });
});

// Delete employee
app.get('/admin/delete/:id', isAuthenticated, (req, res) => {
  if (req.session.user.role !== 'admin') return res.redirect('/user');
  const userId = req.params.id;
  if (userId == req.session.user.id) return res.status(400).send('Tidak bisa hapus diri sendiri');

  const query = 'DELETE FROM users WHERE id = ?';
  db.query(query, [userId], (err) => {
    if (err) return res.status(500).send('Gagal hapus pegawai');
    res.redirect('/admin/karyawan');
  });
});





// === USER ROUTES ===
app.get('/user', isAuthenticated, (req, res) => {
  if (req.session.user.role === 'admin') return res.redirect('/admin');
  res.render('user', { user: req.session.user });
});

app.get('/user/presensi', isAuthenticated, (req, res) => {
  if (req.session.user.role === 'admin') return res.redirect('/admin');
  const userId = req.session.user.id;
  const today = new Date().toISOString().split('T')[0];
  const queryToday = 'SELECT * FROM attendance WHERE user_id = ? AND date = ?';
  const queryHistory = 'SELECT * FROM attendance WHERE user_id = ? ORDER BY date DESC LIMIT 30';
  db.query(queryToday, [userId, today], (err, todayResult) => {
    if (err) return res.status(500).send('Server error');
    db.query(queryHistory, [userId], (err, historyResult) => {
      if (err) return res.status(500).send('Server error');
      res.render('user/presensi', {
        user: req.session.user,
        todayAttendance: todayResult[0] || null,
        attendanceHistory: historyResult
      });
    });
  });
});



app.post('/user/checkin', isAuthenticated, (req, res) => {
  if (req.session.user.role === 'admin') return res.status(403).json({ success: false, message: 'Admin tidak bisa check in' });
  const userId = req.session.user.id;
  const today = new Date().toISOString().split('T')[0];
  const now = new Date().toTimeString().split(' ')[0];
  const query = `
    INSERT INTO attendance (user_id, date, check_in_time, status)
    VALUES (?, ?, ?, 'present')
    ON DUPLICATE KEY UPDATE check_in_time = VALUES(check_in_time), status = 'present'
  `;
  db.query(query, [userId, today, now], (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Check in gagal' });
    res.json({ success: true, message: 'Check in berhasil!' });
  });
});

app.post('/user/checkout', isAuthenticated, (req, res) => {
  if (req.session.user.role === 'admin') return res.status(403).json({ success: false, message: 'Admin tidak bisa check out' });
  const userId = req.session.user.id;
  const today = new Date().toISOString().split('T')[0];
  const now = new Date().toTimeString().split(' ')[0];
  const query = 'UPDATE attendance SET check_out_time = ?, status = "present" WHERE user_id = ? AND date = ?';
  db.query(query, [now, userId, today], (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Check out gagal' });
    res.json({ success: true, message: 'Check out berhasil!' });
  });
});



// Jalankan server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
