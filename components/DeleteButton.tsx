"use client";

import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";

type DeleteButtonProps = {
  action: () => Promise<void>;
  noteTitle: string;
};

export default function DeleteButton({ action, noteTitle }: DeleteButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    cancelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function closeDialog() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center justify-center gap-2 rounded-control border border-border bg-background px-4 py-2 text-sm font-medium text-danger transition-colors duration-200 hover:border-danger/40 hover:bg-danger/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger"
      >
        <Trash2 aria-hidden="true" className="size-4" />
        Hapus
      </button>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-heading/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDialog();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            className="w-full max-w-md rounded-card border border-border bg-background p-6 shadow-modal"
          >
            <h2
              id="delete-dialog-title"
              className="text-lg font-semibold text-heading"
            >
              Hapus catatan?
            </h2>
            <p
              id="delete-dialog-description"
              className="mt-2 wrap-break-word text-sm text-body"
            >
              Catatan &ldquo;{noteTitle}&rdquo; akan dihapus permanen. Tindakan
              ini tidak dapat dibatalkan.
            </p>

            <form
              action={action}
              className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"
            >
              <button
                ref={cancelRef}
                type="button"
                onClick={closeDialog}
                className="inline-flex w-full items-center justify-center rounded-control border border-border bg-background px-4 py-2 text-sm font-medium text-heading transition-colors duration-200 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              >
                Batal
              </button>
              <SubmitButton />
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center rounded-control bg-danger px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-danger-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger disabled:cursor-not-allowed disabled:bg-disabled disabled:hover:bg-disabled sm:w-auto"
    >
      {pending ? "Menghapus..." : "Hapus catatan"}
    </button>
  );
}
