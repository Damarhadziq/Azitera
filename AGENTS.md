<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Panduan Arsitektur & Sistem Desain — Azitera

## 1. Identitas Brand
- **Nama Brand:** Azitera (Layanan Terapi & Bekam Alami)
- **Fokus Layanan:** Terapi kesehatan alami, bekam sunnah (hijamah) higienis, dan kombinasi relaksasi saraf/otot untuk kunjungan di klinik maupun *homecare*.
- **Target Pengguna:** Pasien dewasa/lansia serta admin/terapis orang tua (membutuhkan antarmuka yang sangat jelas, kontras tinggi, tombol besar, dan mudah dioperasikan di ponsel).

## 2. Tech Stack Utama
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Package Manager:** `pnpm`
- **Icons:** `lucide-react`
- **Form & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **Class Utilities:** `clsx`, `tailwind-merge` (`cn()` di `src/lib/utils.ts`)
- **Backend Target:** Supabase (saat ini menggunakan layer Mock Service async di `src/services/`)

## 3. Struktur Folder & Route Groups
```text
src/
├── app/
│   ├── (landing)/           # Route Group 1: Web Landing (/)
│   ├── (booking)/           # Route Group 2: Mobile Web App (/book, /book/status)
│   ├── (admin)/             # Route Group 3: Web Admin Operasional (/admin, /admin/login, /admin/schedule, /admin/services)
│   ├── globals.css          # Design tokens & aturan dasar tipografi
│   └── layout.tsx           # Root layout (Plus Jakarta Sans & Metadata)
├── components/
│   ├── ui/                  # Komponen atomik flat (Button, Card, Input, Badge)
│   └── skeletons/           # Komponen loading state (Skeleton)
├── features/                # Komponen spesifik per domain (landing, booking, admin)
├── lib/                     # Helper (supabase.ts, formatters.ts, whatsapp.ts, utils.ts)
├── services/                # Mock API async (booking.service.ts, admin.service.ts)
└── types/                   # Kontrak data TypeScript (src/types/index.ts)
```

## 4. Token Warna & Tipografi
- **Primary (Deep Sage / Forest Green):** `#1B4D3E` — Teks judul utama, tombol primer, aksen utama.
- **Secondary Surface (Soft Warm Sand):** `#F5F6F0` — Latar kartu sekunder, badge, dan skeleton.
- **Surface Utama:** `#FFFFFF` — Latar halaman dan kartu utama.
- **Border Tipis:** `#E5E7EB` — Pembatas elemen sebagai pengganti drop shadow.
- **Text Secondary:** `#6B7280` — Teks deskripsi atau keterangan pendukung.
- **Accent / Pending:** `#C2783B` — Indikator status menunggu konfirmasi (*pending*) atau perhatian.
- **Font Utama:** `Plus Jakarta Sans` via `next/font/google`.

## 5. Aturan UI & Aksesibilitas (Wajib Dipatuhi)
1. **Flat & Minimalis:** Dilarang menggunakan *glassmorphism* (`backdrop-blur`), gradasi kompleks, atau *drop shadow* berat. Gunakan border `#E5E7EB` (`border-[#E5E7EB]`) untuk memisahkan kartu dan kontainer.
2. **Ramah Lansia & Admin Orang Tua:**
   - Ukuran teks body minimal `16px` (`text-base`).
   - Tinggi tombol dan input interaktif minimal `48px` (`h-12`).
   - Kontras warna harus tegas dan label tombol eksplisit.
3. **Mobile-First:**
   - Area `(booking)` wajib dibungkus dengan `max-w-md mx-auto min-h-screen bg-white`.
   - Area `(admin)` wajib responsif di layar HP tanpa tabel lebar yang sulit digeser.

## 6. Konvensi Penamaan & Arsitektur Kode
- Gunakan `PascalCase` untuk komponen React (`Button.tsx`, `Card.tsx`).
- Gunakan `camelCase` untuk fungsi helper dan service (`formatRupiah`, `getAvailableSlots`).
- Semua komunikasi data dari komponen harus melewati `src/services/*.service.ts` agar migrasi dari Mock Data ke query Supabase dapat dilakukan tanpa mengubah struktur komponen UI.
