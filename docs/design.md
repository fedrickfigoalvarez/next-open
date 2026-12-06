# Design: nextopen

## Stack

- Next.js (App Router) + TypeScript, versi sesuai package.json
- Prisma 7 + PostgreSQL lokal (database: nextopen)
- Tailwind CSS
- Tanpa library UI tambahan

Aturan versi: Next.js dan Prisma 7 punya perubahan dari versi lama.
Baca dokumentasi resmi (Next.js di node_modules/next/dist/docs/,
Prisma 7 di docs resminya) sebelum menulis kode. Jangan mengandalkan
ingatan.

## Struktur folder

(Sesuaikan dengan struktur project: cek apakah memakai folder src/)

app/
page.tsx # daftar catatan
notes/
new/page.tsx # form tambah
[id]/page.tsx # detail
[id]/edit/page.tsx # form edit
actions.ts # Server Actions: create, update, delete
components/
NoteForm.tsx # form dipakai ulang untuk tambah dan edit
DeleteButton.tsx # tombol hapus dengan konfirmasi
lib/
prisma.ts # satu instance Prisma Client
prisma/
schema.prisma

## Model data

model Note {
id Int @id @default(autoincrement())
title String @db.VarChar(100)
content String?
createdAt DateTime @default(now())
updatedAt DateTime @updatedAt
}

## Pola kode

- Operasi data lewat Server Actions di app/actions.ts, tanpa API route
- Semua akses database lewat lib/prisma.ts
- Halaman default Server Component; "use client" hanya untuk komponen
  yang butuh interaksi (konfirmasi hapus, state form)
- Validasi judul dilakukan di server; error ditampilkan di form
- Setelah create/update/delete, refresh data dengan revalidatePath
  lalu redirect

## Konfigurasi

- DATABASE_URL disimpan di .env, jangan di-commit
- Sediakan .env.example tanpa nilai rahasia
