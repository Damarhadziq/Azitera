import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#231F1C]">
      <header className="border-b border-[#E6DDD3] bg-[#FAF8F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-[#231F1C] font-serif text-2xl font-medium tracking-tight"
          >
            <Sparkles className="w-5 h-5 text-[#8C6D4F]" />
            <span>Azitera</span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3 text-base font-medium">
            <Link
              href="/design-system"
              className="px-3 py-2 rounded-full text-[#6B625B] hover:bg-[#F2ECE4] hover:text-[#231F1C] transition-colors"
            >
              Design System
            </Link>
            <Link
              href="/book/status"
              className="px-3 py-2 rounded-full text-[#231F1C] hover:bg-[#F2ECE4] transition-colors"
            >
              Cek Status
            </Link>
            <Link
              href="/admin"
              className="px-3 py-2 rounded-full text-[#6B625B] hover:bg-[#F2ECE4] transition-colors"
            >
              Admin
            </Link>
            <Link
              href="/book"
              className="px-5 py-2.5 rounded-full bg-[#8C6D4F] text-white hover:bg-[#73573D] transition-colors"
            >
              Booking Jadwal
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>

      <footer className="border-t border-[#E6DDD3] bg-[#F2ECE4] py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-base text-[#6B625B]">
          <span>© {new Date().getFullYear()} Azitera — Layanan Terapi & Bekam Alami</span>
          <span>Warm Earthy Wellness Design System</span>
        </div>
      </footer>
    </div>
  );
}
