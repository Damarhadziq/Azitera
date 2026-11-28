import Link from "next/link";
import { CalendarClock, ClipboardList, KeyRound, LayoutDashboard, Home } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F0]">
      <header className="bg-[#1B4D3E] text-white border-b border-[#1B4D3E]">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <p className="font-bold text-lg leading-tight">Admin Azitera</p>
            <p className="text-sm text-[#F5F6F0]/80">Panel Operasional Terapis</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 text-white text-base font-medium hover:bg-white/20"
          >
            <Home className="w-4 h-4" />
            <span>Web Utama</span>
          </Link>
        </div>
      </header>

      <nav className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-3xl mx-auto px-4 py-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Link
            href="/admin"
            className="h-12 px-3 rounded-lg border border-[#E5E7EB] bg-[#F5F6F0] flex items-center justify-center gap-2 text-base font-semibold text-[#1B4D3E]"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Pesanan</span>
          </Link>
          <Link
            href="/admin/schedule"
            className="h-12 px-3 rounded-lg border border-[#E5E7EB] bg-[#F5F6F0] flex items-center justify-center gap-2 text-base font-semibold text-[#1B4D3E]"
          >
            <CalendarClock className="w-4 h-4" />
            <span>Jadwal</span>
          </Link>
          <Link
            href="/admin/services"
            className="h-12 px-3 rounded-lg border border-[#E5E7EB] bg-[#F5F6F0] flex items-center justify-center gap-2 text-base font-semibold text-[#1B4D3E]"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Layanan</span>
          </Link>
          <Link
            href="/admin/login"
            className="h-12 px-3 rounded-lg border border-[#E5E7EB] bg-white flex items-center justify-center gap-2 text-base font-semibold text-[#6B7280]"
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
