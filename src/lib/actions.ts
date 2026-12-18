'use server'

import { createHmac, randomBytes } from 'node:crypto'
import { headers } from 'next/headers'
import type { Payload } from 'payload'
import { cms, cmsEnabled, getSite } from './payload'
import {
  contactSchema,
  fileTypes,
  maxUploadBytes,
  maxUploadFiles,
  rfqSchema,
} from './forms'

type Result = { success?: boolean; error?: string; reference?: string }
async function rateLimit(instance: Payload) {
  const request = await headers()
  const ip =
    request.get('x-vercel-forwarded-for')?.split(',')[0] ||
    request.get('x-real-ip') ||
    request.get('x-forwarded-for')?.split(',')[0] ||
    'local'
  const bucket = Math.floor(Date.now() / 600_000)
  const hash = createHmac('sha256', process.env.PAYLOAD_SECRET || '')
    .update(ip.trim())
    .digest('hex')
  for (let n = 0; n < 5; n++) {
    try {
      await instance.create({
        collection: 'form-attempts',
        data: { key: `${bucket}:${hash}:${n}` },
        overrideAccess: true,
      })
      return true
    } catch (error) {
      if (!(error instanceof Error) || !('data' in error)) throw error
    }
  }
  return false
}
function clean(form: FormData) {
  const stamp = Number(form.get('stamp'))
  return (
    !form.get('companyWebsite') &&
    Number.isFinite(stamp) &&
    Date.now() - stamp > 1100 &&
    Date.now() - stamp < 86_400_000
  )
}
async function email(
  instance: Payload,
  address: string,
  title: string,
  message: string,
) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_FROM) return
  const { settings } = await getSite()
  const attempts = await Promise.allSettled([
    instance.sendEmail({
      to: settings.email,
      subject: title,
      text: message,
      replyTo: address || undefined,
    }),
    ...(address
      ? [
          instance.sendEmail({
            to: address,
            subject: title,
            text: 'Thank you. AJ Tech Parts has received your request and will reply after reviewing the details.',
          }),
        ]
      : []),
  ])
  if (attempts.some((attempt) => attempt.status === 'rejected'))
    console.error('A form notification could not be delivered.', title)
}
function hasSignature(ext: string, buffer: Buffer) {
  if (ext === 'pdf') return buffer.subarray(0, 5).toString() === '%PDF-'
  if (ext === 'jpg' || ext === 'jpeg')
    return buffer.subarray(0, 3).toString('hex') === 'ffd8ff'
  if (ext === 'png')
    return buffer.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
  if (ext === 'xlsx')
    return buffer.subarray(0, 4).toString('hex') === '504b0304'
  if (ext === 'xls')
    return buffer.subarray(0, 8).toString('hex') === 'd0cf11e0a1b11ae1'
  return ext === 'csv' && !buffer.includes(0)
}
async function prepareFiles(form: FormData) {
  const files = form
    .getAll('files')
    .filter((file): file is File => typeof file !== 'string' && file.size > 0)
  if (
    files.length > maxUploadFiles ||
    files.reduce((sum, file) => sum + file.size, 0) > maxUploadBytes
  )
    throw Error('Attach up to five files totaling 10 MB.')
  const uploads = []
  for (const file of files) {
    const ext = file.name.split('.').at(-1)?.toLowerCase() || ''
    const data = Buffer.from(await file.arrayBuffer())
    if (!Object.hasOwn(fileTypes, ext) || !hasSignature(ext, data))
      throw Error('An attachment is not a supported file type.')
    uploads.push({
      name: file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-100),
      mimetype: fileTypes[ext],
      size: file.size,
      data,
    })
  }
  return uploads
}

export async function submitInquiry(form: FormData): Promise<Result> {
  if (!clean(form)) return { error: 'Please wait a moment and try again.' }
  const parsed = contactSchema.safeParse(Object.fromEntries(form))
  if (!parsed.success) return { error: parsed.error.issues[0].message }
  if (!parsed.data.email && !parsed.data.whatsapp)
    return { error: 'Enter a phone number or email address.' }
  let uploads: Awaited<ReturnType<typeof prepareFiles>>
  try {
    uploads = await prepareFiles(form)
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : 'An attachment could not be read.',
    }
  }
  if (!cmsEnabled)
    return { error: 'The parts desk is unavailable in the demo.' }
  try {
    const instance = await cms()
    if (!(await rateLimit(instance)))
      return { error: 'Too many submissions. Try again in a few minutes.' }
    const attachments: number[] = []
    try {
      for (const file of uploads)
        attachments.push(
          (await instance.create({ collection: 'rfq-files', data: {}, file }))
            .id,
        )
      await instance.create({
        collection: 'inquiries',
        data: { ...parsed.data, email: parsed.data.email || null, attachments },
      })
    } catch (error) {
      await Promise.allSettled(
        attachments.map((id) =>
          instance.delete({ collection: 'rfq-files', id }),
        ),
      )
      throw error
    }
    await email(
      instance,
      parsed.data.email,
      'AJ Tech Parts inquiry received',
      parsed.data.message,
    )
    return { success: true }
  } catch {
    return { error: 'Your inquiry could not be saved. Please try again.' }
  }
}
export async function submitRFQ(form: FormData): Promise<Result> {
  if (!clean(form)) return { error: 'Please wait a moment and try again.' }
  let values: unknown
  try {
    values = JSON.parse(String(form.get('fields')))
  } catch {
    return { error: 'Invalid request.' }
  }
  const parsed = rfqSchema.safeParse(values)
  if (!parsed.success) return { error: parsed.error.issues[0].message }
  let uploads: Awaited<ReturnType<typeof prepareFiles>>
  try {
    uploads = await prepareFiles(form)
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : 'An attachment could not be read.',
    }
  }
  if (
    !uploads.length &&
    !parsed.data.parts.some((part) => part.partNumber || part.notes)
  )
    return { error: 'Enter a part reference or attach a parts list.' }
  if (!cmsEnabled)
    return { error: 'The parts desk is unavailable in the demo.' }
  const attachments: number[] = []
  try {
    const instance = await cms()
    if (!(await rateLimit(instance)))
      return { error: 'Too many submissions. Try again in a few minutes.' }
    const reference = `AJ-RFQ-${new Date().getUTCFullYear()}-${randomBytes(5).toString('hex').toUpperCase()}`
    try {
      for (const file of uploads)
        attachments.push(
          (await instance.create({ collection: 'rfq-files', data: {}, file }))
            .id,
        )
      await instance.create({
        collection: 'rfqs',
        data: {
          ...parsed.data,
          email: parsed.data.email || null,
          reference,
          attachments,
        },
      })
    } catch (error) {
      await Promise.allSettled(
        attachments.map((id) =>
          instance.delete({ collection: 'rfq-files', id }),
        ),
      )
      throw error
    }
    await email(
      instance,
      parsed.data.email,
      `Quote request ${reference}`,
      `Destination: ${parsed.data.country}\n${parsed.data.parts.map((p) => `${p.partNumber} × ${p.quantity} ${p.notes}`).join('\n')}`,
    )
    return { success: true, reference }
  } catch {
    return {
      error: 'Your quotation request could not be saved. Please try again.',
    }
  }
}
