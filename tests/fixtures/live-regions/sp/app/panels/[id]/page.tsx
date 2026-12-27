export default function Entry({ params }: { params: { id: string } }) {
  return <h1 className="entry">{params.id}</h1>;
}
