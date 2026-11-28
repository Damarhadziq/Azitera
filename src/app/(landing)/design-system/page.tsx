import Link from "next/link";
import { Check, HeartHandshake, Sparkles } from "lucide-react";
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
import { Skeleton } from "@/components/skeletons/Skeleton";

const COLOR_TOKENS = [
  {
    name: "Canvas (Warm Cream)",
    variable: "--bg-canvas",
    hex: "#FAF8F5",
    usage: "Latar utama halaman",
  },
  {
    name: "Surface (Pure White)",
    variable: "--bg-surface",
    hex: "#FFFFFF",
    usage: "Latar kartu utama & form",
  },
  {
    name: "Secondary (Warm Sand)",
    variable: "--bg-secondary",
    hex: "#F2ECE4",
    usage: "Section selang-seling, kartu profil, badge netral",
  },
  {
    name: "Primary (Warm Bronze)",
    variable: "--primary",
    hex: "#8C6D4F",
    usage: "Tombol utama, status aktif, toggle aktif",
    darkText: false,
  },
  {
    name: "Primary Hover (Deep Bronze)",
    variable: "--primary-hover",
    hex: "#73573D",
    usage: "State hover tombol utama",
    darkText: false,
  },
  {
    name: "Text Primary (Deep Espresso)",
    variable: "--text-primary",
    hex: "#231F1C",
    usage: "Judul & teks utama",
    darkText: false,
  },
  {
    name: "Text Secondary (Warm Grey)",
    variable: "--text-secondary",
    hex: "#6B625B",
    usage: "Deskripsi, label, metadata",
    darkText: false,
  },
  {
    name: "Border Subtle (Warm Border)",
    variable: "--border-subtle",
    hex: "#E6DDD3",
    usage: "Garis batas 1px kartu, input, divider",
  },
];

const SEMANTIC_COLORS = [
  {
    label: "Success / Confirmed",
    bg: "#EAF4EC",
    text: "#2E6F40",
    border: "#C5E1CD",
  },
  {
    label: "Warning / Pending",
    bg: "#FDF3E7",
    text: "#9A581B",
    border: "#F3D7B6",
  },
  {
    label: "Danger / Cancelled",
    bg: "#FBEAEA",
    text: "#A83232",
    border: "#F2C6C6",
  },
];

export default function DesignSystemPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-10 pb-16">
      {/* Header Banner */}
      <Card variant="sand" className="p-6 sm:p-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Badge variant="confirmed">Design System v2.0</Badge>
            <Badge variant="neutral">Warm Earthy Wellness</Badge>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#231F1C]">
            Azitera Design System —{" "}
            <span className="italic text-[#8C6D4F]">Warm Earthy Wellness</span>
          </h1>
          <p className="text-base text-[#6B625B] max-w-2xl">
            Sistem desain minimalis, hangat, dan bebas glassmorphism/drop-shadow
            berat. Dirancang khusus dengan ukuran teks minimal 16px dan tinggi
            kontrol interaktif minimal 48px untuk kenyamanan pasien dewasa,
            lansia, serta admin terapis.
          </p>
        </div>
      </Card>

      {/* 1. Color Palette */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#231F1C]">
            1. Color Tokens & Surface Hierarchy
          </h2>
          <p className="text-base text-[#6B625B]">
            Pemisahan visual menggunakan kontras permukaan dan garis batas tipis{" "}
            <code>1px solid #E6DDD3</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COLOR_TOKENS.map((token) => (
            <Card key={token.variable} variant="surface" className="p-4">
              <div
                className="h-20 w-full rounded-xl border border-[#E6DDD3] mb-3 flex items-end p-3"
                style={{ backgroundColor: token.hex }}
              >
                <span
                  className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-md ${
                    token.darkText === false
                      ? "bg-black/25 text-white"
                      : "bg-white/80 text-[#231F1C]"
                  }`}
                >
                  {token.hex}
                </span>
              </div>
              <p className="font-semibold text-base text-[#231F1C]">
                {token.name}
              </p>
              <p className="text-xs font-mono text-[#8C6D4F] mb-1">
                {token.variable}
              </p>
              <p className="text-sm text-[#6B625B]">{token.usage}</p>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {SEMANTIC_COLORS.map((sem) => (
            <div
              key={sem.label}
              className="rounded-2xl p-4 border"
              style={{
                backgroundColor: sem.bg,
                borderColor: sem.border,
                color: sem.text,
              }}
            >
              <p className="font-bold text-base">{sem.label}</p>
              <p className="text-xs font-mono mt-1">
                text: {sem.text} • bg: {sem.bg} • border: {sem.border}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography Scale */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#231F1C]">
            2. Skala Tipografi (Playfair Display & Plus Jakarta Sans)
          </h2>
          <p className="text-base text-[#6B625B]">
            Font Serif khusus untuk headline editorial di Landing Page, sedangkan
            Sans-Serif digunakan di seluruh body text, alur Booking, dan Admin.
          </p>
        </div>

        <Card variant="surface" className="flex flex-col gap-6">
          <div className="border-b border-[#E6DDD3] pb-5">
            <span className="text-xs font-mono uppercase tracking-wider text-[#8C6D4F]">
              Display Serif — Playfair Display (--font-serif)
            </span>
            <h3 className="font-serif text-4xl sm:text-5xl font-medium text-[#231F1C] mt-2 leading-tight">
              Terapi Holistik &{" "}
              <span className="italic text-[#8C6D4F]">Bekam Sunnah</span>{" "}
              Terstandar
            </h3>
            <p className="font-serif text-2xl text-[#231F1C] mt-3">
              Sub-headline Editorial dengan sentuhan{" "}
              <span className="italic">italicized keyword</span> yang hangat.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#8C6D4F]">
              UI & Body Sans — Plus Jakarta Sans (--font-sans)
            </span>
            <p className="text-xl font-bold text-[#231F1C]">
              Heading UI (20px / Bold) — Jadwal Kunjungan Hari Ini
            </p>
            <p className="text-base text-[#231F1C]">
              Body Default (16px / Regular) — Seluruh teks bacaan utama wajib
              berukuran minimal 16px agar pasien dewasa maupun lansia dapat
              membaca instruksi skrining kesehatan tanpa kesulitan.
            </p>
            <p className="text-sm text-[#6B625B]">
              Metadata & Label (14px / Warm Grey #6B625B) — Digunakan untuk
              keterangan pendukung, durasi terapi, dan label form.
            </p>
          </div>
        </Card>
      </section>

      {/* 3. Buttons */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#231F1C]">
            3. Buttons (Capsule & Accessible 48px+)
          </h2>
          <p className="text-base text-[#6B625B]">
            Bentuk kapsul (<code>rounded-full</code>), tinggi minimal{" "}
            <code>h-12</code> (48px), dengan dukungan tombol panah editorial,
            ikon, dan loading state.
          </p>
        </div>

        <Card variant="surface" className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Sand</Button>
            <Button variant="outline">Outline Border</Button>
            <Button variant="ghost">Ghost Action</Button>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#E6DDD3] pt-5">
            <Button variant="primary" withArrow>
              Book Your Session
            </Button>
            <Button variant="secondary" withArrow>
              Explore Treatments
            </Button>
            <Button variant="outline" withArrow>
              View All Insight
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#E6DDD3] pt-5">
            <Button variant="primary" isLoading>
              Memproses Jadwal...
            </Button>
            <Button
              variant="secondary"
              icon={<HeartHandshake className="w-5 h-5 text-[#8C6D4F]" />}
            >
              Konsultasi Terapis
            </Button>
            <Button variant="primary" size="lg" withArrow>
              Large CTA Button (56px)
            </Button>
            <Button variant="primary" disabled>
              Disabled State
            </Button>
          </div>
        </Card>
      </section>

      {/* 4. Badges & Cards */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#231F1C]">
            4. Semantic Badges & Flat Cards
          </h2>
          <p className="text-base text-[#6B625B]">
            Varian badge untuk status pesanan dan dua jenis permukaan kartu (
            <code>surface</code> & <code>sand</code>).
          </p>
        </div>

        <Card variant="surface" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="neutral">Neutral / Kategori Bekam</Badge>
            <Badge variant="pending">Pending / Menunggu Konfirmasi</Badge>
            <Badge variant="confirmed">Confirmed / Jadwal Terkonfirmasi</Badge>
            <Badge variant="cancelled">Cancelled / Dibatalkan</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <Card variant="surface">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="neutral">Varian: surface</Badge>
                  <span className="text-sm font-semibold text-[#8C6D4F]">
                    Rp 230.000
                  </span>
                </div>
                <CardTitle className="mt-2">
                  Paket Kombinasi Bekam & Terapi
                </CardTitle>
                <CardDescription>
                  Durasi 90 Menit • Klinik & Homecare
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-base text-[#6B625B]">
                  Kartu permukaan putih (<code>#FFFFFF</code>) dengan border{" "}
                  <code>1px solid #E6DDD3</code> tanpa bayangan.
                </p>
                <Button variant="outline" withArrow className="w-fit">
                  Pilih Layanan
                </Button>
              </CardContent>
            </Card>

            <Card variant="sand">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="confirmed">Varian: sand</Badge>
                  <Sparkles className="w-5 h-5 text-[#8C6D4F]" />
                </div>
                <CardTitle className="mt-2">
                  Profil Terapis & Standar Sterilisasi
                </CardTitle>
                <CardDescription>
                  Latar Warm Sand (#F2ECE4) untuk highlight & kartu profil
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <ul className="flex flex-col gap-1.5 text-base text-[#231F1C]">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E6F40]" />
                    <span>Jarum bekam sekali pakai (Single-Use Lancet)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E6F40]" />
                    <span>Kop disterilisasi berlapis sesuai SOP medis</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </Card>
      </section>

      {/* 5. Form Controls & Skeleton */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#231F1C]">
            5. Form Controls (Input & Textarea) & Warm Skeleton
          </h2>
          <p className="text-base text-[#6B625B]">
            Input dengan radius <code>rounded-xl</code>, tinggi <code>h-12</code>
            , focus ring lembut <code>#8C6D4F</code>, serta skeleton berwarna
            Warm Sand <code>#EFE9E0</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card variant="surface" className="flex flex-col gap-4">
            <Input
              label="Nama Lengkap Pasien"
              placeholder="Contoh: H. Ahmad Sulaiman"
              helperText="Gunakan nama panggilan atau nama sesuai KTP."
            />
            <Input
              label="Nomor WhatsApp Aktif (Contoh Error State)"
              defaultValue="0812"
              error="Nomor WhatsApp minimal terdiri dari 10 digit angka."
            />
            <Textarea
              label="Keluhan Utama / Catatan Alamat Homecare"
              placeholder="Tuliskan keluhan seperti pegal di pundak, pusing, atau patokan rumah..."
              rows={3}
            />
          </Card>

          <Card variant="surface" className="flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <p className="font-bold text-lg text-[#231F1C]">
                Warm Sand Skeleton Loader (#EFE9E0)
              </p>
              <p className="text-sm text-[#6B625B]">
                Digunakan saat memuat slot jam tersedia atau riwayat tiket
                booking.
              </p>
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center justify-between gap-4">
                  <Skeleton className="h-6 w-1/3" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-[#E6DDD3]">
              <Link href="/">
                <Button variant="secondary">Kembali ke Landing</Button>
              </Link>
              <Link href="/book">
                <Button variant="primary" withArrow>
                  Uji Halaman Booking
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
