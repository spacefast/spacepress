export default function Entry({ params }: { params: { id: string } }) {
  return <main><h1 className="entry">{params.id}</h1></main>;
}
