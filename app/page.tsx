'use client';

import { useMemo, useState } from 'react';
import catalog from './catalog.json';

const categories = [...new Set(catalog.projects.map((project) => project.category))].sort();
const sourceUrl = 'https://github.com/jovial-liu/awesome-agent-infra';

export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [copied, setCopied] = useState('');
  const projects = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return catalog.projects.filter((project) => {
      const text = [project.slug, project.category, project.oneLiner, project.artifact, ...project.keywords].join(' ').toLowerCase();
      return (category === 'all' || project.category === category) && (!needle || text.includes(needle));
    });
  }, [query, category]);

  async function copy(command: string, key: string) {
    await navigator.clipboard.writeText(command);
    setCopied(key);
    window.setTimeout(() => setCopied(''), 1400);
  }

  return <main>
    <div className="ambient ambient-one" aria-hidden="true" />
    <div className="ambient ambient-two" aria-hidden="true" />

    <nav className="nav shell" aria-label="Primary navigation">
      <a className="brand" href="#top" aria-label="Agent Infra Map home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span>agent infra <b>map</b></span></a>
      <div className="nav-links"><a href="#tools">Tools</a><a href="#recipes">Recipes</a><a className="github-link" href={sourceUrl} target="_blank" rel="noreferrer">GitHub <span>↗</span></a></div>
    </nav>

    <section className="hero shell" id="top">
      <div className="eyebrow"><span /> Local-first · no signup · portable artifacts</div>
      <h1>Small tools.<br /><em>Stronger agents.</em></h1>
      <p className="hero-copy">An opinionated map of focused open-source infrastructure for building, debugging, securing, testing, and handing off AI-agent workflows.</p>
      <div className="command-bar"><span className="prompt">$</span><code>npx github:jovial-liu/awesome-agent-infra#v1 find &quot;stale tests&quot;</code><button type="button" onClick={() => copy('npx --yes github:jovial-liu/awesome-agent-infra#v1 find "stale tests"', 'hero')} aria-label="Copy example command">{copied === 'hero' ? 'Copied' : 'Copy'}</button></div>
      <div className="metrics" aria-label="Catalog statistics"><div><strong>{catalog.projects.length}</strong><span>focused tools</span></div><div><strong>{categories.length}</strong><span>categories</span></div><div><strong>{catalog.recipes.length}</strong><span>proven workflows</span></div><div><strong>0</strong><span>accounts required</span></div></div>
    </section>

    <section className="tools-section shell" id="tools">
      <div className="section-heading"><div><span className="section-index">01 / TOOL INDEX</span><h2>Find the smallest tool<br />for the actual problem.</h2></div><p>Every entry runs from a terminal, keeps data local by default, and emits something another human or agent can inspect.</p></div>
      <div className="finder">
        <label className="search-field"><span aria-hidden="true">⌕</span><span className="sr-only">Search projects</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search: MCP, handoff, privacy, npm…" />{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">×</button>}</label>
        <div className="category-list" aria-label="Filter by category"><button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>All</button>{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </div>
      <p className="result-count" aria-live="polite">{projects.length} {projects.length === 1 ? 'tool' : 'tools'} shown</p>
      <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.slug}>
        <div className="card-top"><span className="card-number">{String(index + 1).padStart(2, '0')}</span><span className="category-tag">{project.category}</span></div>
        <h3>{project.slug}</h3><p>{project.oneLiner}</p><div className="artifact"><span>artifact</span>{project.artifact}</div>
        <div className="card-actions"><button type="button" onClick={() => copy(project.command, project.slug)}>{copied === project.slug ? 'Copied!' : 'Copy command'}</button><a href={project.repo} target="_blank" rel="noreferrer" aria-label={`Open ${project.slug} on GitHub`}>↗</a></div>
      </article>)}</div>
      {!projects.length && <div className="empty-state"><strong>No exact match.</strong><span>Try a broader word or reset the category.</span></div>}
    </section>

    <section className="recipe-section" id="recipes"><div className="shell">
      <div className="section-heading light"><div><span className="section-index">02 / RECIPES</span><h2>Use evidence<br />in the right order.</h2></div><p>Recipes connect narrow tools into repeatable release and review flows. Each step leaves a portable artifact behind.</p></div>
      <div className="recipe-list">{catalog.recipes.map((recipe, recipeIndex) => <article className="recipe" key={recipe.slug}>
        <header><span>R{String(recipeIndex + 1).padStart(2, '0')}</span><div><h3>{recipe.slug}</h3><p>{recipe.title}</p></div></header>
        <ol>{recipe.steps.map((step, index) => <li key={step.project}><span className="step-number">{index + 1}</span><div><a href={`https://github.com/jovial-liu/${step.project}`} target="_blank" rel="noreferrer">{step.project} ↗</a><p>{step.why}</p></div></li>)}</ol>
        <button type="button" onClick={() => copy(`npx --yes github:jovial-liu/awesome-agent-infra#v1 recipe ${recipe.slug}`, `recipe-${recipe.slug}`)}>{copied === `recipe-${recipe.slug}` ? 'Command copied' : 'Copy recipe command'}</button>
      </article>)}</div>
    </div></section>

    <section className="principles shell"><div><span className="section-index">03 / THE FILTER</span><h2>Opinionated<br />on purpose.</h2></div><ul>
      <li><strong>Local first</strong><span>No hidden upload, telemetry, or required account.</span></li><li><strong>Portable proof</strong><span>JSON, Markdown, HTML, SARIF, SVG, or patches.</span></li><li><strong>Small surface</strong><span>One command should reveal the core value.</span></li><li><strong>Honest boundaries</strong><span>Findings are evidence and prompts for review—not magic verdicts.</span></li>
    </ul></section>

    <footer><div className="shell footer-inner"><div><span className="brand footer-brand">agent infra <b>map</b></span><p>Built in public. MIT licensed.</p></div><a href={sourceUrl} target="_blank" rel="noreferrer">Explore the source on GitHub <span>↗</span></a></div></footer>
  </main>;
}
