# Coding Agent Setup For Next.js, React, and Fastify

This directory contains a fresh deliverable built from scratch for two coding agents:

- `Codex`
- `Claude Code`

The goal is simple: design a portable agent setup for everyday development in `Next.js`, `React`, and `Fastify`, clearly use `MCP`, `skills`, and `subagents`, and avoid `plugins` and `marketplace`.

## What Is Included

- `agents/shared-stack-profile.md` - shared rules and workflow for both agents
- `agents/codex.md` - recommended profile for Codex
- `agents/claude-code.md` - recommended profile for Claude Code
- `config/agent-matrix.yaml` - structured matrix of roles, capabilities, and rules
- `skills/next-react-fastify-stack/SKILL.md` - local skill for this type of work
- `examples/helpdesk-ticket-triage/` - realistic full-stack scenario across Next.js and Fastify
- `examples/nextjs-product-search/` - concrete Next.js/React example
- `examples/fastify-orders-api/` - concrete Fastify example
- `evidence/mcp-usage.md` - proof of real MCP discovery plus a recommended MCP set
- `evidence/skills-usage.md` - evidence of the skills that were used
- `evidence/subagents.md` - evidence of subagent usage

## How The Work Is Split

- `Claude Code` is configured primarily as an analytical and coordination agent.
- `Codex` is configured primarily as an implementation and verification agent.

That means:

- `Claude Code` helps clarify direction, risks, feature boundaries, and review criteria.
- `Codex` makes concrete repository changes, adds tests, and verifies outcomes.

## What Was Actually Used During Preparation

- `list_mcp_resources`
- `list_mcp_resource_templates`
- skill `skill-creator`
- skill `vercel-react-best-practices`
- one `explorer` subagent with the nickname `Pasteur`
- one `explorer` subagent with the nickname `Dalton`

## Deliberate Constraint

The global environment may contain other features, but this solution is intentionally built without `plugins` and without `marketplace`.
