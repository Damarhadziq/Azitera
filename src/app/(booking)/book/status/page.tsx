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
import { Skeleton } from "@/components/skeletons/Skeleton";

export default function BookingStatusPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Badge variant="neutral">Route: /book/status</Badge>
        <Badge variant="confirmed">Cek Tiket</Badge>
      </div>

      <Card variant="surface">
        <CardHeader>
          <CardTitle>Cek Status & Tiket Booking</CardTitle>
          <CardDescription>
            Masukkan kode booking (contoh: AZT-261128-01) atau nomor WhatsApp
            yang terdaftar.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Input
            label="Kode Booking / Nomor WhatsApp"
            placeholder="Contoh: AZT-261128-01"
          />
          <Button variant="primary" fullWidth withArrow>
            Cari Pesanan
          </Button>
        </CardContent>
      </Card>

      <Card variant="surface">
        <CardHeader>
          <CardTitle>Preview Komponen Skeleton Loading</CardTitle>
          <CardDescription>
            Warna #EFE9E0 (Warm Sand) dengan animate-pulse saat memuat tiket.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2.5">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </CardContent>
      </Card>

      <Link href="/book">
        <Button variant="outline" fullWidth>
          Kembali ke Form Booking
        </Button>
      </Link>
    </div>
  );
}
