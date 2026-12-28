import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { validateReleaseCandidate } from '../src/release-candidate.mjs';

const candidate = {
  manifest: { name: 'pocketforge-relay', version: '0.1.0', private: false, license: 'Apache-2.0' },
  releaseNotes: '# PocketForge Relay v0.1.0: Orchestration Spine\n\nNo tag or GitHub release has been created.',
  changelog: '## [Unreleased]\n\nNo Git tag or GitHub release is represented by this `Unreleased` section.',
};

test('release candidate metadata agrees before publication', () => {
  assert.deepEqual(validateReleaseCandidate(candidate), { version: '0.1.0', tag: 'v0.1.0', published: false });
  assert.throws(() => validateReleaseCandidate({ ...candidate, manifest: { ...candidate.manifest, version: '0.2.0' } }), /v0.2.0 title/);
  assert.throws(() => validateReleaseCandidate({ ...candidate, releaseNotes: candidate.releaseNotes.replace('No tag', 'A tag') }), /unpublished boundary/);
});

test('published release metadata requires a dated changelog section and no unpublished claim', () => {
  const published = {
    ...candidate,
    releaseNotes: '# PocketForge Relay v0.1.0: Orchestration Spine\n\nPublished as Git tag `v0.1.0` on 2026-12-21.',
    changelog: `${candidate.changelog}\n\n## [0.1.0] - 2026-12-21\n`,
  };
  assert.deepEqual(validateReleaseCandidate(published), { version: '0.1.0', tag: 'v0.1.0', published: true });
  assert.throws(() => validateReleaseCandidate({ ...published, changelog: candidate.changelog }), /dated 0.1.0 section/);
  assert.throws(() => validateReleaseCandidate({ ...published, releaseNotes: `${published.releaseNotes}\nNo tag or GitHub release has been created.` }), /must not keep/);
  assert.throws(() => validateReleaseCandidate({ ...published, changelog: '## [0.1.0] - 2026-12-21' }), /Unreleased/);
});

test('every place that shows a version agrees with package.json', async () => {
  const read = file => fs.readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  const { version } = JSON.parse(await read('package.json'));
  const lock = JSON.parse(await read('package-lock.json'));
  assert.deepEqual([lock.version, lock.packages[''].version], [version, version]);
  assert.match(await read('public/index.html'), new RegExp(`· v${version.replaceAll('.', '\\.')}<`));
  const eyebrows = [...(await read('public/locales.js')).matchAll(/'hero\.eyebrow': '[^']*v(\d+\.\d+\.\d+)'/g)].map(match => match[1]);
  assert.deepEqual(eyebrows, [version, version, version]);
  assert.ok((await read('public/sw.js')).includes(`'pocketforge-relay-v${version}-i18n'`), 'service worker cache name must change with the version');
  assert.ok((await read('src/http-app.mjs')).includes(`version:'${version}'`), 'health endpoint must report the version');
});
