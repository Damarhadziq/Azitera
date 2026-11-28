import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#F2ECE4] border-t border-[#E6DDD3] text-[#231F1C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E6DDD3]">
          {/* Brand & Tagline */}
          <div className="md:col-span-6 flex flex-col items-start gap-3">
            <Link href="/" aria-label="Beranda Azitera">
              <BrandLogo />
            </Link>
            <p className="text-base text-[#6B625B] max-w-md leading-relaxed">
              Layanan terapi kesehatan alami, relaksasi otot, dan bekam sunnah
              (hijamah) higienis oleh Bapak Aziz. Melayani kunjungan di ruang
              praktik maupun panggilan ke rumah (homecare).
            </p>
          </div>

          {/* Navigasi Halaman */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#8C6D4F]">
              Navigasi
            </h3>
            <ul className="flex flex-col gap-2 text-base text-[#231F1C]">
              <li>
                <Link
                  href="/#layanan"
                  className="hover:text-[#8C6D4F] transition-colors"
                >
                  Pilihan Layanan
                </Link>
              </li>
              <li>
                <Link
                  href="/#sterilisasi"
                  className="hover:text-[#8C6D4F] transition-colors"
                >
                  Standar Sterilisasi
                </Link>
              </li>
              <li>
                <Link
                  href="/#terapis"
                  className="hover:text-[#8C6D4F] transition-colors"
                >
                  Profil Terapis
                </Link>
              </li>
              <li>
                <Link
                  href="/#lokasi"
                  className="hover:text-[#8C6D4F] transition-colors"
                >
                  Lokasi & Jam Praktik
                </Link>
              </li>
            </ul>
          </div>

          {/* Tautan Cepat Aplikasi */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#8C6D4F]">
              Akses Cepat
            </h3>
            <ul className="flex flex-col gap-2 text-base text-[#231F1C]">
              <li>
                <Link
                  href="/book"
                  className="font-semibold text-[#8C6D4F] hover:underline"
                >
                  Buat Janji Terapi
                </Link>
              </li>
              <li>
                <Link
                  href="/book/status"
                  className="hover:text-[#8C6D4F] transition-colors"
                >
                  Cek Status Booking
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-[#8C6D4F] transition-colors"
                >
                  Panel Admin Terapis
                </Link>
              </li>
              <li>
                <Link
                  href="/design-system"
                  className="text-sm text-[#6B625B] hover:text-[#231F1C] transition-colors"
                >
                  Design System
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-[#6B625B]">
          <p>
            © {new Date().getFullYear()} Azitera — Layanan Terapi & Bekam Alami.
            Seluruh hak cipta dilindungi.
          </p>
          <p>Higienis • Terstandar • Ramah Lansia</p>
        </div>
      </div>
    </footer>
  );
}
