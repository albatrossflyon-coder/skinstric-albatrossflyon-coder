import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';

function verifyLockfile() {
  const lock = JSON.parse(fs.readFileSync('package-lock.json', 'utf8'));
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

  // Verify next version
  const nextVer = lock.packages?.['node_modules/next']?.version || lock.dependencies?.next?.version;
  assert.ok(nextVer, 'next dependency must exist in package-lock.json');
  const [nMaj, nMin, nPatch] = nextVer.split('.').map(Number);
  assert.ok(
    nMaj > 16 || (nMaj === 16 && (nMin > 5 || (nMin === 5 && nPatch >= 3))),
    `next version ${nextVer} is below patched version 16.5.3`
  );

  // Verify gsap version
  const gsapVer = lock.packages?.['node_modules/gsap']?.version || lock.dependencies?.gsap?.version;
  assert.ok(gsapVer, 'gsap dependency must exist in package-lock.json');
  assert.strictEqual(gsapVer, pkg.dependencies.gsap, `gsap lock version ${gsapVer} must match package.json ${pkg.dependencies.gsap}`);

  // Verify react version
  const reactVer = lock.packages?.['node_modules/react']?.version || lock.dependencies?.react?.version;
  assert.ok(reactVer, 'react dependency must exist in package-lock.json');
  assert.strictEqual(reactVer, pkg.dependencies.react, `react lock version ${reactVer} must match package.json ${pkg.dependencies.react}`);

  // Verify react-dom version
  const reactDomVer = lock.packages?.['node_modules/react-dom']?.version || lock.dependencies?.['react-dom']?.version;
  assert.ok(reactDomVer, 'react-dom dependency must exist in package-lock.json');
  assert.strictEqual(reactDomVer, pkg.dependencies['react-dom'], `react-dom lock version ${reactDomVer} must match package.json ${pkg.dependencies['react-dom']}`);

  // Verify react-icons version
  const riVer = lock.packages?.['node_modules/react-icons']?.version || lock.dependencies?.['react-icons']?.version;
  assert.ok(riVer, 'react-icons dependency must exist in package-lock.json');
  assert.strictEqual(riVer, pkg.dependencies['react-icons'], `react-icons lock version ${riVer} must match package.json ${pkg.dependencies['react-icons']}`);
}

test('package-lock versions meet minimum patch requirements', verifyLockfile);
