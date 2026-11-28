import type { BlockedSlot, Booking, ServiceItem } from "@/types";

const MOCK_DELAY_MS = 500;

const delay = (ms: number = MOCK_DELAY_MS) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const MOCK_SERVICES: ServiceItem[] = [
  {
    id: "srv-bekam-sunnah",
    name: "Bekam Sunnah Reguler",
    category: "bekam",
    description:
      "Terapi bekam basah (hijamah) pada titik-titik sunnah utama untuk melancarkan peredaran darah dan detoksifikasi alami.",
    durationMinutes: 45,
    price: 120000,
    isActive: true,
  },
  {
    id: "srv-terapi-otot",
    name: "Terapi Relaksasi & Saraf",
    category: "terapi",
    description:
      "Pijat terapi terfokus untuk meredakan pegal menahun, ketegangan otot punggung, leher, dan bahu.",
    durationMinutes: 60,
    price: 150000,
    isActive: true,
  },
  {
    id: "srv-paket-lengkap",
    name: "Paket Kombinasi Bekam & Terapi",
    category: "kombinasi",
    description:
      "Rangkaian terapi relaksasi otot dilanjutkan dengan bekam sunnah higienis untuk pemulihan stamina menyeluruh.",
    durationMinutes: 90,
    price: 230000,
    isActive: true,
  },
];

export const MOCK_BLOCKED_SLOTS: BlockedSlot[] = [
  {
    id: "blk-1",
    date: "2026-11-28",
    timeSlot: "13:00",
    reason: "Istirahat & Sterilisasi Alat Siang",
  },
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: "bk-101",
    bookingCode: "AZT-261128-01",
    patientName: "H. Ahmad Sulaiman",
    patientWhatsapp: "081234567801",
    visitType: "klinik",
    serviceId: "srv-paket-lengkap",
    date: "2026-11-28",
    timeSlot: "09:00",
    complaint: "Pundak terasa berat dan sering pusing ringan sejak seminggu lalu.",
    screening: {
      hasLowBloodPressure: false,
      hasDiabetes: false,
      takesBloodThinners: false,
      notes: "Kondisi fisik stabil, sudah sarapan.",
    },
    status: "confirmed",
    totalPrice: 230000,
    createdAt: "2026-11-27T19:30:00.000Z",
  },
  {
    id: "bk-102",
    bookingCode: "AZT-261128-02",
    patientName: "Hj. Siti Rahmawati",
    patientWhatsapp: "081398765432",
    visitType: "homecare",
    address: "Jl. Melati Indah No. 14, Kec. Sukmajaya",
    serviceId: "srv-bekam-sunnah",
    date: "2026-11-28",
    timeSlot: "15:00",
    complaint: "Badan mudah lelah dan pegal di area pinggang.",
    screening: {
      hasLowBloodPressure: true,
      hasDiabetes: false,
      takesBloodThinners: false,
      notes: "Tensi cenderung rendah (100/70), mohon observasi sebelum tindakan.",
    },
    status: "pending",
    totalPrice: 170000,
    createdAt: "2026-11-28T06:15:00.000Z",
  },
];

const DEFAULT_DAILY_SLOTS = ["09:00", "10:30", "13:00", "15:00", "16:30", "19:30"];

export async function getServices(): Promise<ServiceItem[]> {
  await delay();
  return MOCK_SERVICES.filter((service) => service.isActive);
}

export async function getAvailableSlots(date: string): Promise<string[]> {
  await delay();

  const isFullDayBlocked = MOCK_BLOCKED_SLOTS.some(
    (b) => b.date === date && !b.timeSlot
  );
  if (isFullDayBlocked) {
    return [];
  }

  const blockedTimes = new Set(
    MOCK_BLOCKED_SLOTS.filter((b) => b.date === date && b.timeSlot).map(
      (b) => b.timeSlot as string
    )
  );

  const bookedTimes = new Set(
    MOCK_BOOKINGS.filter(
      (b) => b.date === date && b.status !== "cancelled"
    ).map((b) => b.timeSlot)
  );

  return DEFAULT_DAILY_SLOTS.filter(
    (slot) => !blockedTimes.has(slot) && !bookedTimes.has(slot)
  );
}

export type CreateBookingInput = Omit<
  Booking,
  "id" | "bookingCode" | "status" | "createdAt"
>;

export async function createBooking(
  payload: CreateBookingInput
): Promise<Booking> {
  await delay();

  const randomSuffix = Math.floor(10 + Math.random() * 90);
  const compactDate = payload.date.replace(/-/g, "").slice(2);
  const newBooking: Booking = {
    ...payload,
    id: `bk-${Date.now()}`,
    bookingCode: `AZT-${compactDate}-${randomSuffix}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  MOCK_BOOKINGS.push(newBooking);
  return newBooking;
}

export async function getBookingByCode(
  codeOrWa: string
): Promise<Booking | null> {
  await delay();

  const normalizedQuery = codeOrWa.trim().toLowerCase();
  const found = MOCK_BOOKINGS.find(
    (b) =>
      b.bookingCode.toLowerCase() === normalizedQuery ||
      b.patientWhatsapp.replace(/\D/g, "") === normalizedQuery.replace(/\D/g, "")
  );

  return found ?? null;
}
