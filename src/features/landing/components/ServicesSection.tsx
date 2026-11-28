import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatRupiah } from "@/lib/formatters";
import { getServices } from "@/services/booking.service";
import type { ServiceCategory } from "@/types";

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  terapi: "Terapi",
  bekam: "Bekam",
  kombinasi: "Kombinasi",
};

export async function ServicesSection() {
  const services = await getServices();

  return (
    <section id="layanan" className="bg-[#FAF8F5] py-14 md:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#8C6D4F] mb-2">
              Daftar Layanan & Tarif
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#231F1C] font-medium leading-snug">
              Pilihan Layanan{" "}
              <span className="italic text-[#8C6D4F]">
                untuk Pemulihan Anda
              </span>
            </h2>
          </div>
          <p className="text-base text-[#6B625B] max-w-md">
            Setiap sesi sudah mencakup pemeriksaan tensi darah awal, konsultasi
            titik keluhan, serta peralatan bekam steril sekali pakai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.id}
              variant="surface"
              className="flex flex-col justify-between gap-6 p-6"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral">
                    {CATEGORY_LABELS[service.category]}
                  </Badge>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B625B]">
                    <Clock className="w-4 h-4 text-[#8C6D4F]" />
                    <span>{service.durationMinutes} menit</span>
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-[#231F1C] mt-1">
                  {service.name}
                </h3>

                <p className="text-base text-[#6B625B] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-col gap-4 pt-4 border-t border-[#E6DDD3]">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#6B625B]">Biaya Sesi</span>
                  <span className="text-2xl font-bold text-[#231F1C]">
                    {formatRupiah(service.price)}
                  </span>
                </div>

                <Link href={`/book?service=${service.id}`} className="w-full">
                  <Button variant="outline" fullWidth withArrow>
                    Pilih Layanan
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
