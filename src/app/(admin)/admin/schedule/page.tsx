import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { MOCK_BLOCKED_SLOTS } from "@/services/booking.service";

export default function AdminSchedulePage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#231F1C]">
          Kelola Slot Jam & Hari Libur
        </h1>
        <Badge variant="neutral">Route: /admin/schedule</Badge>
      </div>

      <Card variant="surface">
        <CardHeader>
          <CardTitle>Pengaturan Buka / Tutup Slot</CardTitle>
          <CardDescription>
            Placeholder untuk menutup jam tertentu atau meliburkan praktik
            seharian dengan satu sentuhan tombol besar.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {MOCK_BLOCKED_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="rounded-xl border border-[#E6DDD3] bg-[#F2ECE4] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-bold text-[#231F1C]">
                  Tanggal: {slot.date} • Jam: {slot.timeSlot ?? "Seharian"}
                </p>
                <p className="text-base text-[#6B625B]">Alasan: {slot.reason}</p>
              </div>
              <Button variant="outline">Buka Kembali Slot</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
