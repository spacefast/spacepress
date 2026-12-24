import { extend, f } from "spacepress";

export const posts = extend("posts", {
  fields: { note: f.text().optional() },
  access: { read: () => ({ title: { ne: "Not yet" } }) },
});
