export function Label({ text }: { text: string }) {
  return <p className="about">{text}</p>;
}

/** A date without its month and day: PHP takes them from today, which only the render can tell. */
export function stamp(text: string) {
  return new Date(text).toISOString();
}
