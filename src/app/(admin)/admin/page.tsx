import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { formatJamIndonesia, formatRupiah } from "@/lib/formatters";
import { MOCK_BOOKINGS } from "@/services/booking.service";
import type { BookingStatus } from "@/types";

const statusBadgeMap: Record<
  BookingStatus,
  "pending" | "confirmed" | "cancelled" | "neutral"
> = {
  pending: "pending",
  confirmed: "confirmed",
  completed: "confirmed",
  cancelled: "cancelled",
};

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#231F1C]">
          Jadwal Hari Ini & Pesanan Masuk
        </h1>
        <Badge variant="neutral">Route: /admin</Badge>
      </div>

      {MOCK_BOOKINGS.map((booking) => (
        <Card key={booking.id} variant="surface">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>
                {formatJamIndonesia(booking.timeSlot)} — {booking.patientName}
              </CardTitle>
              <Badge variant={statusBadgeMap[booking.status]}>
                {booking.status.toUpperCase()}
              </Badge>
            </div>
            <CardDescription>
              Kode: {booking.bookingCode} • Kunjungan:{" "}
              {booking.visitType.toUpperCase()} •{" "}
              {formatRupiah(booking.totalPrice)}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-base text-[#231F1C]">
              <strong>Keluhan:</strong> {booking.complaint}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary">Konfirmasi Jadwal</Button>
              <Button variant="secondary">Hubungi via WhatsApp</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
