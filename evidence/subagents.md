# Subagent Evidence

## Subagent Used

- type: `explorer`
- nickname: `Pasteur`

## Subagent Task

The subagent was asked to propose:

- a practical deliverable structure,
- a vendor-neutral description of the setup,
- a role split between `Codex` and `Claude Code`.

## What It Returned

The subagent recommended building the deliverable around these blocks:

- goal and scope,
- agent design principles,
- `Codex` vs `Claude Code` comparison,
- practical workflow,
- collaboration rules,
- constraints and deliberate choices.

The most valuable part of its output was this role-split logic:

- `Claude Code` proposes and reviews
- `Codex` implements and verifies

That proposal was carried into the final document structure.

## Second Subagent Used

- type: `explorer`
- nickname: `Dalton`

## What It Worked On

This subagent was given a side task to propose:

- a believable real-world full-stack scenario,
- a suitable file layout across `Next.js` and `Fastify`,
- a practical set of MCP server categories for this stack.

## What Was Reflected In The Output

Its output led to the `helpdesk ticket intake + admin triage` scenario, stored in `examples/helpdesk-ticket-triage/README.md`.

It also helped confirm that this stack benefits from combining:

- repository/filesystem context,
- git or GitHub context,
- documentation MCP,
- browser-testing MCP,
- and optionally a fetch server as a supplement.
