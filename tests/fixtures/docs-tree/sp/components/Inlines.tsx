import type { Inline } from "./tree";

export function Inlines({ nodes }: { nodes: Inline[] }): JSX.Element {
  return <>{nodes.map((node) => <InlineNode node={node} />)}</>;
}

function InlineNode({ node }: { node: Inline }): JSX.Element {
  switch (node.type) {
    case "text":
      return <>{node.value}</>;
    case "strong":
      return <strong><Inlines nodes={node.children} /></strong>;
    case "emphasis":
      return <em><Inlines nodes={node.children} /></em>;
    case "code":
      return <code className="inline-code">{node.value}</code>;
    case "link":
      return <a href={node.href} className="link"><Inlines nodes={node.children} /></a>;
    case "kbd":
      return <kbd>{node.value}</kbd>;
    case "break":
      return <br />;
    case "image":
      return <img src={node.src} alt={node.alt} />;
  }
}
