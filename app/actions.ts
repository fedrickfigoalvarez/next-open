"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/prisma";

export type NoteFormState = {
  errors: {
    title?: string;
  };
  values: {
    title: string;
    content: string;
  };
};

const MAX_NOTE_ID = 2_147_483_647;

function readField(formData: FormData, key: string, fallback: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : fallback;
}

function readValues(
  prevState: NoteFormState,
  formData: FormData,
): NoteFormState["values"] {
  return {
    title: readField(formData, "title", prevState.values.title),
    content: readField(formData, "content", prevState.values.content),
  };
}

function validateTitle(values: NoteFormState["values"]): NoteFormState["errors"] {
  const title = values.title.trim();
  const errors: NoteFormState["errors"] = {};

  if (!title) {
    errors.title = "Judul wajib diisi.";
  } else if (title.length > 100) {
    errors.title = "Judul maksimal 100 karakter.";
  }

  return errors;
}

function toNoteData(values: NoteFormState["values"]) {
  const content = values.content.trim();

  return {
    title: values.title.trim(),
    content: content ? content : null,
  };
}

export async function createNote(
  prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const values = readValues(prevState, formData);
  const errors = validateTitle(values);

  if (errors.title) {
    return { errors, values };
  }

  await prisma.note.create({
    data: toNoteData(values),
  });

  revalidatePath("/");
  redirect("/");
}

export async function updateNote(
  id: number,
  prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  if (!Number.isInteger(id) || id < 1 || id > MAX_NOTE_ID) {
    notFound();
  }

  const values = readValues(prevState, formData);
  const errors = validateTitle(values);

  if (errors.title) {
    return { errors, values };
  }

  const existingNote = await prisma.note.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existingNote) {
    notFound();
  }

  await prisma.note.update({
    where: { id },
    data: toNoteData(values),
  });

  revalidatePath("/");
  revalidatePath(`/notes/${id}`);
  redirect(`/notes/${id}`);
}

export async function deleteNote(id: number): Promise<void> {
  if (!Number.isInteger(id) || id < 1 || id > MAX_NOTE_ID) {
    notFound();
  }

  const { count } = await prisma.note.deleteMany({
    where: { id },
  });

  if (count === 0) {
    notFound();
  }

  revalidatePath("/");
  revalidatePath(`/notes/${id}`);
  redirect("/");
}
