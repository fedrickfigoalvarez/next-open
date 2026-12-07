# Tasks: nextopen

Aturan: kerjakan satu tugas per permintaan, sesuai urutan. Setelah selesai
jalankan `npm run lint` dan `npm run build`, lalu centang tugasnya.

- [x] 1. Setup Prisma 7 dan koneksi ke PostgreSQL lokal (database nextopen).
     Baca dokumentasi Prisma 7 dulu. Buat model Note sesuai design.md,
     jalankan migrasi. Selesai bila tabel Note terlihat di DBeaver.
- [x] 2. Buat lib/prisma.ts (satu instance Prisma Client).
- [x] 3. Setup token desain di Tailwind dan font. Baca design-system.md
     dan desain-ui.md. Selesai bila warna dan font terpakai di halaman.
- [x] 4. Layout dasar dan navbar sederhana.
- [x] 5. Halaman daftar catatan, terbaru di atas, dengan pesan kosong
     yang ramah. Selesai bila data dari database tampil.
- [x] 6. Tambah catatan: form (NoteForm), Server Action, validasi judul
     di server dengan error jelas di form.
- [x] 7. Halaman detail catatan.
- [x] 8. Edit catatan: pakai ulang NoteForm.
- [x] 9. Hapus catatan dengan konfirmasi (DeleteButton).
- [x] 10. Rapikan: cek tampilan mobile, lint, build. Cocokkan dengan
      kriteria selesai di prd.md.
