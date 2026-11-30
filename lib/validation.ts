import { z } from "zod";

export const ssbStageOptions = [
  "First attempt",
  "Screened out",
  "Conference out",
  "Repeater",
] as const;

export const programmeInterestOptions = [
  "Not sure yet — guide me",
  "Offline Complete SSB Batch (Delhi)",
  "Live Online Complete SSB Batch",
  "MSI: Mission Screen In (PPDT)",
  "Sixth Sense (Psychology)",
  "Sahyog (GTO)",
  "Prastuti (Personal Interview)",
] as const;

/** Validates Indian 10-digit mobile numbers starting with 6-9, with optional +91 / 0 / spaces */
export function normalizeIndianMobile(raw: string): string {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  if (cleaned.startsWith("+91")) return cleaned.slice(3);
  if (cleaned.startsWith("91") && cleaned.length === 12) return cleaned.slice(2);
  if (cleaned.startsWith("0") && cleaned.length === 11) return cleaned.slice(1);
  return cleaned;
}

export const callbackFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianMobile)
    .refine(
      (val) => /^[6-9]\d{9}$/.test(val),
      "Enter a valid 10-digit Indian mobile number (with or without +91)."
    ),
  ssbStage: z.enum(ssbStageOptions, {
    errorMap: () => ({ message: "Please select your current SSB stage." }),
  }),
  programme: z.string().trim().max(100).optional(),
  message: z.string().trim().max(500, "Keep your note under 500 characters.").optional(),
  /** Honeypot field — checked server-side */
  website: z.string().optional(),
});

export type CallbackFormValues = z.input<typeof callbackFormSchema>;
export type CallbackFormParsed = z.output<typeof callbackFormSchema>;
