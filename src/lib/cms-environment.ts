export const missingCmsVariables = ['DATABASE_URL', 'PAYLOAD_SECRET'].filter(
  (name) => !process.env[name]?.trim(),
)

export const cmsEnabled = missingCmsVariables.length === 0
