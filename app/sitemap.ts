import { MetadataRoute } from 'next'
import { ARCHITECTURES } from '@/lib/architecture'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://iamsachindada.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...ARCHITECTURES.map((a) => ({
      url: `https://iamsachindada.com/architecture/${a.id}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ]
}
