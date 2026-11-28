export type ServiceCategory = "terapi" | "bekam" | "kombinasi";

export type VisitType = "klinik" | "homecare";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  durationMinutes: number;
  price: number;
  isActive: boolean;
}

export interface HealthScreening {
  hasLowBloodPressure: boolean;
  hasDiabetes: boolean;
  takesBloodThinners: boolean;
  notes?: string;
}

export interface Booking {
  id: string;
  bookingCode: string;
  patientName: string;
  patientWhatsapp: string;
  visitType: VisitType;
  address?: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
  complaint: string;
  screening: HealthScreening;
  status: BookingStatus;
  totalPrice: number;
  createdAt: string;
}

export interface BlockedSlot {
  id: string;
  date: string; // YYYY-MM-DD
  timeSlot?: string; // HH:mm (opsional jika tutup seharian)
  reason: string;
}
