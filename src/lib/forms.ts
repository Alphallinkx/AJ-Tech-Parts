import { z } from 'zod'

const name = z.string().trim().min(2, 'Enter your full name.').max(120)
const email = z.union([
  z.email('Enter a valid email address.').max(254),
  z.literal(''),
])
const phone = z
  .string()
  .trim()
  .max(30)
  .refine(
    (value) => !value || /^\+[0-9 ()-]{7,28}$/.test(value),
    'Include the international country code.',
  )
const note = z.string().trim().max(2000)
export const subjects = [
  'Product inquiry',
  'Bulk order',
  'Export',
  'Other',
] as const
export const businessTypes = [
  'Distributor/Stockist',
  'Dealer/Importer',
  'Contractor',
  'Fleet Owner',
  'Workshop',
  'Other',
] as const
export const shippingMethods = [
  'Sea LCL',
  'Sea FCL',
  'Air',
  'FOB',
  'Courier',
  'Cargo / truck',
  'Collect from shop',
] as const
export const urgencies = [
  'Breakdown – urgent',
  '1–2 weeks',
  'Within 30 days',
  'Planning',
] as const
export const contactSchema = z.object({
  fullName: name,
  company: z.string().trim().max(160),
  email,
  whatsapp: phone,
  subject: z.enum(subjects),
  message: note.min(8, 'Include a little more detail.'),
})
export const rfqSchema = z.object({
  fullName: name,
  company: z.string().trim().max(140),
  businessType: z.enum(businessTypes),
  email,
  whatsapp: phone.min(8, 'Enter your WhatsApp number with country code.'),
  country: z.string().trim().min(2, 'Enter your destination country.').max(110),
  brand: z.string().trim().max(120),
  machine: z.string().trim().max(120),
  parts: z
    .array(
      z.object({
        partNumber: z.string().trim().max(80),
        quantity: z.number().int().min(1).max(999999),
        notes: z.string().trim().max(360),
      }),
    )
    .min(1)
    .max(30),
  shipping: z.enum(shippingMethods),
  urgency: z.enum(urgencies),
  port: z.string().trim().max(160),
  notes: note,
})
export type ContactFields = z.infer<typeof contactSchema>
export type RFQFields = z.infer<typeof rfqSchema>
export const maxUploadBytes = 10 * 1024 * 1024
export const maxUploadFiles = 5
export const fileTypes: Record<string, string> = {
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  csv: 'text/csv',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
}
