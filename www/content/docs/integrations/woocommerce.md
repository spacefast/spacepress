---
uid: zr_9ea0ec70d2a7500a544d
title: WooCommerce Native Storefront
description: Configure WooCommerce stores, products, shipping zones, orders, and optimistic cart hooks in TypeScript.
order: 2
status: published
publishedAt: 2026-11-21T09:10:00.000Z
---
## Add a storefront

Run these commands from the [starter project](/docs/getting-started/installation).

```bash
npx spacepress add shop
npx spacepress check
npm run dev
```

Open `/shop` to see the sample products. Add a product and open `/cart` to check the quantity. The checkout page uses the WooCommerce Checkout block.

## Configure the store

Edit `sp/shop.ts` to set the currency, shipping zones, and payment methods. The example below limits sales and shipping to Poland. The compiler loads the file automatically.

```ts
import { store, product, productCategory, productTag, order } from "spacepress/commerce";

export const shop = store({
  currency: "EUR",
  country: "PL",
  sellTo: ["PL"],
  shipping: [
    {
      name: "Poland",
      countries: ["PL"],
      methods: [
        { type: "flatRate", title: "Courier", cost: "15.00" },
        { type: "freeShipping", title: "Free over 200", minimum: "200.00" },
      ],
    },
  ],
  payments: ["cod"],
});

export const products = product({ sync: "content/products/*.md" });
export const categories = productCategory({ sync: "content/product-categories/*.md" });
export const tags = productTag({ sync: "content/product-tags/*.md" });
export const orders = order();
```

Use [Markdown sync](/docs/integrations/markdown-sync) to bring edits to products, categories, and tags back into the project.

## Read the store's settings

`GET /wp-json/spacepress/v1/store` and the `<app>/store-get` ability return the settings as WooCommerce applies them (the `StoreInformation` type in `spacepress/commerce`). Anyone can read the currency, address, sale countries, checkout and cart URLs, shipping zones with the methods checkout can offer, and the payment gateways checkout offers. The gateway list includes gateways that a host or plugin adds after your `payments` list. A user who can manage WooCommerce also gets `email` (the sender name and address) and `stock` (the `low` and `out` thresholds for low stock and out of stock), and sees disabled shipping methods too, with `enabled: false`.

Each order carries `transactionId`, the payment's ID at the gateway, and `transactionUrl`, which links to the payment when the gateway's `view_transaction_url` template allows it. Both are null when absent. Administrators also see `totalSales` on each product, WooCommerce's count of units sold, and can filter and sort by it, for example `orderBy: { totalSales: "desc" }`. Other viewers don't receive it and can't filter or sort by it. Server-rendered pages read it like any other field, and a sale refreshes the cached pages that list the product.

## Optimistic cart updates in React

When a project exports `store()`, the client in `sp/_generated/client/` includes the cart: `createCartClient()` and `createCartStore()`. `spacepress build` also writes `commerce.ts`, `cart-store.ts` and `cart-react.ts` there, which export the same code. For React, import `createCartHooks` from `./sp/_generated/client/cart-react`. Call `createCartHooks(React)` to obtain `useCart()` and `useCartCount()` with optimistic item quantity updates and automatic rollback on failure.

If a token cart checkout succeeds and the cart refresh fails, `checkout()` still returns the order. The store sets `stale` until WooCommerce returns the current cart.

A checkout link can import a cart into an empty guest session or refresh an unedited copy of the same cart. Signed-in shoppers and guests with other items keep their existing carts.
