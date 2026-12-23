export const revalidate = 20;

export default function Short() {
  return <p>{String(Date.now())}</p>;
}
