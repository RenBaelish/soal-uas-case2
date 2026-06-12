# UJIAN AKHIR SEMESTER (UAS)
## Mata Kuliah: Administrasi Server Linux
## Waktu: 120 Menit | Sifat: Open Tools (Terminal)

---

> **Petunjuk Umum:**
> - Setiap case sudah disediakan file yang perlu diperbaiki
> - Kerjakan setiap case secara berurutan
> - Dokumentasikan setiap perubahan yang Anda buat (screenshot atau catatan perintah)
> - Nilai berdasarkan ketepatan solusi dan pemahaman diagnosa

---

## CASE 2 — Database & Aplikasi Gagal Running (100 Poin)

### Latar Belakang
Tim pengembang menyerahkan aplikasi **Student Management API** berbasis Node.js + MySQL. Saat di-deploy, aplikasi crash saat start, dan database tidak bisa di-import. Nginx juga tidak bisa mem-proxy request ke aplikasi.

### File yang Diberikan
```
case2/broken/
├── app.js                 ← Kode Node.js Express API
├── student_db.sql         ← MySQL database dump
├── nginx-studentapp.conf  ← Konfigurasi Nginx reverse proxy
├── .env                   ← Environment variables
└── package.json           ← NPM package manifest
```

### Target Akhir
- [ ] `mysql -u root < student_db.sql` berhasil tanpa error
- [ ] `npm start` berhasil, server berjalan di port **3000**
- [ ] `curl http://localhost/api/students` mengembalikan daftar mahasiswa (JSON)
- [ ] `curl -X POST http://localhost/api/students -H "Content-Type: application/json" -d '{"nama":"Test","nim":"9999","jurusan":"TI"}'` berhasil menambah data

### Pertanyaan
1. **(30 poin)** Perbaiki `student_db.sql`. Identifikasi minimal 4 error SQL dan jelaskan penyebabnya.
2. **(45 poin)** Perbaiki `app.js` dan `.env`. Identifikasi semua bug koneksi database, port mismatch, dan error handling yang hilang.
3. **(30 poin)** Perbaiki `nginx-studentapp.conf`. Jelaskan mengapa konfigurasi awal gagal mem-proxy request dan bagaimana cara memverifikasi nginx config yang benar (`nginx -t`).


---
