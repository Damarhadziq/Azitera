import Link from "next/link";
import { Award, CheckCircle2, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const EXPERTISE_POINTS = [
  {
    title: "Terapi Otot & Sendi",
    detail:
      "Pelepasan ketegangan otot punggung, bahu kaku, pinggang, dan pemulihan kelelahan fisik.",
  },
  {
    title: "Bekam Sunnah / Hijama",
    detail:
      "Penentuan titik bekam presisi sesuai sunnah dan anatomi tubuh dengan prosedur steril.",
  },
  {
    title: "Konsultasi Keluhan Personal",
    detail:
      "Pendekatan sabar, edukatif, dan mengutamakan kenyamanan pasien dewasa maupun lansia.",
  },
];

export function TherapistSection() {
  return (
    <section
      id="terapis"
      className="bg-[#F2ECE4] border-y border-[#E6DDD3] py-14 md:py-20 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Kolom Kiri: Bingkai Foto Profil Bapak Aziz */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E6DDD3] bg-[#FFFFFF] p-4">
              <div className="aspect-[4/5] w-full rounded-xl border border-[#E6DDD3] bg-[#FAF8F5] flex flex-col justify-between p-6 relative overflow-hidden">
                {/* Ilustrasi Siluet Minimalis Warm Bronze */}
                <svg
                  viewBox="0 0 360 440"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <rect width="360" height="440" fill="#F2ECE4" />
                  <circle cx="180" cy="155" r="56" fill="#D8C8B4" />
                  <path
                    d="M76 380C76 312 122 262 180 262C238 262 284 312 284 380V440H76V380Z"
                    fill="#C8B49B"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <Badge variant="confirmed">Terapis Resmi Azitera</Badge>
                </div>

                <div className="relative z-10 rounded-xl bg-[#FFFFFF] border border-[#E6DDD3] p-4 mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-[#F2ECE4] border border-[#E6DDD3] flex items-center justify-center shrink-0">
                      <UserCheck className="w-5 h-5 text-[#8C6D4F]" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-[#231F1C] leading-tight">
                        Bapak Aziz
                      </p>
                      <p className="text-sm text-[#6B625B]">
                        Terapis Utama & Praktisi Bekam
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Narasi Profil & Keahlian */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#E6DDD3] px-3.5 py-1.5 text-xs font-semibold text-[#8C6D4F]">
              <Award className="w-4 h-4" />
              <span>Profil Praktisi</span>
            </div>

            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#231F1C] font-medium leading-snug">
                Ditangani Langsung oleh{" "}
                <span className="italic text-[#8C6D4F]">Bapak Aziz</span>
              </h2>
              <p className="text-base text-[#8C6D4F] font-semibold mt-1">
                Terapis Utama & Praktisi Bekam
              </p>
            </div>

            <p className="text-base md:text-lg text-[#6B625B] leading-relaxed">
              Dengan pengalaman bertahun-tahun mendampingi pasien dari berbagai
              kalangan usia, Bapak Aziz menghadirkan suasana terapi yang tenang,
              sabar, dan penuh kekeluargaan. Setiap tindakan selalu dimulai
              dengan mendengarkan keluhan secara saksama serta memastikan
              kondisi tubuh pasien siap menerima terapi.
            </p>

            {/* 3 Poin Keahlian */}
            <div className="grid grid-cols-1 gap-3.5 w-full">
              {EXPERTISE_POINTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E6DDD3] bg-[#FFFFFF] p-4 flex items-start gap-3.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#8C6D4F] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-bold text-[#231F1C]">
                      {item.title}
                    </h3>
                    <p className="text-base text-[#6B625B] mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 w-full sm:w-auto">
              <Link href="/book" className="w-full sm:w-auto block">
                <Button variant="primary" size="lg" withArrow fullWidth>
                  Jadwalkan Sesi dengan Bapak Aziz
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
