import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { formatRupiah } from "@/lib/formatters";
import { MOCK_SERVICES } from "@/services/booking.service";

export default function AdminServicesPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1B4D3E]">
          Daftar Layanan & Harga
        </h1>
        <Badge variant="default">Route: /admin/services</Badge>
      </div>

      <div className="flex flex-col gap-3">
        {MOCK_SERVICES.map((service) => (
          <Card key={service.id}>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{service.name}</CardTitle>
                <Badge variant="primary">{formatRupiah(service.price)}</Badge>
              </div>
              <CardDescription>
                Kategori: {service.category.toUpperCase()} • Durasi:{" "}
                {service.durationMinutes} menit
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="text-base text-[#6B7280]">{service.description}</p>
              <div className="flex gap-2">
                <Button variant="secondary">Ubah Harga / Deskripsi</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
