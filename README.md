# Agent Infra Map

![Agent Infra Map — 22 local-first tools and 8 proven workflows](./public/og.png)

An interactive map of focused open-source infrastructure for AI-agent workflows. Search 22 local-first tools, filter by the problem you are solving, copy a runnable command, or follow one of eight evidence-producing recipes.

[Open the interactive map](https://jovial-liu.github.io/agent-infra-map/) · [Browse the canonical catalog](https://github.com/jovial-liu/awesome-agent-infra) · [Report a catalog gap](https://github.com/jovial-liu/agent-infra-map/issues/new)

## Why this exists

Agent tooling is noisy. The useful unit is often not another platform—it is a small command that answers one question and leaves behind an artifact a human or another agent can inspect.

Agent Infra Map makes those tools discoverable without analytics, accounts, or a hidden backend.

## Features

- Instant full-text search across names, problems, artifacts, and keywords
- Category filters generated from the catalog rather than hard-coded UI
- Copy-ready commands for every project and workflow
- Eight ordered recipes for release safety, MCP development, run review, handoffs, privacy, CLI maintenance, GitHub CI trust, and worktree proof
- Responsive, keyboard-friendly interface with reduced-motion support
- Social preview metadata and an original Open Graph image
- Contract tests that reject broken recipes and malformed catalog entries

## Run locally

Requires Node.js 22.13 or newer.

```bash
git clone https://github.com/jovial-liu/agent-infra-map.git
cd agent-infra-map
npm install
npm run dev
```

Open <http://localhost:3000>.

## Verify

```bash
npm run check
npm audit --omit=dev
```

The quality gate runs catalog contract tests, ESLint, TypeScript, and a production vinext build. Runtime dependencies currently audit with zero known vulnerabilities.

## Catalog source

`app/catalog.json` is a deployment snapshot of the machine-readable catalog maintained in [awesome-agent-infra](https://github.com/jovial-liu/awesome-agent-infra/blob/main/catalog.json).

Refresh it with:

```bash
npm run sync-catalog
npm test
```

The sync command validates the upstream shape before replacing the local snapshot.

## Project layout

```text
app/page.tsx          search, filters, cards, and recipes
app/catalog.json      deployable catalog snapshot
app/globals.css       responsive editorial UI
tests/                catalog contract tests
public/og.png         social preview artwork
```

## Contributing

Catalog additions belong in [awesome-agent-infra](https://github.com/jovial-liu/awesome-agent-infra). Interface, accessibility, and deployment improvements are welcome here; see [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT
