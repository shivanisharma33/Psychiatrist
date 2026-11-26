export type CategoryId = "mental" | "sexual" | "womens";

export interface Concern {
  title: string;
  /** null = copy not provided in the design yet (pending clinical approval). */
  description: string | null;
  icon: string;
  /** "booking" cards open the Booking Flow instead of a details dialog. */
  action?: "booking";
}

export interface FaqItem {
  question: string;
  /** null = answer not provided in the design yet (pending approval). */
  answer: string | null;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  glyph: string;
  /** Glyph used inside the selected (filled indigo) tab. */
  glyphOnBrand: string;
  bgClass: string;
}
