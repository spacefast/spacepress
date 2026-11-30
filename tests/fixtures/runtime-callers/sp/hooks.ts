import { wp } from "spacepress/server/wp";

// ctx.user is the signed-in WordPress user.
export const who = wp.filter("excerpt_more", ({ user }, more: string): string => (user === null ? "guest" : user.name));
