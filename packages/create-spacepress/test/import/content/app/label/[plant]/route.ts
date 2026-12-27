import { deflateSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { plantKeys } from '@/lib/plants';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return plantKeys.map((plant) => ({ plant }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ plant: string }> }) {
  const { plant } = await params;
  const file = readFileSync(path.join(process.cwd(), 'lib/plants.json'), 'utf8');
  return new Response(new Uint8Array(deflateSync(`${JSON.parse(file)[plant].name} label`)), { headers: { 'Content-Type': 'image/x-label', 'Cache-Control': 'public, max-age=86400' } });
}
