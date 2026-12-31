import type { Metadata } from "next";
import Link from "next/link";
import BareMode from "./BareMode";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paryatech Design",
  description: "Working screens in code",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>P</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        <BareMode />
        <header className="sticky top-0 z-40 border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)]/90 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold tracking-tight hover:opacity-80 transition-opacity shrink-0"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[color:var(--color-primary)] text-xs font-bold text-white">
                P
              </span>
              <span className="hidden sm:inline">
                Paryatech{" "}
                <span className="text-[color:var(--color-muted)] font-normal">
                  Design
                </span>
              </span>
            </Link>

            <nav className="flex-1 min-w-0 overflow-x-auto">
              <div className="flex items-center gap-1 text-sm whitespace-nowrap">
                <Link
                  href="/"
                  className="rounded-md px-2.5 py-1.5 text-[color:var(--color-muted)] hover:bg-[color:var(--color-bg)] hover:text-[color:var(--color-text)] transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/design-system"
                  className="rounded-md px-2.5 py-1.5 text-[color:var(--color-muted)] hover:bg-[color:var(--color-bg)] hover:text-[color:var(--color-text)] transition-colors"
                >
                  Design system
                </Link>
                <Link
                  href="/screens/booking"
                  className="rounded-md px-2.5 py-1.5 text-[color:var(--color-muted)] hover:bg-[color:var(--color-bg)] hover:text-[color:var(--color-text)] transition-colors"
                >
                  Booking screen
                </Link>
                <Link
                  href="/screens/booking/round-1/compare"
                  className="rounded-md px-2.5 py-1.5 text-[color:var(--color-muted)] hover:bg-[color:var(--color-bg)] hover:text-[color:var(--color-text)] transition-colors"
                >
                  Compare
                </Link>
                <Link
                  href="/playground"
                  className="rounded-md px-2.5 py-1.5 text-[color:var(--color-muted)] hover:bg-[color:var(--color-bg)] hover:text-[color:var(--color-text)] transition-colors"
                >
                  Playground
                </Link>
                <a
                  href="https://vimaksh-design-workflow-kq54.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 rounded-md border border-[color:var(--color-primary)]/30 px-2.5 py-1.5 font-medium text-[color:var(--color-primary)] hover:bg-[color:var(--color-primary)]/10 transition-colors"
                >
                  Central panel ↗
                </a>
              </div>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
