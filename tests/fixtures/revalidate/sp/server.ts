import { get_current_user_id, wp } from "spacepress/server/wp";
import { note } from "./components/load.js";

// Runs before any page, in the module the loaders are in.
export const early = wp.action("init", () => {
  note(`user ${get_current_user_id()}`);
});
