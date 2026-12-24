export const editable = true;
function Tag({ children }: { children: string }) { return children === "sale" ? <b>-</b> : <p>{children}</p>; }
export function Tags() {
  return <div>
    <Tag>Tag text 0</Tag>
    <Tag>Tag text 1</Tag>
    <Tag>Tag text 2</Tag>
    <Tag>Tag text 3</Tag>
    <Tag>Tag text 4</Tag>
    <Tag>sale</Tag>
    <Tag>Tag text 6</Tag>
    <Tag>Tag text 7</Tag>
    <Tag>Tag text 8</Tag>
    <Tag>Tag text 9</Tag>
    <Tag>Tag text 10</Tag>
    <Tag>Tag text 11</Tag>
    <Tag>Tag text 12</Tag>
    <Tag>Tag text 13</Tag>
    <Tag>Tag text 14</Tag>
    <Tag>sale</Tag>
    <Tag>Tag text 16</Tag>
    <Tag>Tag text 17</Tag>
    <Tag>Tag text 18</Tag>
    <Tag>Tag text 19</Tag>
  </div>;
}
