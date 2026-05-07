# Fastify Example: Orders API

## Real-World Problem

We have a `Fastify` API and need an endpoint for creating an order:

- schema-first request validation,
- a thin route handler,
- business logic in the service layer,
- room for auth or idempotency.

## What This Shows About The Agent

This example shows that the agent:

- separates schema, handler, and service,
- keeps validation at the API boundary,
- can design a route plugin clearly and without unnecessary magic,
- thinks about production needs like `idempotency-key`.

## Suitable Prompt

```text
In a Fastify project, add POST /orders.
I want schema-first validation, a required idempotency-key header,
a thin route handler, and a service layer for order creation.
Prepare it so auth and additional observability can be added easily.
```

## Files

- `src/modules/orders/orders.schema.ts`
- `src/modules/orders/orders.route.ts`
- `src/modules/orders/orders.service.ts`
