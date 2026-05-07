---
name: next-react-fastify-stack
description: Use when implementing or reviewing a Next.js, React, or Fastify task that should rely on MCP context, framework-specific guardrails, and subagent-assisted planning without plugins or marketplace.
---

# Next React Fastify Stack

Use this skill when the task falls into one of these areas:

- a `Next.js` page, route handler, or server action
- a `React` component or interaction
- a `Fastify` route, schema, or service layer
- a full-stack change that connects UI and API

## Workflow

1. Decide whether the task is primarily `frontend`, `backend`, or `cross-stack`.
2. If the decision depends on documentation, production data, or a contract, use `MCP`.
3. For `Next.js/React`, follow server-first and performance-oriented decisions.
4. For `Fastify`, follow a schema-first approach, keep handlers thin, and keep business logic outside routes.
5. If the task is broader or riskier, use a `subagent` for side exploration or a second check.
6. At the end, always state what changed, how the solution was verified, and where risk remains.

## Guardrails

- Do not invent MCP data that does not exist.
- Do not use `plugins` or `marketplace`.
- In `Next.js`, do not move data fetching to the client just because it feels easier.
- In `Fastify`, do not mix validation, auth, and business logic into one long handler.
- If a second perspective is needed, delegate a narrowly scoped task to a subagent.

## Framework notes

### Next.js and React

- Prefer server-first data flow.
- Run independent async work in parallel.
- For client interactions, use `startTransition` or `useDeferredValue` when it improves responsiveness.
- Do not add unnecessarily complex client state where URL state or server rendering is enough.

### Fastify

- Keep validation in the schema layer.
- The route handler should orchestrate, not contain business logic.
- The service layer should do the real work.
- Think about auth, rate limiting, idempotency, and HTTP error mapping.
