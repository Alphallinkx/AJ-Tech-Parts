'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useForm, useFieldArray, type FieldPath } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Check, Plus, X } from 'lucide-react'
import {
  businessTypes,
  contactSchema,
  fileTypes,
  maxUploadBytes,
  maxUploadFiles,
  rfqSchema,
  shippingMethods,
  subjects,
  urgencies,
  type ContactFields,
  type RFQFields,
} from '@/lib/forms'
import { submitInquiry, submitRFQ } from '@/lib/actions'

function Field({
  id,
  label,
  children,
  error,
  wide,
}: {
  id: string
  label: string
  children: ReactNode
  error?: string
  wide?: boolean
}) {
  return (
    <div className={'field ' + (wide ? 'field-wide' : '')}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p className="field-error" id={id + '-error'} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
function Options({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((item) => (
        <option key={item}>{item}</option>
      ))}
    </>
  )
}
function Success({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className="form-card form-status"
      role="status"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Check size={34} />
      {children}
    </motion.div>
  )
}
const countryCodes = [
  ['+92', 'Pakistan'],
  ['+91', 'India'],
  ['+971', 'UAE'],
  ['+966', 'Saudi Arabia'],
  ['+974', 'Qatar'],
  ['+234', 'Nigeria'],
  ['+254', 'Kenya'],
  ['+27', 'South Africa'],
  ['+44', 'UK'],
  ['+1', 'US / Canada'],
  ['', 'Other'],
]
function CountryCode({
  id,
  onChange,
}: {
  id: string
  onChange: (code: string) => void
}) {
  return (
    <select
      id={id}
      aria-label="WhatsApp country code"
      defaultValue=""
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">Country code</option>
      {countryCodes.map(([code, country]) => (
        <option value={code} key={country}>
          {country} {code}
        </option>
      ))}
    </select>
  )
}
export function ContactForm({ chat }: { chat: string }) {
  const stamp = useRef(0)
  useEffect(() => {
    stamp.current = Date.now()
  }, [])
  const trap = useRef<HTMLInputElement>(null)
  const [result, setResult] = useState<
    Awaited<ReturnType<typeof submitInquiry>>
  >({})
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFields>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject: subjects[0], whatsapp: '' },
  })
  if (result.success)
    return (
      <Success>
        <h2>Inquiry received</h2>
        <p>The parts desk will reply using your contact details.</p>
        {chat.startsWith('https:') && (
          <a className="text-link" href={chat}>
            Continue on WhatsApp
          </a>
        )}
      </Success>
    )
  return (
    <form
      className="form-card"
      noValidate
      onSubmit={(event) => {
        void handleSubmit(async (values) => {
          const form = new FormData()
          Object.entries(values).forEach(([key, value]) => form.set(key, value))
          form.set('stamp', String(stamp.current))
          form.set('companyWebsite', trap.current?.value || '')
          setResult(await submitInquiry(form))
        })(event)
      }}
    >
      <h2>Send an inquiry</h2>
      <div className="field-grid">
        <Field
          id="fullName"
          label="Full name *"
          error={errors.fullName?.message}
        >
          <input
            id="fullName"
            required
            autoComplete="name"
            {...register('fullName')}
          />
        </Field>
        <Field
          id="company"
          label="Company / country *"
          error={errors.company?.message}
        >
          <input id="company" required {...register('company')} />
        </Field>
        <Field id="email" label="Email *" error={errors.email?.message}>
          <input
            id="email"
            required
            type="email"
            autoComplete="email"
            {...register('email')}
          />
        </Field>
        <Field
          id="whatsapp"
          label="WhatsApp number"
          error={errors.whatsapp?.message}
        >
          <CountryCode
            id="contact-code"
            onChange={(code) => setValue('whatsapp', code ? code + ' ' : '')}
          />
          <input
            id="whatsapp"
            type="tel"
            autoComplete="tel"
            {...register('whatsapp')}
          />
        </Field>
        <Field id="subject" label="Subject" wide>
          <select id="subject" {...register('subject')}>
            <Options items={subjects} />
          </select>
        </Field>
        <Field
          id="message"
          label="Message *"
          wide
          error={errors.message?.message}
        >
          <textarea id="message" required {...register('message')} />
        </Field>
      </div>
      <input
        ref={trap}
        hidden
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <button className="button primary" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send inquiry'} <ArrowRight size={18} />
      </button>
      {result.error && (
        <p className="form-status field-error" role="alert">
          {result.error}
        </p>
      )}
    </form>
  )
}

const wizardLabels = ['Contact', 'Parts', 'Shipping', 'Review'] as const
const wizardFields: FieldPath<RFQFields>[][] = [
  ['fullName', 'company', 'businessType', 'email', 'whatsapp', 'country'],
  ['brand', 'machine', 'parts'],
  ['shipping', 'urgency', 'port'],
  ['notes'],
]
export function QuoteForm({
  part,
  machine,
}: {
  part: string
  machine: string
}) {
  const stamp = useRef(0)
  useEffect(() => {
    stamp.current = Date.now()
  }, [])
  const trap = useRef<HTMLInputElement>(null)
  const formTitle = useRef<HTMLHeadingElement>(null)
  const storageKey = 'aj-rfq:' + part + ':' + machine
  const [step, setStep] = useState(0)
  const [files, setFiles] = useState<File[]>([])
  const [fileError, setFileError] = useState('')
  const [restoreNotice, setRestoreNotice] = useState(false)
  const [result, setResult] = useState<Awaited<ReturnType<typeof submitRFQ>>>(
    {},
  )
  const reduced = useReducedMotion()
  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    trigger,
    reset,
    subscribe,
    formState: { errors, isSubmitting },
  } = useForm<RFQFields>({
    resolver: zodResolver(rfqSchema),
    defaultValues: {
      fullName: '',
      company: '',
      businessType: 'Workshop',
      email: '',
      whatsapp: '',
      country: '',
      brand: '',
      machine,
      parts: [{ partNumber: part, quantity: 1, notes: '' }],
      shipping: 'Sea LCL',
      urgency: 'Planning',
      port: '',
      notes: '',
    },
  })
  const list = useFieldArray({ control, name: 'parts' })
  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey)
    if (saved) {
      try {
        const data = JSON.parse(saved)
        reset(data.fields)
        requestAnimationFrame(() => {
          setStep(Math.max(0, Math.min(3, Number(data.step) || 0)))
          setRestoreNotice(Boolean(data.hadFiles))
        })
      } catch {}
    }
    const unsubscribe = subscribe({
      formState: { values: true },
      callback: () => {
        const initial = sessionStorage.getItem(storageKey)
        let previous = {}
        if (initial) {
          try {
            previous = JSON.parse(initial)
          } catch {}
        }
        sessionStorage.setItem(
          storageKey,
          JSON.stringify({ ...previous, fields: getValues() }),
        )
      },
    })
    return unsubscribe
  }, [getValues, reset, storageKey, subscribe])
  function move(target: number) {
    setStep(target)
    sessionStorage.setItem(
      storageKey,
      JSON.stringify({
        step: target,
        fields: getValues(),
        hadFiles: files.length > 0,
      }),
    )
    requestAnimationFrame(() => formTitle.current?.focus())
  }
  function updateFiles(next: File[]) {
    if (
      next.length > maxUploadFiles ||
      next.reduce((sum, file) => sum + file.size, 0) > maxUploadBytes
    ) {
      setFileError('Attach up to five files totaling 10 MB.')
      return
    }
    if (
      next.some(
        (file) =>
          !Object.hasOwn(
            fileTypes,
            file.name.split('.').at(-1)?.toLowerCase() || '',
          ),
      )
    ) {
      setFileError('Choose XLSX, XLS, CSV, PDF, JPG or PNG files.')
      return
    }
    setFileError('')
    setRestoreNotice(false)
    setFiles(next)
    sessionStorage.setItem(
      storageKey,
      JSON.stringify({ step, fields: getValues(), hadFiles: next.length > 0 }),
    )
  }
  if (result.success)
    return (
      <Success>
        <h2>Quote request received</h2>
        <p>
          Reference <strong className="mono">{result.reference}</strong>
        </p>
      </Success>
    )
  return (
    <form
      className="form-card"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (step < 3) {
          if (await trigger(wizardFields[step], { shouldFocus: true }))
            move(step + 1)
          return
        }
        await handleSubmit(
          async (values) => {
            const form = new FormData()
            form.set('fields', JSON.stringify(values))
            form.set('stamp', String(stamp.current))
            form.set('companyWebsite', trap.current?.value || '')
            files.forEach((file) => form.append('files', file))
            const response = await submitRFQ(form)
            if (response.success) sessionStorage.removeItem(storageKey)
            setResult(response)
          },
          (invalid) => {
            const first = wizardFields.findIndex((fields) =>
              fields.some((field) => Object.hasOwn(invalid, field)),
            )
            if (first >= 0) move(first)
          },
        )(event)
      }}
    >
      <div className="progress" aria-label="Quote request progress">
        {wizardLabels.map((label, i) => (
          <span
            key={label}
            className={i < step ? 'completed' : ''}
            aria-current={i === step ? 'step' : undefined}
          >
            {i + 1}. {label}
          </span>
        ))}
      </div>
      <h2 ref={formTitle} tabIndex={-1}>
        {
          [
            'Contact & identity',
            'Machinery & parts',
            'Shipping & urgency',
            'Review and send',
          ][step]
        }
      </h2>
      <motion.div
        key={step}
        initial={reduced ? false : { opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
      >
        {step === 0 && (
          <div className="field-grid">
            <Field
              id="rfq-name"
              label="Full name *"
              error={errors.fullName?.message}
            >
              <input
                id="rfq-name"
                required
                autoComplete="name"
                {...register('fullName')}
              />
            </Field>
            <Field id="rfq-company" label="Company">
              <input
                id="rfq-company"
                autoComplete="organization"
                {...register('company')}
              />
            </Field>
            <Field id="rfq-type" label="Business type">
              <select id="rfq-type" {...register('businessType')}>
                <Options items={businessTypes} />
              </select>
            </Field>
            <Field id="rfq-email" label="Email *" error={errors.email?.message}>
              <input
                id="rfq-email"
                required
                type="email"
                autoComplete="email"
                {...register('email')}
              />
            </Field>
            <Field
              id="rfq-phone"
              label="WhatsApp *"
              error={errors.whatsapp?.message}
            >
              <CountryCode
                id="rfq-code"
                onChange={(code) =>
                  setValue('whatsapp', code ? code + ' ' : '')
                }
              />
              <input
                id="rfq-phone"
                type="tel"
                required
                {...register('whatsapp')}
              />
            </Field>
            <Field
              id="rfq-country"
              label="Destination country *"
              error={errors.country?.message}
            >
              <input
                id="rfq-country"
                required
                autoComplete="country-name"
                {...register('country')}
              />
            </Field>
          </div>
        )}
        {step === 1 && (
          <>
            <div className="field-grid">
              <Field id="rfq-brand" label="Brand">
                <input id="rfq-brand" {...register('brand')} />
              </Field>
              <Field id="rfq-machine" label="Machine model">
                <input id="rfq-machine" {...register('machine')} />
              </Field>
            </div>
            {list.fields.map((field, i) => (
              <fieldset key={field.id}>
                <legend>Part {i + 1}</legend>
                <div className="field-grid">
                  <Field
                    id={'part-' + i}
                    label="Part number"
                    error={errors.parts?.[i]?.partNumber?.message}
                  >
                    <input
                      id={'part-' + i}
                      {...register(`parts.${i}.partNumber`)}
                    />
                  </Field>
                  <Field
                    id={'qty-' + i}
                    label="Quantity"
                    error={errors.parts?.[i]?.quantity?.message}
                  >
                    <input
                      id={'qty-' + i}
                      type="number"
                      min={1}
                      {...register(`parts.${i}.quantity`, {
                        valueAsNumber: true,
                      })}
                    />
                  </Field>
                  <Field id={'notes-' + i} label="Part notes" wide>
                    <input
                      id={'notes-' + i}
                      {...register(`parts.${i}.notes`)}
                    />
                  </Field>
                  {list.fields.length > 1 && (
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => list.remove(i)}
                    >
                      <X size={15} />
                      Remove part {i + 1}
                    </button>
                  )}
                </div>
              </fieldset>
            ))}
            {list.fields.length < 30 && (
              <button
                className="button outline"
                type="button"
                onClick={() =>
                  list.append({ partNumber: '', quantity: 1, notes: '' })
                }
              >
                <Plus size={18} />
                Add a part
              </button>
            )}
          </>
        )}
        {step === 2 && (
          <div className="field-grid">
            <Field id="rfq-shipping" label="Shipping method">
              <select id="rfq-shipping" {...register('shipping')}>
                <Options items={shippingMethods} />
              </select>
            </Field>
            <Field id="rfq-urgency" label="Urgency">
              <select id="rfq-urgency" {...register('urgency')}>
                <Options items={urgencies} />
              </select>
            </Field>
            <Field id="rfq-port" label="Destination port / airport" wide>
              <input id="rfq-port" {...register('port')} />
            </Field>
          </div>
        )}
        {step === 3 && (
          <>
            <dl className="detail-meta">
              {[
                ['Contact', getValues('fullName')],
                ['Email', getValues('email')],
                ['Destination', getValues('country')],
                ['Shipping', getValues('shipping')],
                [
                  'Parts',
                  getValues('parts')
                    .filter((p) => p.partNumber)
                    .map((p) => p.partNumber + ' × ' + p.quantity)
                    .join(', ') || 'See attachments or part notes',
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <label
              className="drop"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault()
                updateFiles([...files, ...Array.from(event.dataTransfer.files)])
              }}
            >
              Attach BOM or parts list
              <input
                type="file"
                multiple
                accept={Object.keys(fileTypes)
                  .map((ext) => '.' + ext)
                  .join(',')}
                onChange={(event) => {
                  updateFiles([
                    ...files,
                    ...Array.from(event.target.files || []),
                  ])
                  event.currentTarget.value = ''
                }}
              />
              <small>
                Up to five files, 10 MB total. XLSX, XLS, CSV, PDF, JPG or PNG.
              </small>
            </label>
            {restoreNotice && <p>Reattach files after refreshing the page.</p>}
            {fileError && (
              <p className="field-error" role="alert">
                {fileError}
              </p>
            )}
            <ul>
              {files.map((file, i) => (
                <li key={i}>
                  {file.name}{' '}
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={'Remove ' + file.name}
                    onClick={() => updateFiles(files.filter((_, n) => i !== n))}
                  >
                    <X size={14} />
                  </button>
                </li>
              ))}
            </ul>
            <Field
              id="rfq-notes"
              label="Incoterm or delivery notes"
              error={errors.notes?.message}
            >
              <textarea id="rfq-notes" {...register('notes')} />
            </Field>
          </>
        )}
      </motion.div>
      <input
        ref={trap}
        hidden
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="form-actions">
        {step > 0 && (
          <button
            className="button outline"
            type="button"
            onClick={() => move(step - 1)}
          >
            Back
          </button>
        )}
        <button className="button primary" disabled={isSubmitting}>
          {isSubmitting
            ? 'Submitting…'
            : step < 3
              ? 'Continue'
              : 'Submit quote request'}{' '}
          <ArrowRight size={18} />
        </button>
      </div>
      {result.error && (
        <p className="form-status field-error" role="alert">
          {result.error}
        </p>
      )}
    </form>
  )
}
