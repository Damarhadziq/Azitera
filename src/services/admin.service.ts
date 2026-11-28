import type { BlockedSlot, Booking, BookingStatus, ServiceItem } from "@/types";
import {
  MOCK_BLOCKED_SLOTS,
  MOCK_BOOKINGS,
  MOCK_SERVICES,
} from "./booking.service";

const MOCK_DELAY_MS = 500;

const delay = (ms: number = MOCK_DELAY_MS) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function getTodayBookings(date?: string): Promise<Booking[]> {
  await delay();
  if (!date) {
    return [...MOCK_BOOKINGS];
  }
  return MOCK_BOOKINGS.filter((booking) => booking.date === date);
}

export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus
): Promise<Booking | null> {
  await delay();
  const index = MOCK_BOOKINGS.findIndex((b) => b.id === bookingId);
  if (index === -1) {
    return null;
  }

  MOCK_BOOKINGS[index] = {
    ...MOCK_BOOKINGS[index],
    status,
  };
  return MOCK_BOOKINGS[index];
}

export async function toggleBlockedSlot(
  date: string,
  timeSlot?: string,
  reason: string = "Ditutup oleh Admin"
): Promise<{ action: "added" | "removed"; blockedSlots: BlockedSlot[] }> {
  await delay();

  const existingIndex = MOCK_BLOCKED_SLOTS.findIndex(
    (slot) => slot.date === date && slot.timeSlot === timeSlot
  );

  if (existingIndex !== -1) {
    MOCK_BLOCKED_SLOTS.splice(existingIndex, 1);
    return {
      action: "removed",
      blockedSlots: [...MOCK_BLOCKED_SLOTS],
    };
  }

  const newBlocked: BlockedSlot = {
    id: `blk-${Date.now()}`,
    date,
    timeSlot,
    reason,
  };
  MOCK_BLOCKED_SLOTS.push(newBlocked);

  return {
    action: "added",
    blockedSlots: [...MOCK_BLOCKED_SLOTS],
  };
}

export async function getAllServicesAdmin(): Promise<ServiceItem[]> {
  await delay();
  return [...MOCK_SERVICES];
}

export async function getBlockedSlotsAdmin(date?: string): Promise<BlockedSlot[]> {
  await delay();
  if (!date) {
    return [...MOCK_BLOCKED_SLOTS];
  }
  return MOCK_BLOCKED_SLOTS.filter((slot) => slot.date === date);
}
