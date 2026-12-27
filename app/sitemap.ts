import type { MetadataRoute } from 'next'
import { catalog } from '@/lib/content'
import { siteUrl } from '@/lib/site'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/about',
    '/lectures',
    '/problems',
    '/roadmap',
    '/sheets',
    ...catalog.lectures.map((l) => '/lectures/' + l.slug),
    ...catalog.problems.map((p) => '/problems/' + p.slug),
  ].map((path) => ({ url: new URL(path, siteUrl).href }))
}
