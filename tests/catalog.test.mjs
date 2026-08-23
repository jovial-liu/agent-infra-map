import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const catalog = JSON.parse(
  await readFile(new URL('../app/catalog.json', import.meta.url), 'utf8'),
);

test('catalog entries are unique and runnable', () => {
  assert.ok(catalog.projects.length >= 21);
  assert.equal(new Set(catalog.projects.map(({ slug }) => slug)).size, catalog.projects.length);

  for (const project of catalog.projects) {
    assert.match(project.slug, /^[a-z][a-z0-9-]+$/);
    assert.match(project.repo, /^https:\/\/github\.com\/jovial-liu\//);
    assert.ok(project.command.length > 8);
    assert.ok(project.oneLiner.length > 20);
    assert.ok(project.artifact.length > 0);
    assert.ok(project.keywords.length >= 2);
  }
});

test('every recipe references cataloged projects', () => {
  const projects = new Set(catalog.projects.map(({ slug }) => slug));
  assert.ok(catalog.recipes.length >= 7);

  for (const recipe of catalog.recipes) {
    assert.ok(recipe.steps.length >= 2);
    for (const step of recipe.steps) assert.ok(projects.has(step.project), step.project);
  }
});
