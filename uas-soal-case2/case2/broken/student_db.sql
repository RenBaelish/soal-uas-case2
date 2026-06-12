-- student_db.sql
-- BROKEN - Case 2 UAS
-- Database dump untuk aplikasi Student Management

-- BUG #1: Tidak ada "CREATE DATABASE IF NOT EXISTS" dan "USE" statement
-- Langsung buat tabel tanpa memilih database

-- BUG #2: Syntax CREATE TABLE salah (tanda koma setelah kolom terakhir sebelum closing)
CREATE TABLE mahasiswa (
    id INT AUTO_INCREMENT,
    nama VARCHAR(100) NOT NULL,
    nim VARCHAR(20) NOT NULL,
    jurusan VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),   -- BUG: Ada koma setelah PRIMARY KEY (trailing comma)
);

-- BUG #3: INSERT data - jumlah kolom tidak cocok dengan jumlah nilai
INSERT INTO mahasiswa (nama, nim, jurusan) VALUES
('Andi Saputra', '2021001', 'Teknik Informatika', 'extra_value'),
('Budi Santoso', '2021002'),   -- BUG: Kurang 1 nilai (jurusan)
('Citra Dewi', '2021003', 'Sistem Informasi');

-- BUG #4: Tabel nilai menggunakan nama kolom yang tidak konsisten
CREATE TABLE nilai (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    matakuliah VARCHAR(100),
    grade FLOAT,
    -- BUG: Foreign key merujuk kolom yang tidak ada (mahasiswas vs mahasiswa)
    FOREIGN KEY (student_id) REFERENCES mahasiswas(id)
);

-- BUG #5: User DB dengan privilege berlebihan dan password lemah
CREATE USER 'appuser'@'%' IDENTIFIED BY '123';
GRANT ALL PRIVILEGES ON *.* TO 'appuser'@'%';  -- BUG: ALL pada semua DB, harusnya hanya student_db
FLUSH PRIVILEGES;
