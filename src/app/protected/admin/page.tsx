import Navbar from "@/components/admin/navbar";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="relative grid min-h-[calc(100vh-4rem)] place-items-center overflow-hidden px-4 py-12">
        {/* Background decoration */}
        <div className="absolute left-[-100px] top-[-100px] h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute bottom-[-100px] right-[-100px] h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-xl md:p-12">
          <div className="mx-auto mb-5 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-300">
            Admin Dashboard
          </div>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Home Admin Panel
          </h1>

          <p className="mt-3 text-slate-400">
            Welcome, {user.user_metadata.name || user.email}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/protected/admin/products/new"
              className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500 sm:w-auto"
            >
              Add a new product
            </Link>

            <Link
              href="/productdisplay"
              className="inline-flex w-full items-center justify-center rounded-md border border-white/20 bg-white/5 px-6 py-3 font-medium text-white transition hover:border-blue-400/40 hover:bg-white/10 sm:w-auto"
            >
              See all products
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}