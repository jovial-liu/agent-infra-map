import { writeFile } from 'node:fs/promises';

const source = 'https://raw.githubusercontent.com/jovial-liu/awesome-agent-infra/main/catalog.json';
const target = new URL('../app/catalog.json', import.meta.url);
const response = await fetch(source, { headers: { accept: 'application/json' } });

if (!response.ok) throw new Error(`Catalog download failed: HTTP ${response.status}`);

const catalog = await response.json();
if (!Array.isArray(catalog.projects) || !Array.isArray(catalog.recipes)) {
  throw new Error('Catalog must contain projects and recipes arrays');
}
if (catalog.projects.length < 20 || catalog.recipes.length < 6) {
  throw new Error('Catalog is unexpectedly smaller than the deployed baseline');
}

await writeFile(target, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
console.log(`Synced ${catalog.projects.length} projects and ${catalog.recipes.length} recipes.`);
