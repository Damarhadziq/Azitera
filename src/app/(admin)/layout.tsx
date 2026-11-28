import Link from "next/link";
import {
  CalendarClock,
  ClipboardList,
  Home,
  KeyRound,
  LayoutDashboard,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#231F1C]">
      <header className="bg-[#231F1C] text-[#FAF8F5] border-b border-[#E6DDD3]">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <p className="font-bold text-lg leading-tight">Admin Azitera</p>
            <p className="text-sm text-[#F2ECE4]/80">Panel Operasional Terapis</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8C6D4F] text-white text-sm font-semibold hover:bg-[#73573D] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Web Utama</span>
          </Link>
        </div>
      </header>

      <nav className="bg-[#FFFFFF] border-b border-[#E6DDD3]">
        <div className="max-w-3xl mx-auto px-4 py-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Link
            href="/admin"
            className="h-12 px-3 rounded-full border border-[#E6DDD3] bg-[#F2ECE4] flex items-center justify-center gap-2 text-base font-semibold text-[#231F1C] hover:border-[#8C6D4F]"
          >
            <LayoutDashboard className="w-4 h-4 text-[#8C6D4F]" />
            <span>Pesanan</span>
          </Link>
          <Link
            href="/admin/schedule"
            className="h-12 px-3 rounded-full border border-[#E6DDD3] bg-[#F2ECE4] flex items-center justify-center gap-2 text-base font-semibold text-[#231F1C] hover:border-[#8C6D4F]"
          >
            <CalendarClock className="w-4 h-4 text-[#8C6D4F]" />
            <span>Jadwal</span>
          </Link>
          <Link
            href="/admin/services"
            className="h-12 px-3 rounded-full border border-[#E6DDD3] bg-[#F2ECE4] flex items-center justify-center gap-2 text-base font-semibold text-[#231F1C] hover:border-[#8C6D4F]"
          >
            <ClipboardList className="w-4 h-4 text-[#8C6D4F]" />
            <span>Layanan</span>
          </Link>
          <Link
            href="/admin/login"
            className="h-12 px-3 rounded-full border border-[#E6DDD3] bg-[#FFFFFF] flex items-center justify-center gap-2 text-base font-semibold text-[#6B625B] hover:bg-[#F2ECE4]"
          >
            <KeyRound className="w-4 h-4" />
            <span>Login</span>
          </Link>
        </div>
      </nav>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}
