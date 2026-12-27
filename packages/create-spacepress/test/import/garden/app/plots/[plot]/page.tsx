import { redirect } from 'next/navigation';
export default async function Page({ params }: { params: Promise<{ plot: string }> }) {
  const { plot } = await params;
  if (plot === 'old') redirect('/open');
  return <main><p>{`raw=${plot} name=${decodeURIComponent(plot)}`}</p></main>;
}
