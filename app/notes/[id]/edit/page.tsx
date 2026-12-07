import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { updateNote } from "@/app/actions";
import NoteForm from "@/components/NoteForm";
import prisma from "@/lib/prisma";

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

export default function EditNotePage({
  params,
}: PageProps<"/notes/[id]/edit">) {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
      <Suspense fallback={<EditLoading />}>
        <EditNote params={params} />
      </Suspense>
    </div>
  );
}

async function EditNote({ params }: { params: Promise<{ id: string }> }) {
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

  const updateNoteWithId = updateNote.bind(null, note.id);

  return (
    <>
      <Link
        href={`/notes/${note.id}`}
        className="inline-flex w-fit items-center rounded-control text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Kembali
      </Link>

      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-heading">Edit catatan</h1>
        <p className="text-sm text-body">Perbarui judul atau isi catatan.</p>
      </div>

      <NoteForm
        action={updateNoteWithId}
        initialValues={{
          title: note.title,
          content: note.content ?? "",
        }}
        submitLabel="Simpan perubahan"
        cancelHref={`/notes/${note.id}`}
      />
    </>
  );
}

function EditLoading() {
  return (
    <p
      role="status"
      className="rounded-card border border-border bg-surface px-5 py-6 text-sm text-body sm:px-6"
    >
      Memuat catatan...
    </p>
  );
}
