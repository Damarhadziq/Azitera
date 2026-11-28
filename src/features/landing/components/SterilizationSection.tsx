import { HeartHandshake, Home, ShieldCheck, Sparkles } from "lucide-react";

const STERILIZATION_ITEMS = [
  {
    icon: Sparkles,
    title: "Jarum Sekali Pakai",
    description:
      "100% jarum lancet baru dari kemasan tersegel dan langsung dibuang ke safety box setelah sesi selesai.",
  },
  {
    icon: ShieldCheck,
    title: "Sterilisasi Alat Medis",
    description:
      "Seluruh kop bekam dicuci, direndam cairan disinfektan medis, dan disterilkan secara menyeluruh tiap pasien.",
  },
  {
    icon: HeartHandshake,
    title: "Terapis Berpengalaman",
    description:
      "Penanganan ramah, sabar, komunikatif, dan titik terapi disesuaikan dengan keluhan serta usia pasien.",
  },
  {
    icon: Home,
    title: "Praktik & Homecare",
    description:
      "Fleksibel datang langsung ke ruang praktik yang tenang atau panggil terapis ke rumah Anda.",
  },
];

export function SterilizationSection() {
  return (
    <section
      id="sterilisasi"
      className="bg-[#FFFFFF] border-y border-[#E6DDD3] py-12 md:py-16 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#8C6D4F] mb-2">
            Standar Keamanan & Kenyamanan
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#231F1C] font-medium leading-snug">
            Komitmen Higienitas{" "}
            <span className="italic text-[#8C6D4F]">Tanpa Kompromi</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STERILIZATION_ITEMS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E6DDD3] bg-[#FAF8F5] p-6 flex flex-col gap-4"
              >
                <div className="h-12 w-12 rounded-full bg-[#F2ECE4] border border-[#E6DDD3] flex items-center justify-center shrink-0">
                  <IconComponent className="w-6 h-6 text-[#8C6D4F]" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-bold text-[#231F1C]">
                    {item.title}
                  </h3>
                  <p className="text-base text-[#6B625B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
