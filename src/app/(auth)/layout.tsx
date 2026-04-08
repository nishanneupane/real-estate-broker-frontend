import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Evergreen | Sign in",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(1000px_circle_at_20%_10%,rgba(16,185,129,0.12),transparent_55%),radial-gradient(900px_circle_at_80%_20%,rgba(59,130,246,0.14),transparent_55%),linear-gradient(to_bottom,rgba(255,255,255,1),rgba(250,250,250,1))]">
      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 md:grid-cols-2 md:px-6">
        <div className="hidden md:block">
          <div className="space-y-4">
            <p className="text-sm font-medium text-emerald-700/90">
              Evergreen Real Estate
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950">
              Find your perfect match.
            </h1>
            <p className="max-w-md text-pretty text-base leading-7 text-zinc-600">
              A calm, modern dashboard to save favourites and keep track of the
              homes you love.
            </p>
          </div>
          <div className="mt-10 rounded-3xl border border-zinc-200/70 bg-white/60 p-5 shadow-[0_30px_90px_-45px_rgba(0,0,0,0.25)] backdrop-blur">
            <div className="grid grid-cols-3 gap-4">
              {["Handpicked", "Secure", "Fast"].map((label) => (
                <div
                  key={label}
                  className="rounded-2xl border border-zinc-200/60 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-safe:duration-200"
                >
                  <div className="text-xs font-medium text-zinc-500">
                    {label}
                  </div>
                  <div className="mt-2 h-2 w-2 rounded-full bg-emerald-500" />
                  <div className="mt-3 text-sm font-medium text-zinc-900">
                    Built for buyers
                  </div>
                  <div className="mt-1 text-xs leading-5 text-zinc-600">
                    Smooth favourites flow.
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-center">{children}</div>
      </div>
    </div>
  );
}
