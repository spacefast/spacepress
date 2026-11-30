import { collection, f } from "spacepress";
export const notes = collection({ title: f.text() });
export const posts = collection({ title: f.text(), topic: f.text() });
