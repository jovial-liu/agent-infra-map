# Agent Infra Map

Interactive website for [awesome-agent-infra](https://github.com/jovial-liu/awesome-agent-infra): 19 focused, local-first tools and five reproducible workflows for building, debugging, securing, testing, and handing off AI-agent systems.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Verify

```bash
npm run check
```

The check runs catalog contract tests, ESLint, TypeScript, and the production build.

## Catalog source

`app/catalog.json` is a deployment snapshot of the machine-readable catalog maintained in `awesome-agent-infra`. Update the snapshot whenever the upstream catalog changes.

## License

MIT
