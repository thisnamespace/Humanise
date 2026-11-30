// Checks that the skill is well formed and that the README's claims about it
// are still true.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const skill = read('skills/humanise/SKILL.md');
const readme = read('README.md');

test('SKILL.md starts with a name and a description an agent can load', () => {
  const front = skill.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
  const name = front.match(/^name:\s*"?([^"\n]+)"?\s*$/m)?.[1];
  const description = front.match(/^description:\s*(.+)$/m)?.[1] ?? '';
  assert.equal(name, 'humanise');
  assert.ok(description.length > 0, 'it has a description');
  assert.ok(description.length <= 1024, 'the description fits the 1024 character limit');
});

test('the skill folder holds SKILL.md and nothing else, so there is no code to run', () => {
  assert.deepEqual(fs.readdirSync(path.join(root, 'skills', 'humanise')), ['SKILL.md']);
});

test('the README counts the families the skill lists', () => {
  const catches = skill.split('## What to catch')[1].split('\n## ')[0];
  const families = catches.match(/^\*\*[^*]+\*\*$/gm) ?? [];
  const claimed = Number(readme.match(/names (\d+) families/)?.[1]);
  assert.equal(claimed, families.length);
});

test('the documents here follow the rule on em dashes', () => {
  for (const file of ['README.md', 'AGENTS.md', 'skills/humanise/SKILL.md']) {
    const text = read(file).replace(/no em dashes/g, '');
    assert.ok(!text.includes('—'), `${file} has an em dash`);
  }
});
