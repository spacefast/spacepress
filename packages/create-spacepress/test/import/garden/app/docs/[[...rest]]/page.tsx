export default async function Page({ params }: { params: Promise<{ rest?: string[] }> }) { const { rest } = await params; return <main><p>{`docs ${rest ? rest.join('|') : 'none'}`}</p></main>; }
