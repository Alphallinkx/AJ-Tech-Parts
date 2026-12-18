import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { s3Storage } from '@payloadcms/storage-s3'
import sharp from 'sharp'
import { collections, globals } from '@/cms/schema'

const baseDir = path.dirname(fileURLToPath(import.meta.url))
const env = process.env
export default buildConfig({
  admin: {
    user: 'users',
    theme: 'dark',
    importMap: { baseDir },
    meta: { titleSuffix: ' | AJ Tech Parts' },
    components: {
      graphics: {
        Icon: '@/components/logo#AdminIcon',
        Logo: '@/components/logo#AdminLogo',
      },
      beforeDashboard: ['@/components/admin-dashboard#AdminDashboard'],
    },
  },
  db: postgresAdapter({
    pool: { connectionString: env.DATABASE_URL },
    push: env.NODE_ENV !== 'production',
    migrationDir: path.resolve(baseDir, 'cms/migrations'),
  }),
  editor: lexicalEditor(),
  collections,
  globals,
  sharp,
  secret: env.PAYLOAD_SECRET || '',
  serverURL: env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  typescript: { outputFile: path.resolve(baseDir, 'payload-types.ts') },
  email:
    env.SMTP_HOST && env.SMTP_FROM
      ? nodemailerAdapter({
          defaultFromAddress: env.SMTP_FROM,
          defaultFromName: 'AJ Tech Parts',
          transportOptions: {
            host: env.SMTP_HOST,
            port: Number(env.SMTP_PORT || 587),
            secure: env.SMTP_PORT === '465',
            auth: env.SMTP_USER
              ? { user: env.SMTP_USER, pass: env.SMTP_PASSWORD }
              : undefined,
          },
        })
      : undefined,
  plugins: env.S3_BUCKET
    ? [
        s3Storage({
          bucket: env.S3_BUCKET,
          collections: { media: true, 'rfq-files': { prefix: 'rfq' } },
          config: {
            endpoint: env.S3_ENDPOINT,
            region: env.S3_REGION || 'auto',
            forcePathStyle: true,
            credentials: {
              accessKeyId: env.S3_ACCESS_KEY_ID || '',
              secretAccessKey: env.S3_SECRET_ACCESS_KEY || '',
            },
          },
        }),
      ]
    : [],
  jobs: {
    access: {
      run: ({ req }) =>
        req.user?.role === 'admin' ||
        Boolean(
          env.CRON_SECRET &&
          req.headers.get('authorization') === `Bearer ${env.CRON_SECRET}`,
        ),
    },
    autoRun: [{ cron: '* * * * *', queue: 'default' }],
  },
})
