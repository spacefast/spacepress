import { useState } from "react";

export function Counter({ start }: { start: number }) {
  const [count, setCount] = useState(start);
  return <button id="count" onClick={() => setCount(count + 1)}>Count {count}</button>;
}
