import Link from "next/link";
import { Suspense } from "react";
import prisma from "@/lib/prisma";
import Reveal from "@/components/Reveal";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const primaryButtonClass =
  "inline-flex items-center justify-center rounded-control bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function Page() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-heading">Catatan</h1>
        <Link href="/notes/new" className={primaryButtonClass}>
          Tambah catatan
        </Link>
      </div>

      <Suspense fallback={<NotesLoading />}>
        <NotesList />
      </Suspense>
    </div>
  );
}

async function NotesList() {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });

  if (notes.length === 0) {
    return <EmptyState />;
  }

  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {notes.map((note) => (
        <li key={note.id} className="min-w-0">
          <Reveal>
            <Link
              href={`/notes/${note.id}`}
              className="flex h-full flex-col gap-2 rounded-card border border-border bg-background p-5 transition-colors duration-200 hover:border-primary/40 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-6"
            >
              <h2 className="wrap-break-word text-lg font-semibold text-heading">
                {note.title}
              </h2>

              {note.content ? (
                <p className="line-clamp-2 wrap-break-word text-sm text-body">
                  {note.content}
                </p>
              ) : null}

              <time
                dateTime={note.createdAt.toISOString()}
                className="mt-auto pt-2 text-xs text-muted"
              >
                {dateFormatter.format(note.createdAt)}
              </time>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function NotesLoading() {
  return (
    <p
      role="status"
      className="rounded-card border border-border bg-surface px-5 py-6 text-sm text-body sm:px-6"
    >
      Memuat catatan...
    </p>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-card border border-dashed border-border bg-surface px-6 py-12 text-center">
      <div className="flex flex-col gap-1">
        <p className="font-medium text-heading">Belum ada catatan.</p>
        <p className="text-sm text-body">
          Mulai dengan menulis catatan pertama Anda.
        </p>
      </div>
      <Link href="/notes/new" className={primaryButtonClass}>
        Buat catatan pertama
      </Link>
    </div>
  );
}
