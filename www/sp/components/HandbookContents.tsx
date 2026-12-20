import type { HandbookSection } from "../data/handbook-sections";
import { HandbookToc } from "./HandbookToc";

export function HandbookContents({ sections }: { sections: Pick<HandbookSection, "id" | "num" | "title">[] }) {
  const firstId = sections[0]?.id ?? "";

  return (
    <HandbookToc>
      <p className="sp-toc-title">In this handbook</p>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={firstId === section.id ? "location" : undefined}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", opacity: 0.7 }}>{section.num}</span>
              <span>{section.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </HandbookToc>
  );
}
