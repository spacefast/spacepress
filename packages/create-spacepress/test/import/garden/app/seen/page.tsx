import { cookies, headers } from 'next/headers';
import { visitor } from '../../lib/visitor';
export default async function Page() {
  const jar = await cookies();
  const list = await headers();
  return <main><p>{`theme=${list.get('x-theme')} seed=${jar.get('seed')?.value} pass=${jar.has('pass')} ip=${await visitor()}`}</p></main>;
}
