import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { deleteNote } from "@/app/actions";
import DeleteButton from "@/components/DeleteButton";
import prisma from "@/lib/prisma";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const MAX_NOTE_ID = 2_147_483_647;

function parseNoteId(value: string): number | null {
  if (!/^[1-9]\d*$/.test(value)) {
    return null;
  }

  const id = Number(value);

  if (!Number.isSafeInteger(id) || id > MAX_NOTE_ID) {
    return null;
  }

  return id;
}

export default function NoteDetailPage({ params }: PageProps<"/notes/[id]">) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <Link
        href="/"
        className="inline-flex w-fit items-center rounded-control text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Kembali
      </Link>

      <Suspense fallback={<DetailLoading />}>
        <NoteDetail params={params} />
      </Suspense>
    </div>
  );
}

async function NoteDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const noteId = parseNoteId(id);

  if (noteId === null) {
    notFound();
  }

  const note = await prisma.note.findUnique({
    where: { id: noteId },
  });

  if (!note) {
    notFound();
  }

  const createdLabel = dateFormatter.format(note.createdAt);
  const updatedLabel = dateFormatter.format(note.updatedAt);

  return (
    <article className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <h1 className="wrap-break-word text-3xl font-bold leading-tight text-heading">
            {note.title}
          </h1>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Link
              href={`/notes/${note.id}/edit`}
              className="inline-flex items-center justify-center rounded-control border border-border bg-background px-4 py-2 text-sm font-medium text-heading transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Edit
            </Link>
            <DeleteButton
              action={deleteNote.bind(null, note.id)}
              noteTitle={note.title}
            />
          </div>
        </div>

        <dl className="flex flex-col gap-1 text-sm text-muted">
          <div className="flex flex-wrap gap-x-2">
            <dt>Dibuat</dt>
            <dd>
              <time dateTime={note.createdAt.toISOString()}>
                {createdLabel}
              </time>
            </dd>
          </div>
          {updatedLabel !== createdLabel ? (
            <div className="flex flex-wrap gap-x-2">
              <dt>Diubah</dt>
              <dd>
                <time dateTime={note.updatedAt.toISOString()}>
                  {updatedLabel}
                </time>
              </dd>
            </div>
          ) : null}
        </dl>
      </header>

      {note.content ? (
        <p className="whitespace-pre-wrap wrap-break-word text-base leading-relaxed text-body">
          {note.content}
        </p>
      ) : null}
    </article>
  );
}

function DetailLoading() {
  return (
    <p
      role="status"
      className="rounded-card border border-border bg-surface px-5 py-6 text-sm text-body sm:px-6"
    >
      Memuat catatan...
    </p>
  );
}
