import Link from "next/link";
import { Clock, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { generateGeneralInquiryWaUrl } from "@/lib/whatsapp";

export function LocationCtaSection() {
  const waUrl = generateGeneralInquiryWaUrl();

  return (
    <section id="lokasi" className="bg-[#FAF8F5] pb-16 md:pb-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-[#E6DDD3] bg-[#FFFFFF] p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Informasi Lokasi & Jam Operasional */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#8C6D4F] mb-2">
                  Kunjungan & Reservasi
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#231F1C] font-medium leading-snug">
                  Siap Merasakan Tubuh yang{" "}
                  <span className="italic text-[#8C6D4F]">
                    Lebih Segar & Ringan?
                  </span>
                </h2>
                <p className="text-base text-[#6B625B] mt-3 max-w-xl">
                  Silakan pilih jadwal kedatangan di tempat praktik kami atau
                  pesan layanan kunjungan ke rumah (homecare) agar Anda tidak
                  perlu bermacet-macetan di jalan.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#E6DDD3] bg-[#FAF8F5] p-4 flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-full bg-[#F2ECE4] border border-[#E6DDD3] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#8C6D4F]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#231F1C]">
                      Alamat Praktik Azitera
                    </h3>
                    <p className="text-base text-[#6B625B] mt-0.5">
                      Jl. Melati Raya No. 24, Kel. Sukmajaya, Depok, Jawa Barat
                      (Tersedia Parkir Mobil & Motor)
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E6DDD3] bg-[#FAF8F5] p-4 flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-full bg-[#F2ECE4] border border-[#E6DDD3] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#8C6D4F]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#231F1C]">
                      Jam Operasional
                    </h3>
                    <p className="text-base text-[#6B625B] mt-0.5">
                      Senin – Minggu
                      <br />
                      08.00 – 20.00 WIB (Dengan Janji Temu)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel Aksi / CTA */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E6DDD3] bg-[#F2ECE4] p-6 sm:p-8 flex flex-col gap-4">
                <div className="flex items-center gap-2.5 text-[#231F1C]">
                  <PhoneCall className="w-5 h-5 text-[#8C6D4F]" />
                  <span className="text-lg font-bold">
                    Pesan Jadwal Tanpa Antre
                  </span>
                </div>
                <p className="text-base text-[#6B625B]">
                  Pilih jam terapi yang masih kosong secara langsung atau
                  konsultasikan keluhan Anda terlebih dahulu melalui WhatsApp.
                </p>

                <div className="flex flex-col gap-3 pt-2">
                  <Link href="/book" className="w-full">
                    <Button variant="primary" size="lg" fullWidth withArrow>
                      Buat Janji Sekarang
                    </Button>
                  </Link>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      fullWidth
                      className="bg-[#FFFFFF]"
                      icon={<MessageCircle className="w-5 h-5 text-[#8C6D4F]" />}
                    >
                      Tanya via WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
