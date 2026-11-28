import { Quote } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const TESTIMONIALS = [
  {
    id: "testi-1",
    quote:
      "Alhamdulillah setelah ambil paket kombinasi terapi otot dan bekam dengan Pak Aziz, punggung dan pundak yang tadinya kaku berbulan-bulan langsung terasa enteng. Tempatnya bersih dan jarumnya dibuka baru di depan kita.",
    patientName: "Bapak H. Hendra Wijaya (54 th)",
    serviceLabel: "Paket Kombinasi Bekam & Terapi",
  },
  {
    id: "testi-2",
    quote:
      "Sering migrain dan tengkuk terasa berat karena kerja depan layar. Sudah rutin bekam sunnah sebulan sekali di Azitera, tidur jadi jauh lebih nyenyak dan kepala tidak mudah pusing lagi.",
    patientName: "Ibu Rahmawati (42 th)",
    serviceLabel: "Bekam Sunnah Reguler",
  },
  {
    id: "testi-3",
    quote:
      "Panggil layanan homecare untuk orang tua saya yang berusia 68 tahun. Pak Aziz sangat sabar memeriksa tensi dulu dan memijat dengan tekanan yang pas untuk lansia. Sangat terbantu.",
    patientName: "Bapak Arif Budiman (38 th)",
    serviceLabel: "Terapi Relaksasi & Saraf (Homecare)",
  },
];

export function TestimonialSection() {
  return (
    <section className="bg-[#FAF8F5] py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#8C6D4F] mb-2">
            Pengalaman Pasien
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#231F1C] font-medium leading-snug">
            Cerita Pasien{" "}
            <span className="italic text-[#8C6D4F]">yang Telah Pulih</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <Card
              key={item.id}
              variant="surface"
              className="flex flex-col justify-between gap-6 p-6"
            >
              <div className="flex flex-col gap-4">
                <div className="h-10 w-10 rounded-full bg-[#F2ECE4] border border-[#E6DDD3] flex items-center justify-center">
                  <Quote className="w-4 h-4 text-[#8C6D4F]" />
                </div>
                <p className="text-base text-[#231F1C] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6DDD3] flex flex-col gap-2">
                <p className="text-base font-bold text-[#231F1C]">
                  {item.patientName}
                </p>
                <div>
                  <Badge variant="neutral">{item.serviceLabel}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
