import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Release Guard:
 * Run with PRODUCTION_LAUNCH=true npm run check:prod before deploying LIVE.
 * Fails the build if any `[Sample Listing]` demonstration records exist in dist/.
 */
const isProdLaunch = process.env.PRODUCTION_LAUNCH === 'true';
const distDir = join(process.cwd(), 'dist');

function walk(dir) {
  let files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files = files.concat(walk(full));
    } else if (full.endsWith('.html') || full.endsWith('.xml')) {
      files.push(full);
    }
  }
  return files;
}

const files = walk(distDir);
const sampleHits = [];

for (const file of files) {
  const content = readFileSync(file, 'utf8');
  if (content.includes('[Sample Listing]')) {
    sampleHits.push(file.replace(distDir, 'dist'));
  }
}

if (sampleHits.length > 0) {
  if (isProdLaunch) {
    console.error('PRODUCTION GUARD FAILED: Sample directory listings found in dist/:');
    sampleHits.forEach((f) => console.error(`  - ${f}`));
    process.exit(1);
  } else {
    console.warn(
      `[Preview Notice] ${sampleHits.length} HTML file(s) contain [Sample Listing] placeholders (marked noindex). Set PRODUCTION_LAUNCH=true once replaced with verified NJ roster.`
    );
  }
} else {
  console.log('Production guard passed: 0 sample listings found in dist/.');
}
