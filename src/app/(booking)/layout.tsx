import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2 } from "lucide-react";

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#231F1C]">
      <div className="max-w-md mx-auto min-h-screen bg-[#FFFFFF] border-x border-[#E6DDD3] flex flex-col">
        <header className="h-16 px-4 border-b border-[#E6DDD3] flex items-center justify-between bg-[#FFFFFF]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-base font-semibold text-[#231F1C] hover:text-[#8C6D4F]"
          >
            <ArrowLeft className="w-5 h-5 text-[#8C6D4F]" />
            <span>Beranda</span>
          </Link>
          <span className="text-sm font-semibold text-[#6B625B]">
            Azitera Booking
          </span>
        </header>

        <nav className="grid grid-cols-2 border-b border-[#E6DDD3] bg-[#F2ECE4] p-1.5 gap-1.5">
          <Link
            href="/book"
            className="h-12 rounded-xl bg-[#FFFFFF] border border-[#E6DDD3] flex items-center justify-center gap-2 text-base font-semibold text-[#231F1C] hover:border-[#8C6D4F]"
          >
            <Calendar className="w-4 h-4 text-[#8C6D4F]" />
            <span>Pesan Jadwal</span>
          </Link>
          <Link
            href="/book/status"
            className="h-12 rounded-xl bg-[#FFFFFF] border border-[#E6DDD3] flex items-center justify-center gap-2 text-base font-semibold text-[#231F1C] hover:border-[#8C6D4F]"
          >
            <CheckCircle2 className="w-4 h-4 text-[#8C6D4F]" />
            <span>Cek Status</span>
          </Link>
        </nav>

        <main className="flex-1 p-4 bg-[#FAF8F5]">{children}</main>
      </div>
    </div>
  );
}
