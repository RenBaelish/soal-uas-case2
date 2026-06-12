// app.js - Student Management API
// BROKEN - Case 2 UAS

const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

// BUG #1: Port dari env tidak di-parse sebagai integer
const PORT = process.env.APP_PORT || "3000";  // Tetap string, bisa menyebabkan masalah

// BUG #2: DB config - host typo dan credentials salah
const db = mysql.createConnection({
    host: 'localhos',          // BUG: Typo "localhos" harusnya "localhost"
    port: 3307,                 // BUG: Port MySQL salah (harusnya 3306)
    user: 'root',
    password: 'wrongpassword', // BUG: Password salah
    database: 'student_db'
});

// BUG #3: Tidak ada error handling pada koneksi DB
db.connect();  // Harusnya: db.connect((err) => { if(err) throw err; });

app.get('/students', (req, res) => {
    // BUG #4: Query SQL salah - nama tabel typo
    const sql = 'SELECT * FROM mahasiswas';  // Harusnya "mahasiswa"
    db.query(sql, (err, results) => {
        if (err) {
            // BUG #5: Error tidak dikembalikan ke client dengan status code yang benar
            res.send('Error: ' + err.message);  // Harusnya res.status(500).json(...)
            return;
        }
        res.json(results);
    });
});

app.post('/students', (req, res) => {
    const { nama, nim, jurusan } = req.body;

    // BUG #6: Tidak ada validasi input
    const sql = 'INSERT INTO mahasiswa (nama, nim, jurusan) VALUES (?, ?, ?)';
    db.query(sql, [nama, nim, jurusan], (err, result) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ message: 'Student added', id: result.insertId });
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// BUG #7: Listen tidak menggunakan PORT variable yang sudah didefinisikan
app.listen(3001, () => {
    console.log('Server running on port 3001');  // Hardcoded, tidak pakai PORT
});
