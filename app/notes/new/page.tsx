import { createNote } from "@/app/actions";
import NoteForm from "@/components/NoteForm";

export default function NewNotePage() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-heading">Tambah catatan</h1>
        <p className="text-sm text-body">
          Isi judul dan isi catatan, lalu simpan.
        </p>
      </div>

      <NoteForm action={createNote} />
    </div>
  );
}
