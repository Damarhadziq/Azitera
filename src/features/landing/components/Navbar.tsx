"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "/#layanan", label: "Layanan" },
  { href: "/#sterilisasi", label: "Sterilisasi" },
  { href: "/#terapis", label: "Terapis" },
  { href: "/#lokasi", label: "Lokasi" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5] border-b border-[#E6DDD3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Kiri: Brand Wordmark & Logomark Azitera */}
        <Link
          href="/"
          onClick={closeMenu}
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D4F] rounded-lg"
          aria-label="Beranda Azitera"
        >
          <BrandLogo />
        </Link>

        {/* Tengah: Anchor Links (Desktop) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2.5 rounded-full text-base font-medium text-[#231F1C] hover:bg-[#F2ECE4] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Kanan: Tombol Buat Janji (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/book/status"
            className="px-4 py-2.5 rounded-full text-base font-medium text-[#6B625B] hover:text-[#231F1C] hover:bg-[#F2ECE4] transition-colors"
          >
            Cek Status
          </Link>
          <Link href="/book">
            <Button variant="primary">Buat Janji</Button>
          </Link>
        </div>

        {/* Mobile Hamburger Button (Tinggi minimal 48px) */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="md:hidden inline-flex items-center justify-center h-12 w-12 rounded-full border border-[#E6DDD3] bg-[#FFFFFF] text-[#231F1C] hover:bg-[#F2ECE4] transition-colors cursor-pointer"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu (100% Solid & Flat) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-b border-[#E6DDD3] px-4 pt-3 pb-6">
          <nav
            aria-label="Navigasi Mobile"
            className="flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="h-12 px-4 rounded-xl flex items-center text-base font-semibold text-[#231F1C] hover:bg-[#F2ECE4] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/book/status"
              onClick={closeMenu}
              className="h-12 px-4 rounded-xl flex items-center text-base font-medium text-[#6B625B] hover:bg-[#F2ECE4] transition-colors"
            >
              Cek Status Booking
            </Link>
            <div className="pt-3 mt-2 border-t border-[#E6DDD3]">
              <Link href="/book" onClick={closeMenu}>
                <Button variant="primary" fullWidth withArrow>
                  Buat Janji Sekarang
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
