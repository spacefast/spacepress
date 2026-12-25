import type { MetadataRoute } from 'next';
import { beds } from '../lib/beds';
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://garden.example/', lastModified: new Date('2026-01-02'), changeFrequency: 'weekly', priority: 1 }, ...beds.map((bed) => ({ url: `https://garden.example/beds/${bed}`, lastModified: '2026-01-03', priority: 0.5, alternates: { languages: { de: `https://garden.example/de/${bed}` } } }))];
}
