import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Tentang | Rez-Note",
  description: "Tentang Rez-Note, aplikasi sederhana untuk mengelola catatan.",
};

const features = [
  {
    title: "Buat catatan",
    desc: "Tulis catatan baru dengan judul dan isi, langsung tersimpan.",
  },
  {
    title: "Lihat dan cari",
    desc: "Semua catatan tampil dalam satu daftar yang mudah dipindai.",
  },
  {
    title: "Edit kapan saja",
    desc: "Perbarui isi catatan tanpa perlu membuat ulang dari awal.",
  },
  {
    title: "Hapus yang tidak perlu",
    desc: "Bersihkan catatan lama supaya daftar tetap rapi.",
  },
];

const stack = ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-10">
      <Reveal>
        <section className="space-y-3">
          <h1 className="text-2xl font-bold text-heading sm:text-3xl">
            Tentang Rez-Note
          </h1>
          <p className="text-body">
            Rez-Note adalah aplikasi sederhana untuk mengelola catatan. Dibuat
            sebagai proyek belajar CRUD: membuat, membaca, mengubah, dan
            menghapus data dengan tampilan yang bersih dan mudah dipakai.
          </p>
        </section>
      </Reveal>

      <section className="space-y-4">
        <Reveal>
          <h2 className="text-lg font-semibold text-heading">Fitur</h2>
        </Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {features.map((f, i) => (
            <li key={f.title} className="min-w-0">
              <Reveal
                delay={(i % 2) * 0.08}
                className="h-full rounded-control border border-border bg-surface p-4"
              >
                <h3 className="text-sm font-semibold text-heading">
                  {f.title}
                </h3>
                <p className="mt-1 text-sm text-body">{f.desc}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <Reveal>
          <h2 className="text-lg font-semibold text-heading">Teknologi</h2>
        </Reveal>
        <ul className="flex flex-wrap gap-2">
          {stack.map((s, i) => (
            <li key={s}>
              <Reveal
                delay={i * 0.06}
                className="rounded-control border border-border bg-background px-3 py-1 text-sm text-body"
              >
                {s}
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Reveal>
        <Link
          href="/"
          className="inline-flex items-center rounded-control bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          Lihat catatan
        </Link>
      </Reveal>
    </div>
  );
}
