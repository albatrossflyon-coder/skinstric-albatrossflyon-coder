import assert from 'node:assert';
import fs from 'node:fs';

// Check if we're running under vitest (vitest imports test globally or via import)
// We use the presence of vi import to determine the runner
let { test: runTest, describe } = await import('vitest').catch(() => import('node:test'));

// Fallback: if import fails or test is not available, try node:test
if (typeof runTest !== 'function') {
  const { test: nodeTest } = await import('node:test');
  runTest = nodeTest;
  describe = undefined;
}

function verifyLockfile() {
  const lock = JSON.parse(fs.readFileSync('package-lock.json', 'utf8'));
  const nextVer = lock.packages?.['node_modules/next']?.version || lock.dependencies?.next?.version;
  assert.ok(nextVer, 'next dependency must exist in package-lock.json');
  
  // Check threshold for next version
  const [major, minor, patch] = nextVer.split('.').map(Number);
  assert.ok(
    major > 16 || (major === 16 && (minor > 5 || (minor === 5 && patch >= 3))),
    `next version ${nextVer} is below patched version 16.5.3`
  );
}

// Run the test
runTest('package-lock versions meet minimum patch requirements', verifyLockfile);
