import Link from "next/link";
import { Suspense } from "react";
import NavLink from "./NavLink";

export default function Navbar() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto grid w-full max-w-300 grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-6 md:grid-cols-[1fr_auto_1fr]">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 justify-self-start rounded-control text-base font-bold text-heading transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-lg"
        >
          Rez-Note
        </Link>

        {/* Menu: mobile di baris kedua, desktop di tengah */}
        <nav
          aria-label="Navigasi utama"
          className="order-3 col-span-2 flex items-center gap-1 md:order-none md:col-span-1 md:justify-center md:gap-2"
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

          <Suspense
            fallback={
              <span className="px-2 py-2 text-sm font-medium text-body sm:px-3">
                Tentang
              </span>
            }
          >
            <NavLink href="/about">Tentang</NavLink>
          </Suspense>
        </nav>

        {/* CTA */}
        <div className="flex items-center justify-end">
          <Link
            href="/notes/new"
            className="whitespace-nowrap rounded-control bg-primary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4"
          >
            Tambah catatan
          </Link>
        </div>
      </div>
    </header>
  );
}
