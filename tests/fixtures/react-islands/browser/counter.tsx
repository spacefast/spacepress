// The island: React state around the same view the page printed, hydrated in place. Motion is an
// npm dependency of the project, bundled by Vite.
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { CounterView, type CounterViewProps } from "../sp/components/Counter.view";

const root = document.getElementById("counter")!;

function Counter(initial: CounterViewProps) {
  const [count, setCount] = useState(initial.count);
  // The view has no handlers (PHP prints it), so the island listens on its container.
  useEffect(() => {
    const click = (event: Event) => {
      if ((event.target as HTMLElement).closest(".counter-button")) setCount((n) => n + 1);
    };
    root.addEventListener("click", click);
    return () => root.removeEventListener("click", click);
  }, []);
  return (
    <>
      <CounterView {...initial} count={count} />
      {count > initial.count && (
        <motion.p className="added" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Added {count - initial.count}
        </motion.p>
      )}
    </>
  );
}

const props = JSON.parse(root.dataset.props!) as CounterViewProps;
const recoverable: string[] = [];
(window as unknown as { __recoverable: string[] }).__recoverable = recoverable;
hydrateRoot(root, <Counter {...props} />, {
  onRecoverableError: (error) => recoverable.push(String(error)),
});
