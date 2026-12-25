import { headers } from 'next/headers';
export async function visitor(): Promise<string> { return (await headers()).get('x-visitor') ?? 'nobody'; }
