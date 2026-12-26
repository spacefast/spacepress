import { f, mutation, query, table } from "spacepress";
import { agent } from "spacepress/agents";
import instructions from "./instructions.md?raw";
import { HttpError } from "spacepress/server";

// Each signed-in shopper starts with the same sample shipment and their own follow-up state.
export const orderFlags = table({
  ownerId: f.integer(),
  orderId: f.integer(),
  flagged: f.boolean(),
}, {
  agents: false,
  access: { read: "system", create: "system", update: "system", delete: "system" },
}).index(["ownerId", "orderId"], { unique: true });

const order = { orderId: f.integer().min(7).max(7) };

export const findOrder = query({
  access: "authenticated",
  input: order,
}, async ({ db, user }, { orderId }) => {
  if (!user) throw new HttpError(401, "unauthenticated", "Sign in to check an order.");
  const flag = await db.system.orderFlags.get({ ownerId: user.id, orderId });
  return { orderId, status: "Order 7 left the warehouse on Tuesday.", flagged: flag?.flagged ?? false };
});

export const flagOrder = mutation({
  access: "authenticated",
  input: { ...order, flagged: f.boolean().default(true) },
  destructive: true,
  idempotent: true,
}, async ({ db, user }, { orderId, flagged }) => {
  if (!user) throw new HttpError(401, "unauthenticated", "Sign in to change an order.");
  const existing = await db.system.orderFlags.get({ ownerId: user.id, orderId });
  if (!existing && flagged) {
    await db.system.orderFlags.create({ ownerId: user.id, orderId, flagged });
  } else if (existing && existing.flagged !== flagged) {
    await db.system.orderFlags.update(existing.id, { flagged });
  }
  return { orderId, flagged };
});

export const support = agent({
  instructions,
  tools: [findOrder, flagOrder],
  access: "authenticated",
  maxSteps: 6,
});
