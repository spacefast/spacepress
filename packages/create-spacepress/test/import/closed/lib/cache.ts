// Newer engines have getOrInsert, and this asks first.
export function remember(cache: any, key: string, value: any) {
  return typeof cache.getOrInsert === 'function' ? cache.getOrInsert(key, value) : (cache.set(key, value), value);
}
