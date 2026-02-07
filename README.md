# Squeezer - Alat Optimasi Gambar Profesional

Squeezer adalah aplikasi web modern untuk mengoptimalkan dan mengompres gambar secara batch (banyak sekaligus) tanpa mengurangi kualitas visual. Dibangun dengan Vanilla JavaScript dan Tailwind CSS, aplikasi ini memproses gambar sepenuhnya di browser Anda (lokal), sehingga sangat cepat dan menjaga privasi data Anda.

## Fitur Utama

- **Pemrosesan Batch**: Drag & drop banyak gambar sekaligus untuk diproses secara bersamaan.
- **Privasi Terjamin**: Semua pemrosesan dilakukan secara lokal di browser Anda. Tidak ada gambar yang diupload ke server.
- **Pengaturan Fleksibel**: Atur tingkat kualitas, batas ukuran file (MB), dan resolusi output sesuai kebutuhan.
- **Desain Modern**: Antarmuka Glassmorphism yang estetik dan responsif untuk berbagai perangkat.
- **Dukungan Format**: Mendukung JPG, PNG, WEBP, dan BMP.

## Struktur Proyek

```
optimasi-gambar/
├── css/
│   └── style.css       # Gaya kustom dan animasi
├── js/
│   ├── modules/
│   │   ├── processor.js # Logika inti kompresi gambar
│   │   ├── ui.js       # Manajemen antarmuka dan update DOM
│   │   └── utils.js    # Fungsi-fungsi utilitas
│   └── app.js          # Entry point aplikasi utama
├── index.html          # Struktur utama HTML
├── favicon.svg         # Ikon aplikasi
└── README.md           # Dokumentasi ini
```

## Cara Menjalankan

Karena proyek ini menggunakan teknologi **ES Modules** (Javascript modern), Anda perlu menjalankannya melalui server lokal untuk menghindari pemblokiran keamanan browser (CORS).

### Opsi 1: VS Code Live Server (Direkomendasikan)

Jika Anda menggunakan Visual Studio Code:

1. Instal ekstensi **Live Server**.
2. Klik kanan pada `index.html`.
3. Pilih **"Open with Live Server"**.

### Opsi 2: Menggunakan Node.js

Jika Node.js sudah terinstal di komputer Anda:

```bash
npx serve .
```

### Opsi 3: Menggunakan Python

Jika Python sudah terinstal:

```bash
python -m http.server
```

Lalu buka `http://localhost:8000` di browser Anda.

## Teknologi yang Digunakan

- **Tailwind CSS** (Styling)
- **browser-image-compression** (Library kompresi)
- **Vanilla JavaScript** (ES6+ Modules)
- **HTML5 & CSS3** (Modern Features)

## Kontak & Pembuat

Project ini dikembangkan dan dikelola oleh **Rivan Alamsyah**.

Jika Anda memiliki pertanyaan, saran, atau ingin berkolaborasi, silakan hubungi saya melalui:

- **Email**: [alamsyahrivan14@gmail.com](mailto:alamsyahrivan14@gmail.com)
- **WhatsApp**: [085591142923](https://wa.me/6285591142923)
- **GitHub**: [@rivanalamsyah](https://github.com/rivanalamsyah)
- **Instagram**: [@rivanalamsyah](https://instagram.com/rivanalamsyah)

---

&copy; 2026 Rivan Alamsyah. All rights reserved.
