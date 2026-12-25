export default function Page({ params }: { params: { plot: string } }) { return <p>{`plot ${params.plot}`}</p>; }
