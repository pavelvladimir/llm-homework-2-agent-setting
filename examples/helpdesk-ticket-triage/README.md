# Full-Stack Scenario: Helpdesk Ticket Triage

This is a recommended realistic scenario for a project where `Codex` and `Claude Code` help with development across `Next.js`, `React`, and `Fastify`.

## Real-World Problem

A public form creates a support ticket, and an internal admin interface then filters tickets, changes their status, and adds internal notes.

This is a strong use case because it combines:

- a public `Next.js/React` form,
- an internal admin list and detail view,
- a `Fastify` API with validation and auth,
- shared types between frontend and backend,
- room for an e2e test.

## What The System Should Support

- `POST /api/tickets` creates a ticket from the public form
- `GET /api/tickets` returns a list with `status`, `priority`, and `q` filters
- `GET /api/tickets/:id` returns a ticket detail and timeline
- `PATCH /api/tickets/:id` changes status, priority, or assignee
- `POST /api/tickets/:id/notes` adds an internal note

## Recommended Structure

```text
apps/
  web/
    app/
      page.tsx
      admin/tickets/page.tsx
      admin/tickets/[id]/page.tsx
    components/
      ticket-form.tsx
      ticket-table.tsx
      ticket-detail.tsx
    lib/api.ts

  api/
    src/
      app.ts
      server.ts
      plugins/
        env.ts
        db.ts
        auth.ts
      routes/
        health.ts
        tickets.ts
        ticket-notes.ts
      modules/tickets/
        ticket.schema.ts
        ticket.service.ts
        ticket.repository.ts

packages/
  shared/
    src/tickets.ts

tests/
  e2e/ticket-flow.spec.ts
```

## How The Agents Split The Work

### Claude Code

- clarifies the contract between web and API
- decides what should be a shared type versus a local implementation detail
- proposes the admin-page flow, error states, and testing strategy

### Codex

- implements the concrete files
- writes out route handlers, components, and the service layer
- adds tests and verifies the flow

## Where MCP Helps

- repository/docs MCP for orientation in the monorepo
- docs MCP for framework verification
- browser or Playwright MCP for the e2e flow
- database/logs MCP for debugging

## Why This Scenario Is Strong

This is not toy CRUD. It is small enough for an assignment, but realistic enough to show:

- work with shared types,
- coordination between UI and API,
- validation and auth,
- filtering, detail, and update flows,
- practical multi-agent collaboration.
