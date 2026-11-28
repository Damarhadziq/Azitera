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
        <h1 className="text-2xl font-bold text-[#1B4D3E]">
          Kelola Slot Jam & Hari Libur
        </h1>
        <Badge variant="default">Route: /admin/schedule</Badge>
      </div>

      <Card>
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
              className="rounded-lg border border-[#E5E7EB] bg-[#F5F6F0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-bold text-[#1B4D3E]">
                  Tanggal: {slot.date} • Jam: {slot.timeSlot ?? "Seharian"}
                </p>
                <p className="text-base text-[#6B7280]">Alasan: {slot.reason}</p>
              </div>
              <Button variant="outline">Buka Kembali Slot</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
