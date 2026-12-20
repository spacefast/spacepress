// An icon from the bundled Lucide set (icons.css), drawn as a CSS mask so it takes the text color
// and needs no script. An unknown name renders nothing.
import "../icons.css";
import { ICON_NAMES } from "../icons";

export function Icon({ name, size = 16, label }: { name: string; size?: number; label?: string }) {
  if (!hasIcon(name)) return null;
  return (
    <span
      className={`sd-icon sd-i-${name}`}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : "true"}
      style={{ "--sd-icon-size": `${size}px` }}
    />
  );
}

/** Whether the bundled set has an icon by this name. */
export function hasIcon(name: string): boolean {
  return ICON_NAMES.includes(name);
}
