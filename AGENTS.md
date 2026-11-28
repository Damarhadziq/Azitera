<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Panduan Arsitektur & Sistem Desain — Azitera

## 1. Identitas Brand
- **Nama Brand:** Azitera (Layanan Terapi & Bekam Alami)
- **Arah Visual:** *Warm Earthy Wellness* — minimalis, hangat, editorial, tenang, namun tetap sangat jelas dan fungsional.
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
│   ├── (landing)/           # Route Group 1: Web Landing (/, /design-system)
│   ├── (booking)/           # Route Group 2: Mobile Web App (/book, /book/status)
│   ├── (admin)/             # Route Group 3: Web Admin Operasional (/admin, /admin/login, /admin/schedule, /admin/services)
│   ├── globals.css          # Design tokens & aturan dasar tipografi
│   └── layout.tsx           # Root layout (Playfair Display, Plus Jakarta Sans & Metadata)
├── components/
│   ├── ui/                  # Komponen atomik flat (Button, Card, Input, Textarea, Badge)
│   └── skeletons/           # Komponen loading state (Skeleton)
├── features/                # Komponen spesifik per domain (landing, booking, admin)
├── lib/                     # Helper (supabase.ts, formatters.ts, whatsapp.ts, utils.ts)
├── services/                # Mock API async (booking.service.ts, admin.service.ts)
└── types/                   # Kontrak data TypeScript (src/types/index.ts)
```

## 4. Design System: Warm Earthy Wellness

### 4.1 Token Warna (`src/app/globals.css`)
- **Canvas (`--bg-canvas`):** `#FAF8F5` (Warm Cream — latar utama halaman)
- **Surface (`--bg-surface`):** `#FFFFFF` (Pure White — latar kartu utama & form)
- **Secondary Surface (`--bg-secondary`):** `#F2ECE4` (Warm Sand — latar section selang-seling, kartu profil, & badge netral)
- **Primary (`--primary`):** `#8C6D4F` (Warm Bronze — tombol utama, status aktif, toggle aktif)
- **Primary Hover (`--primary-hover`):** `#73573D` (Deep Bronze — state hover tombol)
- **Text Primary (`--text-primary`):** `#231F1C` (Deep Espresso — judul & teks utama)
- **Text Secondary (`--text-secondary`):** `#6B625B` (Warm Grey — deskripsi, label, metadata)
- **Border Subtle (`--border-subtle`):** `#E6DDD3` (Warm Border — garis batas `1px solid #E6DDD3` pada kartu, input, & divider)
- **Skeleton Base (`--skeleton-base`):** `#EFE9E0` (Warm Sand pulse loader)

### 4.2 Semantic Status Colors (Booking & Admin)
- **Success / Confirmed:** text `#2E6F40`, bg `#EAF4EC`, border `#C5E1CD`
- **Warning / Pending:** text `#9A581B`, bg `#FDF3E7`, border `#F3D7B6`
- **Danger / Cancelled:** text `#A83232`, bg `#FBEAEA`, border `#F2C6C6`

### 4.3 Tipografi (`next/font/google`)
- **Display Serif (`--font-serif` / `.font-serif`):** `Playfair Display` (weights: 400, 500, 600, termasuk *italic*).
  - **Aturan Penggunaan:** KHUSUS digunakan untuk headline/display editorial pada Landing Page (termasuk penekanan kata kunci dengan gaya *italic*).
- **UI & Body Sans (`--font-sans` / `.font-sans`):** `Plus Jakarta Sans` (weights: 400, 500, 600, 700).
  - **Aturan Penggunaan:** Default pada `body`. Wajib digunakan untuk seluruh teks bacaan, form, alur Mobile Booking (`(booking)`), dan seluruh halaman Web Admin (`(admin)`).

## 5. Aturan UI & Aksesibilitas (Strict Constraints)
1. **WAJIB Flat & Minimalis:** Dilarang menggunakan *glassmorphism* (`backdrop-blur`), gradasi mencolok, atau *drop shadow* tebal. Gunakan kontras permukaan (`#FAF8F5`, `#FFFFFF`, `#F2ECE4`) dan garis batas tipis (`1px solid #E6DDD3`).
2. **Ramah Lansia & Admin Orang Tua:**
   - Ukuran teks body minimal `16px` (`text-base`).
   - Tinggi tombol dan input interaktif minimal `48px` (`h-12`).
   - Tombol berbentuk kapsul (`rounded-full`), kartu berbentuk `rounded-2xl` (`p-5` / `p-6`), dan input/textarea berbentuk `rounded-xl`.
3. **Mobile-First:**
   - Area `(booking)` wajib dibungkus dengan container mobile-first `max-w-md mx-auto min-h-screen`.
   - Area `(admin)` wajib responsif di layar HP tanpa tabel lebar yang sulit digeser.

## 6. Konvensi Penamaan & Arsitektur Kode
- Gunakan `PascalCase` untuk komponen React (`Button.tsx`, `Card.tsx`, `Input.tsx`, `Textarea.tsx`, `Badge.tsx`).
- Gunakan `camelCase` untuk fungsi helper dan service (`formatRupiah`, `getAvailableSlots`).
- Semua komunikasi data dari komponen harus melewati `src/services/*.service.ts` agar migrasi dari Mock Data ke query Supabase dapat dilakukan tanpa mengubah struktur komponen UI.
