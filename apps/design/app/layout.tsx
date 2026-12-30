import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paryatech Design",
  description: "Working screens in code",
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>P</text></svg>" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        <header className="border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)]">
          <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold tracking-tight">
              Paryatech <span className="text-[color:var(--color-muted)] font-normal">Design</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm">
              <Link href="/design-system" className="hover:text-[color:var(--color-primary)]">
                Design system
              </Link>
              <Link href="/screens/booking" className="hover:text-[color:var(--color-primary)]">
                Booking screen
              </Link>
              <Link href="/playground" className="hover:text-[color:var(--color-primary)]">
                Playground
              </Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
