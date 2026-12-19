// What a signed-out visitor sees in place of the check button and the checklist editor.

export function ReadOnlyCheck({ done }: { done: boolean }) {
  return (
    <span className={done ? "todo-check todo-check--done todo-check--readonly" : "todo-check todo-check--readonly"} aria-hidden="true">
      {done ? <span className="todo-check__mark">✓</span> : null}
    </span>
  );
}

export function ReadOnlyChecklist({
  items,
  done,
}: {
  items: { index: number; label: string; done: boolean }[];
  done: number;
}) {
  return (
    <section className="inspector__card checklist-card" aria-label="Subtask checklist">
      <div className="checklist-card__head">
        <span className="inspector__label">Checklist</span>
        <span className="checklist-card__count">
          {done}/{items.length}
        </span>
      </div>
      <ul className="checklist-list">
        {items.map((entry) => (
          <li key={entry.index} className={entry.done ? "checklist-item checklist-item--done" : "checklist-item"}>
            <span
              className={entry.done ? "todo-check todo-check--sm todo-check--done todo-check--readonly" : "todo-check todo-check--sm todo-check--readonly"}
              aria-hidden="true"
            >
              <span className="todo-check__mark">{entry.done ? "✓" : ""}</span>
            </span>
            <span className="checklist-item__label">{entry.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
