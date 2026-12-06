# PRD: nextopen

## Tujuan

Aplikasi CRUD sederhana untuk mengelola catatan. Fokus belajar alur
Next.js + Prisma + PostgreSQL, bukan fitur lengkap.

## Pengguna

Satu pengguna lokal. Tanpa login.

## Data: Catatan

| Field     | Tipe     | Aturan                   |
| --------- | -------- | ------------------------ |
| id        | integer  | auto increment           |
| title     | string   | wajib, maks 100 karakter |
| content   | string   | opsional                 |
| createdAt | datetime | otomatis                 |
| updatedAt | datetime | otomatis                 |

## Fitur wajib

1. Daftar semua catatan (terbaru di atas)
2. Tambah catatan
3. Lihat detail catatan
4. Edit catatan
5. Hapus catatan, dengan konfirmasi sebelum dihapus

## Validasi

- Judul kosong ditolak dengan pesan error yang jelas di form

## Di luar scope (jangan dibuat)

- Login atau multi-user
- Pencarian, filter, pagination
- Upload file
- Deploy

## Kriteria selesai

- Semua fitur wajib berjalan di localhost
- `npm run lint` dan `npm run build` lolos tanpa error
