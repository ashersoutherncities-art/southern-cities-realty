import type { MetadataRoute } from 'next'
import { articles } from './blog/articles'
import { NEIGHBORHOODS } from './neighborhoods/data'
import { REGIONS } from './neighborhoods/regions'

const origin = 'https://southerncitiesrealty.com'

// Only public pages that are intended to be discoverable.
const pages = [
  '/', '/about', '/blog', '/contact', '/investors', '/listings',
  '/neighborhoods', '/privacy', '/reviews', '/sell', '/services',
  '/terms', '/tools', '/blog/home-value-estimate-appraisal-inspection',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    ...pages,
    ...articles.map(({ slug }) => '/blog/' + slug),
    ...[...REGIONS, ...NEIGHBORHOODS].map(({ slug }) => '/neighborhoods/' + slug),
  ])
  return Array.from(paths, (path) => ({ url: new URL(path, origin).href }))
}
