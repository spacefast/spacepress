import type { Block, Token } from "./tree";
import { Inlines } from "./Inlines";

export function Blocks({ nodes }: { nodes: Block[] }): JSX.Element {
  return <>{nodes.map((node) => <BlockNode node={node} />)}</>;
}

function Line({ tokens }: { tokens: Token[] }) {
  return (
    <span className="line">
      {tokens.map((t) => <span style={{ "--l": t.light, "--d": t.dark }}>{t.text}</span>)}
    </span>
  );
}

function BlockNode({ node }: { node: Block }): JSX.Element {
  switch (node.type) {
    case "heading": {
      const text = <Inlines nodes={node.children} />;
      if (node.depth === 2) return <h2 id={node.id}>{text}</h2>;
      if (node.depth === 3) return <h3 id={node.id}>{text}</h3>;
      return <h4 id={node.id}>{text}</h4>;
    }
    case "paragraph":
      return <p><Inlines nodes={node.children} /></p>;
    case "list": {
      const items = node.items.map((item) => <li><Blocks nodes={item} /></li>);
      return node.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
    }
    case "table":
      return (
        <table>
          <thead><tr>{node.head.map((cell) => <th><Inlines nodes={cell} /></th>)}</tr></thead>
          <tbody>{node.rows.map((row) => <tr>{row.map((cell) => <td><Inlines nodes={cell} /></td>)}</tr>)}</tbody>
        </table>
      );
    case "blockquote":
      return <blockquote><Blocks nodes={node.children} /></blockquote>;
    case "rule":
      return <hr />;
    case "code":
      return (
        <figure className="code" data-lang={node.lang}>
          {node.title !== null && <figcaption>{node.title}</figcaption>}
          <pre><code>{node.lines.map((line) => <Line tokens={line} />)}</code></pre>
        </figure>
      );
    case "callout":
      return <aside className={`callout callout-${node.kind}`}><Blocks nodes={node.children} /></aside>;
    case "steps":
      return (
        <ol className="steps">
          {node.items.map((step) => <li><h3>{step.title}</h3><Blocks nodes={step.children} /></li>)}
        </ol>
      );
    case "tabs":
      return (
        <div className="tabs">
          {node.items.map((tab) => <section data-label={tab.label}><Blocks nodes={tab.children} /></section>)}
        </div>
      );
  }
}
