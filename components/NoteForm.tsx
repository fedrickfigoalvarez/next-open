"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { NoteFormState } from "@/app/actions";

type NoteFormProps = {
  action: (state: NoteFormState, formData: FormData) => Promise<NoteFormState>;
  initialValues?: {
    title?: string;
    content?: string;
  };
  submitLabel?: string;
  cancelHref?: string;
};

const fieldBaseClass =
  "w-full rounded-control border bg-background px-3 text-base text-heading placeholder:text-muted transition-colors duration-200 focus:outline-none focus:ring-2";

export default function NoteForm({
  action,
  initialValues,
  submitLabel = "Simpan catatan",
  cancelHref = "/",
}: NoteFormProps) {
  const [state, formAction, isPending] = useActionState(action, {
    errors: {},
    values: {
      title: initialValues?.title ?? "",
      content: initialValues?.content ?? "",
    },
  });

  const titleError = state.errors.title;

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-medium text-heading">
          Judul
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={state.values.title}
          aria-invalid={titleError ? true : undefined}
          aria-describedby={titleError ? "title-error" : undefined}
          placeholder="Judul catatan"
          className={`h-10 ${fieldBaseClass} ${
            titleError
              ? "border-danger focus:border-danger focus:ring-danger/30"
              : "border-border focus:border-primary focus:ring-primary/30"
          }`}
        />
        {titleError ? (
          <p id="title-error" role="alert" className="text-sm text-danger">
            {titleError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="content" className="text-sm font-medium text-heading">
          Isi <span className="font-normal text-muted">(opsional)</span>
        </label>
        <textarea
          id="content"
          name="content"
          rows={6}
          defaultValue={state.values.content}
          placeholder="Tulis isi catatan..."
          className={`min-h-32 resize-y border-border py-2 ${fieldBaseClass} focus:border-primary focus:ring-primary/30`}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href={cancelHref}
          className="inline-flex w-full items-center justify-center rounded-control border border-border bg-background px-4 py-2 text-sm font-medium text-heading transition-colors duration-200 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
        >
          Batal
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex w-full items-center justify-center rounded-control bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-disabled disabled:hover:bg-disabled sm:w-auto"
        >
          {isPending ? "Menyimpan..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
