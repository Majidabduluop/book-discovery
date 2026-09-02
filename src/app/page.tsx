import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 py-12 text-white">
      {/* Background effects */}
      <div className="absolute left-[-100px] top-[-100px] h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute bottom-[-100px] right-[-100px] h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />

      <section className="relative z-10 w-full max-w-5xl">
        <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl md:grid-cols-2">
          {/* Introduction */}
          <div className="flex flex-col justify-center p-8 md:p-12">
            <span className="mb-5 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-300">
              Book Discovery Admin Portal
            </span>

            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Manage your books in one place.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
              Access the administration dashboard to manage books, products,
              inventory, users, and other platform information.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                
                size="lg"
                className="bg-blue-600 hover:bg-blue-500"
              >
                <Link href="/login">Sign in</Link>
              </Button>

              <Button
                
                size="lg"
                variant="outline"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/protected/admin">Open dashboard</Link>
              </Button>
            </div>

            <p className="mt-5 text-xs text-slate-500">
              Authorized administrators only
            </p>
          </div>

          {/* Feature panel */}
          <div className="border-t border-white/10 bg-black/20 p-8 md:border-l md:border-t-0 md:p-12">
            <p className="text-sm font-medium uppercase tracking-wider text-blue-300">
              Admin capabilities
            </p>

            <div className="mt-6 space-y-4">
              {[
                {
                  title: "Product management",
                  description: "Create, update, organize, and remove books.",
                },
                {
                  title: "Inventory control",
                  description: "Monitor availability and stock information.",
                },
                {
                  title: "User management",
                  description: "Review and manage registered users.",
                },
                {
                  title: "Secure access",
                  description: "Protected routes keep administrative data private.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/10"
                >
                  <div className="flex gap-3">
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-sm text-blue-300">
                      ✓
                    </div>

                    <div>
                      <h2 className="font-semibold">{feature.title}</h2>
                      <p className="mt-1 text-sm text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}