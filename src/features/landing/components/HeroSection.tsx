import Link from "next/link";
import { CheckCircle2, Home, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="bg-[#FAF8F5] py-10 md:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Kolom Kiri: Copywriting & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <Badge
              variant="neutral"
              className="px-4 py-1.5 text-sm font-medium gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#8C6D4F]" />
              <span>Layanan Terapi & Bekam Alami</span>
            </Badge>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-tight text-[#231F1C] font-medium">
              Ruang Pulih,{" "}
              <span className="italic text-[#8C6D4F] block sm:inline">
                Badan Kembali Ringan.
              </span>
            </h1>

            <p className="text-base md:text-lg text-[#6B625B] leading-relaxed max-w-xl">
              Pendekatan terapi fisik terfokus dan bekam sunnah (hijamah) yang
              higienis, tenang, serta terstandar. Tersedia untuk kunjungan
              langsung di ruang praktik maupun layanan panggilan ke rumah Anda
              (homecare).
            </p>

            {/* 2 Tombol CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto pt-1">
              <Link href="/book" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" withArrow fullWidth>
                  Buat Janji Temu
                </Button>
              </Link>
              <Link href="#layanan" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" fullWidth>
                  Lihat Layanan
                </Button>
              </Link>
            </div>

            {/* Trust Indicators Ringkas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E6DDD3] w-full">
              <div className="flex items-center gap-2.5 text-base text-[#231F1C]">
                <ShieldCheck className="w-5 h-5 text-[#8C6D4F] shrink-0" />
                <span>Jarum 1x Pakai Steril</span>
              </div>
              <div className="flex items-center gap-2.5 text-base text-[#231F1C]">
                <CheckCircle2 className="w-5 h-5 text-[#8C6D4F] shrink-0" />
                <span>Skrining Tensi & Keluhan</span>
              </div>
              <div className="flex items-center gap-2.5 text-base text-[#231F1C]">
                <Home className="w-5 h-5 text-[#8C6D4F] shrink-0" />
                <span>Praktik & Homecare</span>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Visual Editorial Berbingkai Flat */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E6DDD3] bg-[#F2ECE4] p-3 sm:p-4">
              <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E6DDD3] bg-[#EFE9E0] flex flex-col justify-between p-6">
                {/* Ilustrasi Ornamen Warm Earthy Wellness (100% Flat Vector) */}
                <svg
                  viewBox="0 0 400 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <rect width="400" height="500" fill="#EAE2D6" />
                  <circle cx="310" cy="110" r="130" fill="#DFD4C4" />
                  <circle cx="95" cy="390" r="160" fill="#E3D9CA" />
                  <path
                    d="M60 280C120 220 280 220 340 280C280 340 120 340 60 280Z"
                    fill="#D5C5B0"
                  />
                  <circle
                    cx="200"
                    cy="240"
                    r="64"
                    fill="#8C6D4F"
                    fillOpacity="0.18"
                    stroke="#8C6D4F"
                    strokeWidth="2"
                  />
                  <circle
                    cx="200"
                    cy="240"
                    r="34"
                    fill="#8C6D4F"
                    fillOpacity="0.32"
                  />
                </svg>

                {/* Top Static Tag (Solid Surface, Tanpa Glassmorphism) */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#E6DDD3] px-3.5 py-1.5 text-xs font-semibold text-[#231F1C]">
                    <span className="h-2 w-2 rounded-full bg-[#2E6F40]" />
                    Buka Setiap Hari • 08.00 – 20.00 WIB
                  </span>
                </div>

                {/* Center Editorial Visual Label */}
                <div className="relative z-10 my-auto text-center px-2">
                  <p className="font-serif italic text-2xl sm:text-3xl text-[#231F1C]">
                    &ldquo;Tenang, Higienis, & Terarah&rdquo;
                  </p>
                  <p className="text-sm text-[#6B625B] mt-1">
                    Ruang Terapi & Bekam Sunnah Azitera
                  </p>
                </div>

                {/* Bottom Static Caption Card (Solid White #FFFFFF) */}
                <div className="relative z-10 rounded-2xl bg-[#FFFFFF] border border-[#E6DDD3] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#231F1C]">
                        Standar Perawatan Personal
                      </p>
                      <p className="text-sm text-[#6B625B] mt-0.5">
                        Setiap sesi diawali pemeriksaan kondisi fisik & keluhan
                        oleh Bapak Aziz.
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#F2ECE4] border border-[#E6DDD3] px-3 py-1 text-xs font-semibold text-[#8C6D4F]">
                      100% Higienis
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
