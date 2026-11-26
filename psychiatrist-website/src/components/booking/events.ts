import type { Area } from "./bookingData";

export const BOOKING_EVENT = "booking:open";
export const BOOKING_HASH = "#book";

export interface OpenBookingDetail {
  /** Pre-select an area of support and start at step 3 (service CTAs). */
  area?: Area;
}

/** Opens the Booking Flow modal from anywhere (client-side). */
export function openBooking(detail: OpenBookingDetail = {}) {
  window.dispatchEvent(new CustomEvent<OpenBookingDetail>(BOOKING_EVENT, { detail }));
}
