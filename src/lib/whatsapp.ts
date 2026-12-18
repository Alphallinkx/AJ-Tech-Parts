export function whatsapp(
  number: string | undefined,
  template: string,
  variables: Record<string, string> = {},
) {
  const digits = number?.replace(/\D/g, '')
  if (!digits || !/^[1-9]\d{6,14}$/.test(digits)) return '/contact'
  const message = template.replace(
    /\{(\w+)\}/g,
    (match, key: string) => variables[key] ?? match,
  )
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
