export const editable = true;
const SIGNS: Record<string, { count: number }> = { Comet: { count: 7 } };
export function Sign({ label }: { label: string }) { return <i>{SIGNS[label]!.count}</i>; }
