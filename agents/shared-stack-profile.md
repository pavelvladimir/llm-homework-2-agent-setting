# Shared Stack Profile

This profile is shared by both `Codex` and `Claude Code`. It does not focus on the syntax of a single tool; instead it defines roles, inputs, outputs, and guardrails that can transfer across agent environments.

## 1. Goal

The agents are meant to help with development in this stack:

- `Next.js`
- `React`
- `Fastify`
- `TypeScript`

The outcome should be practical:

- faster feature implementation,
- safer review,
- fewer regressions between UI and API,
- more consistent work with documentation, logs, and contracts.

## 2. Shared Inputs

Both agents typically work with these inputs:

- the repository and its current structure,
- a feature request or bug report,
- outputs from `MCP servers`,
- local or system `skills`,
- supporting outputs from `subagents`.

## 3. Recommended MCP Server Categories

For this stack, these MCP server categories make the most sense:

1. `Repository and docs`
   Useful for repository architecture, internal documentation, and onboarding.

2. `Git hosting`
   Useful for pull requests, review context, issue tracking, and change history.

3. `Database schema and queries`
   Useful for validating schemas, migrations, test data, and API impact.

4. `Browser or Playwright`
   Useful for verifying UI flows in a `Next.js/React` application.

5. `Framework and package docs`
   Useful for quickly verifying recommended practices, especially for `Next.js`, `React`, and `Fastify`.

6. `Observability and logs`
   Useful for production errors, request tracing, and regression debugging.

## 4. Skills

For this stack, two layers of skills are especially useful:

- a system skill for creating or updating specialized workflows,
- a framework-oriented skill for `Next.js/React`,
- a local skill tied directly to this type of deliverable or project.

This deliverable used:

- `skill-creator`
- `vercel-react-best-practices`
- local skill `skills/next-react-fastify-stack/SKILL.md`

## 5. Subagent Strategy

Subagents should help with tasks that are not ideal to do on the main path:

- independent role-splitting proposals,
- risk validation before a refactor,
- API contract proposals between `Next.js` and `Fastify`,
- a fast second pass during review or migration.

In practice, this simple rule works well:

- `Claude Code` more often uses subagents for exploration and task decomposition,
- `Codex` more often uses subagents for independent checks or side exploration.

## 6. Shared Workflow

1. Clarify the task and the boundaries of the change.
2. Use `MCP` to verify docs, contracts, or logs when relevant.
3. Choose an appropriate `skill`.
4. If the change is larger, delegate side exploration to a subagent.
5. Prepare the implementation or review.
6. Verify the result with a test, diff, or scenario.

## 7. Actual MCP State In This Run

Real discovery was performed in this Codex environment:

- `list_mcp_resources` -> `[]`
- `list_mcp_resource_templates` -> `[]`

That means no published resources or templates were available at the time of preparation. This empty state is documented in `evidence/mcp-usage.md`.
