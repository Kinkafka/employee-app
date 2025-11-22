-- Schema untuk database projek_pegawai

CREATE DATABASE IF NOT EXISTS projek_pegawai;

USE projek_pegawai;

DROP TABLE IF EXISTS attendance;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  gaji DECIMAL(10,2) DEFAULT 0,
  umur INT DEFAULT 0,
  jabatan VARCHAR(255) DEFAULT '',
  status ENUM('aktif', 'cuti') DEFAULT 'aktif',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  date DATE NOT NULL,
  check_in_time TIME NULL,
  check_out_time TIME NULL,
  status ENUM('present', 'absent', 'late', 'half_day') DEFAULT 'absent',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_date (user_id, date)
);



-- Insert admin default (password: 232013)
INSERT INTO users (nama, email, password, role) VALUES
('Admin', 'admin@gmail.com', '$2a$10$dnJ9Lp4t9Zb2cs19/F6ureWxzFHBmQT2enBxcTOvJqkDyZgunHLeG', 'admin');
