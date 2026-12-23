import type { WooCartClient, WooTokenCartClient } from "./commerce.ts";
import { createCartStore, type WooCartActions, type WooCartState, type WooTokenCartActions } from "./cart-store.ts";

/** The part of React the cart's hooks use. */
interface CartReact {
  useSyncExternalStore<S>(subscribe: (onChange: () => void) => () => void, getSnapshot: () => S, getServerSnapshot?: () => S): S;
}

export interface CartHooks<Actions extends WooCartActions = WooCartActions> {
  /** The current cart, its request state, and the actions for this cart client. */
  useCart(): WooCartState & Actions;
  /** The optimistic item count. Undefined while the first cart loads. */
  useCartCount(): number | undefined;
}

/** Give the hooks your app's React 18+ and, optionally, its Woo cart client. A token client's hooks also place the order. */
export function createCartHooks(React: CartReact, client: WooTokenCartClient): CartHooks<WooTokenCartActions>;
export function createCartHooks(React: CartReact, client?: WooCartClient): CartHooks;
export function createCartHooks(React: CartReact, client?: WooCartClient): CartHooks {
  const store = createCartStore(client);
  const count = () => store.snapshot().cart?.itemsCount;
  return {
    useCart() {
      const state = React.useSyncExternalStore(store.subscribe, store.snapshot, store.serverSnapshot);
      return { ...state, ...store.actions };
    },
    useCartCount() {
      return React.useSyncExternalStore(store.subscribe, count, () => undefined);
    },
  };
}
