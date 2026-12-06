import Link from "next/link";
import { Suspense } from "react";
import NavLink from "./NavLink";

export default function Navbar() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="shrink-0 rounded-control text-base font-bold text-heading transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-lg"
        >
          RezCRUD
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-1 sm:gap-2"
        >
          <Suspense
            fallback={
              <span className="px-2 py-2 text-sm font-medium text-body sm:px-3">
                Catatan
              </span>
            }
          >
            <NavLink href="/">Catatan</NavLink>
          </Suspense>

          <Link
            href="/notes/new"
            className="whitespace-nowrap rounded-control bg-primary px-3 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4"
          >
            Tambah catatan
          </Link>
        </nav>
      </div>
    </header>
  );
}
