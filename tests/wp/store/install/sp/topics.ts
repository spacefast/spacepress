// A taxonomy with a URL pattern (`permalinks.topics` in spacepress.config.ts): its rule is registered
// on every boot and flushed by initialize, like a kind's.
import { taxonomy } from "spacepress";

export const topics = taxonomy({});
