import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest { return { name: 'Garden', start_url: '/', display: 'standalone' }; }
