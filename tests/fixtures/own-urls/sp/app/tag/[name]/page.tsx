export default function Page({ params }: { params: { name: string } }) { return <p>{`our tag ${params.name}`}</p>; }
