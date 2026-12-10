import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#15201B] text-[#F2EDE4] flex items-center justify-center p-6">
        <main className="max-w-lg text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.15em] text-[#B9925A]">404</p>
          <h1 className="text-4xl font-light">This page is not on our menu.</h1>
          <div className="flex justify-center gap-4 pt-2">
            <Link
              href="/en"
              className="px-6 py-3 bg-[#B9925A] text-[#15201B] text-xs uppercase tracking-[0.15em]"
            >
              Back to Home
            </Link>
            <Link
              href="/en/menu"
              className="px-6 py-3 border border-[#B9925A] text-[#B9925A] text-xs uppercase tracking-[0.15em]"
            >
              See Menu
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
