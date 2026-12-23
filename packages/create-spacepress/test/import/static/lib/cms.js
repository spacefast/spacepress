const KEY = process.env.CMS_KEY;

export async function get(path) {
  const res = await fetch(`${process.env.CMS_URL}${path}`, { headers: { authorization: `Bearer ${KEY}` } });
  if (!res.ok) throw new Error(`The CMS answered ${res.status}`);
  return await res.json();
}
