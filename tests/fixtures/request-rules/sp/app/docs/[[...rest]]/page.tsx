export default function Page({ params }: { params: { rest: string[] } }) {
  return <p>{`docs ${params.rest.join("|")}`}</p>;
}
