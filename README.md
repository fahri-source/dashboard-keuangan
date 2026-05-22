# 📊 Dashboard Keuangan

Aplikasi web untuk mengelola keuangan pribadi dengan fitur input transaksi, perhitungan otomatis, dan tracking progress target tabungan Rp100 juta.

## ✨ Fitur

- ✅ Input transaksi (Pemasukan, Pengeluaran, Tabungan)
- ✅ Kategori dinamis untuk setiap jenis transaksi
- ✅ Perhitungan otomatis (Total, Saldo, Balance)
- ✅ Progress tracking target Rp100 juta dengan estimasi waktu
- ✅ Riwayat transaksi dengan filter
- ✅ Penyimpanan otomatis di localStorage
- ✅ Responsive design (mobile-friendly)
- 🆕 Balance calculation yang realistis (termasuk saving)
- 🆕 Estimasi timeline untuk mencapai target

## 🚀 Deployment ke GitHub Pages (GRATIS!)

### Langkah 1: Buat Repository
1. Buka [github.com](https://github.com)
2. Klik **+** → **New repository**
3. Nama: `dashboard-keuangan` (atau nama lain)
4. Pilih **Public**
5. Klik **Create repository**

### Langkah 2: Upload File
```bash
# Clone repository
git clone https://github.com/USERNAME/dashboard-keuangan.git
cd dashboard-keuangan

# Copy file HTML, CSS, JS dari folder ini ke folder repository
# Lalu:
git add .
git commit -m "Initial commit: Dashboard Keuangan"
git push origin main
```

**ATAU** Upload langsung via GitHub web interface:
1. Di repository page, klik **Add file** → **Upload files**
2. Drag & drop: `index.html`, `style.css`, `script.js`
3. Commit changes

### Langkah 3: Aktifkan GitHub Pages
1. Buka **Settings** di repository
2. Scroll ke **Pages** (di sidebar kiri)
3. Branch: `main`
4. Folder: `/ (root)`
5. Klik **Save**

### Langkah 4: Akses Dashboard
```
https://USERNAME.github.io/dashboard-keuangan
```

Tunggu 1-2 menit, dashboard Anda live! 🎉

## 💻 Cara Menggunakan Lokal

1. Download atau clone file ini
2. Buka `index.html` di browser
3. Mulai input transaksi

Data otomatis tersimpan di browser Anda!

## 📝 Struktur File

```
dashboard-keuangan/
├── index.html    # Struktur HTML
├── style.css     # Styling & responsive design
├── script.js     # Logika aplikasi & localStorage
└── README.md     # Dokumentasi ini
```

## 🔧 Teknologi

- **HTML5** - Struktur
- **CSS3** - Styling & Responsive
- **Vanilla JavaScript** - No frameworks
- **LocalStorage API** - Penyimpanan data

## 📊 Kategori Transaksi

**Pemasukan:**
- Gaji, Bonus, Freelance, Penjualan, Hadiah, Lainnya

**Pengeluaran:**
- Makan, Kontrakan, Transport, Belanja, Hiburan, Kesehatan, Listrik, Internet, Lainnya

**Investasi/Tabungan:**
- Deposito, Emas, Tabungan Rencana, Tabungan Mba Reni, Lainnya

## 🎯 Fitur Target

- Target: Rp100 juta
- Progress bar visual
- Persentase detail (1 desimal)
- **Estimasi timeline mencapai target** ✨

**Formula estimasi:**
```
Rata-rata saving per bulan = Total saving / Bulan elapsed
Bulan dibutuhkan = Sisa target / Rata-rata per bulan
Konversi ke tahun + bulan
```

## 🚀 Coming Soon (Upgrade Berikutnya)

- 📈 Chart.js Integration (Pie & Bar charts)
- 📥 Export to CSV
- 🌙 Dark Mode Toggle
- 📱 PWA (Progressive Web App)
- 📊 Monthly report analytics

## 💡 Tips

1. **Backup Data**: Export ke CSV secara berkala
2. **Kategori Custom**: Edit file `script.js` untuk tambah kategori
3. **Target Custom**: Ubah `TARGET_AMOUNT` di `script.js`
4. **Multiple Devices**: Sinkronisasi manual via export/import CSV

## 📱 Kompatibilitas

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile Browsers (iOS Safari, Chrome Android)

## 📄 Lisensi

Free to use untuk keperluan pribadi. Silakan modify sesuai kebutuhan!

## 👤 Author

Dashboard Keuangan - 2026

---

**Happy Financial Planning! 💰**
