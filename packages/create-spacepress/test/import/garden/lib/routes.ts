export const lightRoutes = ['/open', '/plots/[plot]'];
export const matches = (pathname: string) => (route: string): boolean => {
  const [a, b] = [pathname.split('/'), route.split('/')];
  return a.length === b.length && b.every((part, i) => part.startsWith('[') ? Boolean(a[i]) : part === a[i]);
};
