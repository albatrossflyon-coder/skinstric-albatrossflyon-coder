'use strict';
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');

// Patched releases for the 5 packages named in card 1434 (same major lines).
const REQUIRED = {
  next: { minVersion: '16.5.3' },
  'react-icons': { minVersion: '5.7.0' },
  gsap: { minVersion: '3.15.1' },
  react: { minVersion: '19.3.1' },
  'react-dom': { minVersion: '19.3.1' },
};

const lockPath = resolve(process.cwd(), 'package-lock.json');
const lock = JSON.parse(readFileSync(lockPath, 'utf8'));

function resolvedVersion(pkg) {
  const entry = (lock.packages && lock.packages[`node_modules/${pkg}`]) || (lock.dependencies && lock.dependencies[pkg]);
  return entry && entry.version;
}

function gte(a, b) {
  const pa = String(a).split('.').map(Number);
  const pb = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (pa[i] > pb[i]) return true;
    if (pa[i] < pb[i]) return false;
  }
  return true;
}

for (const [pkg, { minVersion }] of Object.entries(REQUIRED)) {
  test(`${pkg} >= ${minVersion}`, () => {
    const ver = resolvedVersion(pkg);
    assert.ok(ver, `${pkg} not found in package-lock.json`);
    assert.ok(gte(ver, minVersion), `${pkg}@${ver} is below patched ${minVersion}`);
  });
}
