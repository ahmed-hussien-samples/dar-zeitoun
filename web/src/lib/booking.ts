import { z } from "zod";

export const TIME_SLOTS = Array.from({ length: 21 }, (_, i) => {
  const mins = 13 * 60 + i * 30; // 13:00 to 23:00
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
});

export const todayISO = () => new Date().toISOString().slice(0, 10);

/** Error messages are translation keys under booking.validation. */
export const bookingSchema = z.object({
  name: z.string().trim().min(2, "name").max(80, "name"),
  email: z.string().trim().email("email").max(120, "email"),
  phone: z.string().trim().regex(/^[+\d][\d\s()-]{6,19}$/, "phone"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "date")
    .refine((d) => d >= todayISO(), "date"),
  time: z.string().refine((t) => TIME_SLOTS.includes(t), "time"),
  guests: z.coerce.number().int().min(1, "guests").max(12, "guests"),
  notes: z.string().trim().max(500).optional().default(""),
  locale: z.enum(["en", "ar"]).default("en"),
});

export type BookingInput = z.infer<typeof bookingSchema>;
