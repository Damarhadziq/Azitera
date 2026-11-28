import Link from "next/link";
import { Leaf } from "lucide-react";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <header className="border-b border-[#E5E7EB] bg-[#FFFFFF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-[#1B4D3E] font-bold text-xl"
          >
            <Leaf className="w-6 h-6" />
            <span>Azitera</span>
          </Link>

          <nav className="flex items-center gap-3 text-base font-medium">
            <Link
              href="/book"
              className="px-4 py-2 rounded-lg bg-[#1B4D3E] text-white hover:bg-[#153d31]"
            >
              Booking Jadwal
            </Link>
            <Link
              href="/book/status"
              className="px-3 py-2 rounded-lg text-[#1B4D3E] hover:bg-[#F5F6F0]"
            >
              Cek Status
            </Link>
            <Link
              href="/admin"
              className="px-3 py-2 rounded-lg text-[#6B7280] hover:bg-[#F5F6F0]"
            >
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>

      <footer className="border-t border-[#E5E7EB] bg-[#F5F6F0] py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-base text-[#6B7280]">
          <span>© {new Date().getFullYear()} Azitera — Layanan Terapi & Bekam Alami</span>
          <span>Route Group: (landing)</span>
        </div>
      </footer>
    </div>
  );
}
