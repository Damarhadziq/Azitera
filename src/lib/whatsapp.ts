import type { Booking } from "@/types";
import { formatJamIndonesia, formatRupiah, formatTanggalIndonesia } from "./formatters";

const DEFAULT_THERAPIST_WA =
  process.env.NEXT_PUBLIC_THERAPIST_WA_NUMBER || "6281234567890";

/**
 * Membersihkan nomor telepon dan mengubah awalan 08 menjadi 628
 */
export function normalizeWhatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Membuat link WhatsApp konsultasi / pertanyaan umum dari Landing Page
 */
export function generateGeneralInquiryWaUrl(
  customMessage: string = "Assalamu'alaikum Bapak Aziz / Admin Azitera, saya ingin bertanya mengenai layanan terapi dan jadwal bekam yang tersedia.",
  therapistPhone: string = DEFAULT_THERAPIST_WA
): string {
  const targetPhone = normalizeWhatsappNumber(therapistPhone);
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(customMessage)}`;
}

/**
 * Membuat link WhatsApp konfirmasi booking otomatis ke nomor terapis Azitera
 */
export function generateBookingConfirmationWaUrl(
  booking: Booking,
  serviceName: string,
  therapistPhone: string = DEFAULT_THERAPIST_WA
): string {
  const targetPhone = normalizeWhatsappNumber(therapistPhone);
  const visitLabel =
    booking.visitType === "homecare"
      ? `Homecare (${booking.address || "Alamat menyusul"})`
      : "Kunjungan Klinik Azitera";

  const message = [
    "Assalamu'alaikum Admin *Azitera*,",
    "Saya ingin mengonfirmasi jadwal terapi/bekam dengan rincian berikut:",
    "",
    `• *Kode Booking:* ${booking.bookingCode}`,
    `• *Nama Pasien:* ${booking.patientName}`,
    `• *Layanan:* ${serviceName}`,
    `• *Tipe Kunjungan:* ${visitLabel}`,
    `• *Tanggal:* ${formatTanggalIndonesia(booking.date)}`,
    `• *Jam:* ${formatJamIndonesia(booking.timeSlot)}`,
    `• *Keluhan Utama:* ${booking.complaint || "-"}`,
    `• *Estimasi Biaya:* ${formatRupiah(booking.totalPrice)}`,
    "",
    "Mohon konfirmasi ketersediaan jadwal tersebut. Terima kasih.",
  ].join("\n");

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}
