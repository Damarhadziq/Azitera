import Link from "next/link";
import { CalendarPlus, Palette, SearchCheck, ShieldCheck } from "lucide-react";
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
      <Card variant="sand" className="p-6 sm:p-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="confirmed">Warm Earthy Wellness</Badge>
            <Badge variant="neutral">Route Group: (landing)</Badge>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#231F1C] leading-tight">
            Pulihkan Keseimbangan{" "}
            <span className="italic text-[#8C6D4F]">Alami</span> Tubuh Anda.
          </h1>
          <p className="text-base text-[#6B625B] max-w-2xl">
            Halaman utama edukasi kesehatan, standar higienitas bekam sunnah,
            dan pintu masuk konversi pemesanan pasien (Klinik & Homecare) dengan
            pendekatan desain hangat, flat, dan ramah lansia.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/book">
              <Button variant="primary" withArrow>
                Mulai Booking Terapi
              </Button>
            </Link>
            <Link href="/design-system">
              <Button variant="secondary" icon={<Palette className="w-5 h-5 text-[#8C6D4F]" />}>
                Lihat Design System
              </Button>
            </Link>
            <Link href="/book/status">
              <Button variant="outline" icon={<SearchCheck className="w-5 h-5" />}>
                Cek Tiket Booking
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="ghost" icon={<ShieldCheck className="w-5 h-5" />}>
                Portal Admin
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="surface">
          <CardHeader>
            <CardTitle className="font-serif text-xl font-medium">
              1. Web Landing
            </CardTitle>
            <CardDescription>Rute: /</CardDescription>
          </CardHeader>
          <CardContent>
            Area edukasi manfaat bekam, profil terapis, daftar layanan, dan
            testimoni pasien dengan sentuhan tipografi editorial Playfair Display.
          </CardContent>
        </Card>

        <Card variant="surface">
          <CardHeader>
            <CardTitle className="font-serif text-xl font-medium">
              2. Mobile Booking App
            </CardTitle>
            <CardDescription>Rute: /book & /book/status</CardDescription>
          </CardHeader>
          <CardContent>
            Alur pemesanan mobile-first (`max-w-md`), skrining kesehatan
            sebelum bekam, dan cek status pesanan menggunakan Plus Jakarta Sans.
          </CardContent>
        </Card>

        <Card variant="surface">
          <CardHeader>
            <CardTitle className="font-serif text-xl font-medium">
              3. Web Admin Terapis
            </CardTitle>
            <CardDescription>Rute: /admin/*</CardDescription>
          </CardHeader>
          <CardContent>
            Dashboard operasional ramah orang tua untuk memantau jadwal hari
            ini, blokir jam istirahat, dan kelola layanan dengan kontras jelas.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
