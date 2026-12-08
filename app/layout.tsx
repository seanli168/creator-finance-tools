import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
    metadataBase: new URL(
    "https://creatorfinancehub.com"
  ),
  title: {
    default: 'Creator Finance Tools',
    template: '%s',
  },

  description:
    'Free creator economy calculators and monetization tools.',
  icons: {
    icon: { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
  },
  other: {
    'commission-factory-verification': 'fcc5957e6f5b48cb9d88739fc0a3c907',
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex min-h-16 items-center justify-between gap-4 py-3">
              <Link
                href="/"
                className="shrink-0 whitespace-nowrap rounded-sm text-lg font-bold tracking-tight text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 sm:text-2xl"
              >
                Creator Finance Tools
              </Link>

              <nav aria-label="Primary navigation" className="hidden items-center gap-5 text-sm font-medium lg:flex">
                <Link href="/" className="inline-flex min-h-11 items-center rounded-sm text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Home</Link>
                <Link href="/tools" className="inline-flex min-h-11 items-center rounded-sm text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Tools</Link>
                <Link href="/blog" className="inline-flex min-h-11 items-center rounded-sm text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Blog</Link>
                <Link href="/about" className="inline-flex min-h-11 items-center rounded-sm text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">About</Link>
                <Link href="/contact" className="inline-flex min-h-11 items-center rounded-sm text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Contact</Link>
                <Link href="/privacy-policy" className="inline-flex min-h-11 items-center rounded-sm text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Privacy</Link>
              </nav>
            </div>

            <nav aria-label="Primary navigation" className="grid grid-cols-3 gap-2 pb-3 lg:hidden">
              <Link href="/tools" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-slate-100 px-2 text-[13px] font-semibold text-slate-800 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Tools</Link>
              <Link href="/youtube-monetization" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-slate-100 px-2 text-[13px] font-semibold text-slate-800 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">YouTube guide</Link>
              <Link href="/blog" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-slate-100 px-2 text-[13px] font-semibold text-slate-800 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Blog</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="border-t mt-24">
          <div className="max-w-6xl mx-auto px-6 py-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-gray-600 text-sm">
                © 2026 Creator Finance Tools. All rights reserved.
              </p>

              <div className="flex items-center gap-6 text-sm">
                <Link
                  href="/blog"
                  className="hover:text-gray-600"
                >
                  Blog
                </Link>

                <Link
                  href="/about"
                  className="hover:text-gray-600"
                >
                  About
                </Link>

                <Link
                  href="/contact"
                  className="hover:text-gray-600"
                >
                  Contact
                </Link>

                <Link
                  href="/privacy-policy"
                  className="hover:text-gray-600"
                >
                  Privacy
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

