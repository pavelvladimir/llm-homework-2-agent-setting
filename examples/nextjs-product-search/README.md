# Next.js Example: Product Search

## Real-World Problem

We have a catalog page in a `Next.js App Router` application and we want:

- a server-rendered initial load,
- fast filtering through a query parameter,
- no unnecessary fetch waterfall,
- a lightweight client interaction for search.

## What This Shows About The Agent

This example shows that the agent:

- keeps data on the server when possible,
- runs independent requests in parallel,
- uses `startTransition` and `useDeferredValue` for smoother UX,
- separates route-level rendering from client interaction.

## Suitable Prompt

```text
In a Next.js App Router application, build the /products page.
I want a server-rendered product list, a search query stored in the URL,
parallel loading of products and facets, and a lightweight client search component.
Use a solution that stays readable and does not move data fetching to the client unnecessarily.
```

## Files

- `app/products/page.tsx`
- `app/products/product-search.tsx`
- `lib/get-products.ts`
