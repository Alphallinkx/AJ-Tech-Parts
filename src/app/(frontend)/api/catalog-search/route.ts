import { search } from '@/lib/payload'
export async function GET(request: Request) {
  const q =
    new URL(request.url).searchParams.get('q')?.trim().slice(0, 100) || ''
  const result = await search(q, 6)
  return Response.json({
    products: result.products.map(({ name, slug, partNumber }) => ({
      name,
      slug,
      partNumber,
    })),
    categories: result.categories
      .slice(0, 6)
      .map(({ name, slug }) => ({ name, slug })),
    machines: result.machines
      .slice(0, 6)
      .map(({ name, slug }) => ({ name, slug })),
    guides: result.guides.slice(0, 6).map(({ name, slug }) => ({ name, slug })),
  })
}
