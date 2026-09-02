import Link from "next/link";
import LogoutButton from "./logout-button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/60 text-white shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/protected/admin"
          className="text-lg font-bold tracking-tight transition hover:text-blue-300"
        >
          Book Discovery
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/protected/admin"
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            Home
          </Link>

          <Link
            href="/productdisplay"
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            Products
          </Link>

          <div className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white">
            <LogoutButton />
          </div>
        </nav>
      </div>
    </header>
  );
}