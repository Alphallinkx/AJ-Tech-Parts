import config from '@payload-config'
import { cmsEnabled } from '@/lib/cms-environment'
import '@payloadcms/next/css'
import {
  REST_GET,
  REST_POST,
  REST_PATCH,
  REST_PUT,
  REST_DELETE,
  REST_OPTIONS,
} from '@payloadcms/next/routes'
type RestHandler = ReturnType<typeof REST_GET>

function whenConfigured(handler: RestHandler): RestHandler {
  return async (request, args) => {
    if (!cmsEnabled) {
      return Response.json(
        { errors: [{ message: 'The catalog CMS is not configured.' }] },
        { status: 503, headers: { 'Cache-Control': 'no-store' } },
      )
    }
    return handler(request, args)
  }
}

export const GET = whenConfigured(REST_GET(config))
export const POST = whenConfigured(REST_POST(config))
export const PATCH = whenConfigured(REST_PATCH(config))
export const PUT = whenConfigured(REST_PUT(config))
export const DELETE = whenConfigured(REST_DELETE(config))
export const OPTIONS = whenConfigured(REST_OPTIONS(config))
