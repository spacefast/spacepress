import type { Metadata } from 'next';
import { Bed } from '../../../components/bed';
import { beds } from '../../../lib/beds';
export function generateStaticParams() { return beds.map((bed) => ({ bed })); }
export async function generateMetadata({ params }: { params: Promise<{ bed: string }> }): Promise<Metadata> {
  const { bed } = await params;
  return { title: `Bed ${bed}`, metadataBase: new URL('https://garden.example'), alternates: { canonical: `/beds/${bed}` }, openGraph: { url: `/beds/${bed}`, title: bed } };
}
export default async function Page({ params }: { params: Promise<{ bed: string }> }) {
  const { bed } = await params;
  return <main><Bed note={`secret-${bed}`} /></main>;
}
