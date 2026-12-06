# Design System — Minimalis & Modern

## 1. Filosofi Desain

Desain menggunakan pendekatan **Minimalis, Bersih, dan Modern**.

Tampilan harus terasa profesional, ringan, elegan, dan mudah digunakan tanpa dekorasi yang berlebihan.

### Prinsip Utama

- **Minimalis:** Hindari elemen yang tidak diperlukan dan dekorasi berlebihan.
- **Bersih:** Gunakan jarak, perataan, dan tata letak yang konsisten.
- **Modern:** Gunakan bayangan tipis, interaksi halus, sudut membulat, dan detail sederhana.
- **Konsisten:** Pertahankan penggunaan warna, tipografi, jarak, dan komponen yang seragam.
- **Mudah Digunakan:** Utamakan kenyamanan pengguna dan kemudahan navigasi.

## 2. Palet Warna

Gunakan warna putih dan biru sebagai warna utama, dengan pink sebagai warna aksen.

### Warna Utama

| Nama          | Warna      | Kode      | Penggunaan                         |
| ------------- | ---------- | --------- | ---------------------------------- |
| Primary       | Biru       | `#2563EB` | Tombol utama, tautan, elemen aktif |
| Primary Hover | Biru Gelap | `#1D4ED8` | Efek hover tombol                  |
| Primary Light | Biru Muda  | `#EFF6FF` | Latar belakang dan sorotan         |
| Background    | Putih      | `#FFFFFF` | Latar belakang utama               |
| Surface       | Putih Abu  | `#F8FAFC` | Kartu dan bagian sekunder          |

### Warna Aksen

| Nama         | Warna      | Kode      | Penggunaan                         |
| ------------ | ---------- | --------- | ---------------------------------- |
| Accent       | Pink       | `#EC4899` | Sorotan kecil dan elemen dekoratif |
| Accent Light | Pink Muda  | `#FCE7F3` | Latar belakang aksen               |
| Accent Hover | Pink Gelap | `#DB2777` | Interaksi elemen pink              |

### Warna Netral

| Nama     | Warna     | Kode      | Penggunaan         |
| -------- | --------- | --------- | ------------------ |
| Heading  | Slate 900 | `#0F172A` | Judul utama        |
| Body     | Slate 600 | `#475569` | Teks dan deskripsi |
| Muted    | Slate 400 | `#94A3B8` | Informasi sekunder |
| Border   | Slate 200 | `#E2E8F0` | Garis pembatas     |
| Disabled | Slate 300 | `#CBD5E1` | Elemen nonaktif    |

### Aturan Penggunaan Warna

- Putih harus menjadi warna latar belakang yang dominan.
- Biru menjadi warna identitas utama dan interaksi.
- Pink hanya digunakan sebagai aksen, bukan warna dominan.
- Gunakan warna netral untuk teks, garis pembatas, dan elemen sekunder.
- Hindari penggunaan gradasi berlebihan.
- Pastikan kontras teks dan latar belakang tetap nyaman dibaca.

## 3. Tipografi

Gunakan jenis huruf Sans-serif modern dengan tingkat keterbacaan yang baik.

### Rekomendasi Font

- **Utama:** Inter
- **Alternatif:** Geist
- **Alternatif:** Plus Jakarta Sans

### Ukuran Tipografi

| Elemen      | Ukuran  | Ketebalan |
| ----------- | ------- | --------- |
| Judul Besar | 48–64px | 700       |
| H1          | 36px    | 700       |
| H2          | 28px    | 600       |
| H3          | 22px    | 600       |
| H4          | 18px    | 600       |
| Teks Utama  | 16px    | 400       |
| Teks Kecil  | 14px    | 400       |
| Keterangan  | 12px    | 400       |

### Aturan Tipografi

- Gunakan ukuran teks yang jelas dan mudah dibaca.
- Buat hierarki judul yang mudah dikenali.
- Gunakan ketebalan Medium atau Semibold untuk elemen penting.
- Hindari penggunaan terlalu banyak jenis font.
- Gunakan jarak antarbaris 1.5–1.7 untuk teks utama.
- Jangan membuat semua teks terlihat tebal.

## 4. Tata Letak dan Jarak

Gunakan sistem jarak yang konsisten berdasarkan kelipatan 4px.

| Nama | Ukuran |
| ---- | ------ |
| XS   | 4px    |
| SM   | 8px    |
| MD   | 16px   |
| LG   | 24px   |
| XL   | 32px   |
| 2XL  | 48px   |
| 3XL  | 64px   |
| 4XL  | 80px   |

### Aturan Tata Letak

- Berikan ruang kosong yang cukup antarbagian.
- Gunakan sistem grid yang konsisten.
- Hindari tata letak yang terlalu padat.
- Gunakan kontainer terpusat untuk halaman website.
- Lebar maksimal konten disarankan 1200px.
- Pastikan tata letak responsif untuk perangkat mobile, tablet, dan desktop.
- Pertahankan jarak horizontal yang konsisten.

## 5. Sudut dan Bayangan

### Sudut Membulat

| Elemen           | Ukuran |
| ---------------- | ------ |
| Elemen Kecil     | 6px    |
| Tombol dan Input | 8px    |
| Kartu            | 12px   |
| Kontainer Besar  | 16px   |
| Badge / Pill     | 999px  |

### Bayangan

Gunakan bayangan tipis hanya ketika diperlukan.

- Kartu: `0 2px 8px rgba(15, 23, 42, 0.04)`
- Dropdown: `0 4px 16px rgba(15, 23, 42, 0.08)`
- Modal: `0 12px 32px rgba(15, 23, 42, 0.12)`

Hindari bayangan yang terlalu tebal dan efek bertumpuk.

## 6. Panduan Komponen

### Tombol

- Tombol utama menggunakan latar belakang biru dengan teks putih.
- Tombol sekunder menggunakan latar putih dengan garis pembatas tipis.
- Tombol aksen boleh menggunakan warna pink untuk tindakan khusus.
- Gunakan padding dan sudut yang konsisten.
- Sediakan kondisi hover, aktif, fokus, dan nonaktif.
- Hindari penggunaan gradasi yang tidak diperlukan.

### Kartu

- Gunakan latar belakang putih.
- Gunakan garis pembatas tipis `#E2E8F0`.
- Gunakan padding 16–24px.
- Gunakan sudut membulat 12px.
- Hindari bayangan berlebihan.
- Susun konten agar mudah dibaca.

### Formulir dan Input

- Gunakan latar belakang putih.
- Gunakan garis pembatas abu-abu yang halus.
- Sediakan label dan placeholder yang jelas.
- Gunakan warna biru untuk kondisi fokus.
- Gunakan pink atau merah untuk sorotan dan validasi yang sesuai.
- Pertahankan tinggi input yang konsisten.

### Navigasi

- Buat navigasi sederhana dan mudah dipahami.
- Gunakan warna biru untuk menu aktif.
- Gunakan warna netral untuk menu tidak aktif.
- Hindari ikon dan dekorasi yang tidak diperlukan.
- Pertahankan jarak antaritem navigasi.

### Badge

- Gunakan latar belakang biru muda atau pink muda.
- Buat teks badge singkat.
- Gunakan warna lembut, bukan warna yang terlalu mencolok.

## 7. Ikon

- Gunakan Lucide Icons sebagai pustaka ikon utama.
- Pertahankan ukuran ikon yang konsisten.
- Ukuran yang disarankan: 16px, 18px, 20px, dan 24px.
- Utamakan ikon bergaya outline.
- Hindari mencampurkan berbagai gaya ikon.

## 8. Interaksi dan Animasi

Interaksi harus terasa halus dan tidak mengganggu.

### Aturan Interaksi

- Gunakan transisi antara 150ms hingga 250ms.
- Terapkan efek hover yang sederhana.
- Tombol dapat mengalami perubahan warna saat diarahkan.
- Kartu dapat memiliki transisi garis pembatas atau bayangan.
- Hindari animasi yang berlebihan.
- Perhatikan preferensi pengguna yang mengurangi animasi.
- Sediakan indikator fokus yang jelas untuk navigasi keyboard.

## 9. Desain Responsif

Gunakan pendekatan Mobile First dan kembangkan tata letak secara bertahap untuk layar yang lebih besar.

### Ukuran Layar

| Perangkat     | Lebar          |
| ------------- | -------------- |
| Mobile        | < 640px        |
| Tablet        | 640px – 1023px |
| Desktop       | ≥ 1024px       |
| Desktop Besar | ≥ 1280px       |

### Aturan Responsif

- Pastikan tata letak menyesuaikan ukuran layar.
- Hindari scroll horizontal yang tidak diperlukan.
- Susun kolom menjadi vertikal pada perangkat mobile jika diperlukan.
- Pertahankan keterbacaan teks di semua perangkat.
- Pastikan tombol dan elemen interaktif nyaman disentuh.

## 10. Hal yang Dianjurkan dan Dihindari

### Dianjurkan

- Gunakan ruang kosong secukupnya.
- Pertahankan hierarki visual yang jelas.
- Buat tata letak sederhana dan konsisten.
- Gunakan biru sebagai warna utama interaksi.
- Gunakan pink secukupnya sebagai aksen.
- Utamakan garis pembatas tipis daripada bayangan tebal.
- Buat komponen yang dapat digunakan kembali.

### Dihindari

- Jangan menggunakan terlalu banyak warna.
- Jangan menggunakan gradasi secara berlebihan.
- Jangan menggunakan bayangan yang terlalu tebal.
- Jangan menambahkan elemen dekoratif yang tidak diperlukan.
- Jangan membuat semua elemen terlalu membulat.
- Jangan menjadikan pink sebagai warna dominan.
- Jangan membuat tampilan terlalu padat.
- Jangan membuat setiap bagian menjadi kartu tanpa alasan.

## 11. Arah Visual Keseluruhan

Hasil akhir desain harus memberikan kesan:

- Modern dan profesional.
- Minimalis dan elegan.
- Bersih dan lapang.
- Ramah tetapi tidak terlalu ramai.
- Konsisten dan seimbang secara visual.

**Identitas Warna:** Putih + Biru + Aksen Pink.

**Karakter Desain:** Minimalis, Bersih, Modern, Elegan, Profesional.

**Referensi Visual:** Antarmuka SaaS modern, dashboard admin bersih, dan aplikasi web minimalis kontemporer.
