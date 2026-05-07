# MCP Usage Evidence

## Real MCP Discovery Performed

Date and time:

- `2026-05-07 04:15:51 CEST (+0200)`

Tools used:

- `list_mcp_resources`
- `list_mcp_resource_templates`

Raw result:

```json
{
  "resources": []
}
```

```json
{
  "resourceTemplates": []
}
```

## Interpretation

In this specific Codex environment, no MCP `resources` or `resourceTemplates` were published while the deliverable was being prepared.

This result matters for two reasons:

1. it confirms that the MCP layer was actually used,
2. it shows that the agent setup must remain portable even when a specific server is not connected yet.

## Recommended MCP Set For This Stack

For a real project in `Next.js/React/Fastify`, I would connect these MCP server categories:

1. `Repository and docs`
   For internal architecture, onboarding, and ADR documents.

2. `Git hosting`
   For PR context, issue workflow, and change history.

3. `Database schema and queries`
   For checking schemas, migrations, and API-change impact.

4. `Browser or Playwright`
   For UI verification, smoke scenarios, and quick regression checks.

5. `Framework and package docs`
   For working with `Next.js`, `React`, and `Fastify` documentation.

6. `Observability and logs`
   For production errors, request tracing, and incident debugging.

## Practical Local Variant

For a school project or a smaller team project, this is a reasonable local combination:

- filesystem server
- git server
- docs/context server
- browser or Playwright server
- optionally a GitHub server
- optionally a fetch server for supplemental documentation reading
