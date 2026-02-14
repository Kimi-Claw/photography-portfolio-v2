import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atmospheric Portfolio",
  description: "Artistic, fashion-forward photography portfolio"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-amber-300 px-3 py-2 text-zinc-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
