/**
 * Format angka menjadi mata uang Rupiah (IDR), contoh: "Rp 150.000"
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format string tanggal (YYYY-MM-DD atau ISO) ke format lokal Indonesia
 * Contoh: "Sabtu, 28 November 2026"
 */
export function formatTanggalIndonesia(dateInput: string | Date): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/**
 * Format jam dengan penanda WIB, contoh: "09:00" -> "09.00 WIB"
 */
export function formatJamIndonesia(timeSlot: string): string {
  return `${timeSlot.replace(":", ".")} WIB`;
}
