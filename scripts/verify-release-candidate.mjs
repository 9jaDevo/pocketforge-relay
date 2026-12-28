import fs from 'node:fs/promises';
import { validateReleaseCandidate } from '../src/release-candidate.mjs';

const manifest = JSON.parse(await fs.readFile(new URL('../package.json', import.meta.url), 'utf8'));
const result = validateReleaseCandidate({
  manifest,
  releaseNotes: await fs.readFile(new URL(`../docs/RELEASE_NOTES_V${manifest.version}.md`, import.meta.url), 'utf8'),
  changelog: await fs.readFile(new URL('../CHANGELOG.md', import.meta.url), 'utf8'),
});

console.log(`Release ${result.published ? 'publication' : 'candidate'} contract: PASS (${result.tag})`);
