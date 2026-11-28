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
import { formatRupiah } from "@/lib/formatters";
import { MOCK_SERVICES } from "@/services/booking.service";

export default function BookPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Badge variant="default">Route: /book</Badge>
        <Badge variant="pending">Placeholder Alur Booking</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pemesanan Jadwal & Skrining Bekam</CardTitle>
          <CardDescription>
            Pilih layanan terapi, tipe kunjungan (Klinik/Homecare), jadwal, dan
            isi skrining kesehatan singkat.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-[#1B4D3E]">
              Contoh Data Layanan (Mock Service):
            </p>
            {MOCK_SERVICES.map((service) => (
              <div
                key={service.id}
                className="rounded-lg border border-[#E5E7EB] bg-[#F5F6F0] p-3 flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-[#111827]">{service.name}</p>
                  <p className="text-sm text-[#6B7280]">
                    {service.durationMinutes} menit • Kategori: {service.category}
                  </p>
                </div>
                <span className="font-bold text-[#1B4D3E]">
                  {formatRupiah(service.price)}
                </span>
              </div>
            ))}
          </div>

          <Input
            label="Nama Lengkap Pasien (Contoh Komponen Input)"
            placeholder="Masukkan nama sesuai KTP"
            helperText="Tinggi input 48px (h-12) dengan teks minimal 16px"
          />

          <div className="flex flex-col gap-2 pt-2">
            <Button variant="primary" fullWidth>
              Lanjutkan Pemesanan (Placeholder)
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
