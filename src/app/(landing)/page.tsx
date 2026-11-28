import Link from "next/link";
import { CalendarPlus, SearchCheck, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

export default function LandingPage() {
  return (
    <div className="flex flex-col gap-6">
      <Card variant="secondary" className="p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="primary">Scaffolding Ready</Badge>
            <Badge variant="default">Route Group: (landing)</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1B4D3E]">
            Azitera — Layanan Terapi & Bekam Alami
          </h1>
          <p className="text-base text-[#6B7280] max-w-2xl">
            Halaman utama edukasi kesehatan, standar higienitas bekam sunnah,
            dan pintu masuk konversi pemesanan pasien (Klinik & Homecare).
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/book">
              <Button variant="primary">
                <CalendarPlus className="w-5 h-5" />
                Mulai Booking Terapi
              </Button>
            </Link>
            <Link href="/book/status">
              <Button variant="outline">
                <SearchCheck className="w-5 h-5" />
                Cek Tiket Booking
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="secondary">
                <ShieldCheck className="w-5 h-5" />
                Portal Admin Terapis
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>1. Web Landing</CardTitle>
            <CardDescription>Rute: /</CardDescription>
          </CardHeader>
          <CardContent>
            Area edukasi manfaat bekam, profil terapis, daftar layanan, dan
            testimoni pasien.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Mobile Booking App</CardTitle>
            <CardDescription>Rute: /book & /book/status</CardDescription>
          </CardHeader>
          <CardContent>
            Alur pemesanan mobile-first (`max-w-md`), skrining kesehatan
            sebelum bekam, dan cek status pesanan.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3. Web Admin Terapis</CardTitle>
            <CardDescription>Rute: /admin/*</CardDescription>
          </CardHeader>
          <CardContent>
            Dashboard operasional ramah orang tua untuk memantau jadwal hari
            ini, blokir jam istirahat, dan kelola layanan.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
