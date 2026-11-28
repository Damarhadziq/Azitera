import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2 } from "lucide-react";

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F6F0]">
      <div className="max-w-md mx-auto min-h-screen bg-white border-x border-[#E5E7EB] flex flex-col">
        <header className="h-16 px-4 border-b border-[#E5E7EB] flex items-center justify-between bg-white">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-base font-semibold text-[#1B4D3E] hover:underline"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Beranda</span>
          </Link>
          <span className="text-sm font-semibold text-[#6B7280]">
            Azitera Booking
          </span>
        </header>

        <nav className="grid grid-cols-2 border-b border-[#E5E7EB] bg-[#F5F6F0] p-1.5 gap-1.5">
          <Link
            href="/book"
            className="h-12 rounded-lg bg-white border border-[#E5E7EB] flex items-center justify-center gap-2 text-base font-semibold text-[#1B4D3E]"
          >
            <Calendar className="w-4 h-4" />
            <span>Pesan Jadwal</span>
          </Link>
          <Link
            href="/book/status"
            className="h-12 rounded-lg bg-white border border-[#E5E7EB] flex items-center justify-center gap-2 text-base font-semibold text-[#1B4D3E]"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Cek Status</span>
          </Link>
        </nav>

        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  );
}
