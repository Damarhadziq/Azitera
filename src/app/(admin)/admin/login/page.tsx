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

export default function AdminLoginPage() {
  return (
    <div className="max-w-md mx-auto flex flex-col gap-4">
      <Badge variant="neutral" className="w-fit">
        Route: /admin/login
      </Badge>
      <Card variant="surface">
        <CardHeader>
          <CardTitle>Masuk Panel Terapis Azitera</CardTitle>
          <CardDescription>
            Halaman otentikasi sederhana dan ramah aksesibilitas untuk admin /
            terapis.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Input
            label="PIN atau Kata Sandi Operasional"
            type="password"
            placeholder="Masukkan PIN Admin"
          />
          <Link href="/admin">
            <Button variant="primary" fullWidth withArrow>
              Masuk ke Dashboard
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
