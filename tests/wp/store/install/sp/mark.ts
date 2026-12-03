import { update_option, wp } from "spacepress/server/wp";

// A compiled WordPress hook that writes: the store lane checks it never runs while a candidate is
// inspected, and runs on an initialized build's requests.
export const mark = wp.action("init", () => {
  update_option("installlane_hook_ran", "yes");
});
