import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { formatRupiah } from "@/lib/formatters";
import { MOCK_SERVICES } from "@/services/booking.service";

export default function BookPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Badge variant="neutral">Route: /book</Badge>
        <Badge variant="pending">Placeholder Alur Booking</Badge>
      </div>

      <Card variant="surface">
        <CardHeader>
          <CardTitle>Pemesanan Jadwal & Skrining Bekam</CardTitle>
          <CardDescription>
            Pilih layanan terapi, tipe kunjungan (Klinik/Homecare), jadwal, dan
            isi skrining kesehatan singkat.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-[#231F1C]">
              Daftar Layanan Tersedia:
            </p>
            {MOCK_SERVICES.map((service) => (
              <div
                key={service.id}
                className="rounded-xl border border-[#E6DDD3] bg-[#F2ECE4] p-3.5 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="font-semibold text-[#231F1C]">{service.name}</p>
                  <p className="text-sm text-[#6B625B]">
                    {service.durationMinutes} menit • Kategori: {service.category}
                  </p>
                </div>
                <span className="font-bold text-[#8C6D4F] shrink-0">
                  {formatRupiah(service.price)}
                </span>
              </div>
            ))}
          </div>

          <Input
            label="Nama Lengkap Pasien"
            placeholder="Masukkan nama sesuai KTP"
            helperText="Tinggi input 48px (h-12) dengan teks minimal 16px"
          />

          <Textarea
            label="Keluhan Utama"
            placeholder="Ceritakan keluhan yang dirasakan..."
            rows={3}
          />

          <div className="flex flex-col gap-2.5 pt-2">
            <Button variant="primary" fullWidth withArrow>
              Lanjutkan Pemesanan
            </Button>
            <Link href="/book/status">
              <Button variant="secondary" fullWidth>
                Sudah Punya Kode Booking? Cek Status
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
