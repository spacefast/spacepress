export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return <main><p>{`blog ${(await params).slug}`}</p></main>; }
