import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const MAX_BYTES = 45 * 1024 * 1024;
const SKIP_DIRS = new Set(['.git', 'node_modules', '.cache', 'out']);

const oversized = [];
let totalFiles = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile()) {
      if (entry.name === 'archviz-job.zip') {
        oversized.push({ rel: path.relative(ROOT, full), mb: (fs.statSync(full).size / 1048576).toFixed(2), reason: 'FORBIDDEN_ARCHIVE' });
        continue;
      }
      totalFiles++;
      const size = fs.statSync(full).size;
      if (size > MAX_BYTES) {
        oversized.push({ rel: path.relative(ROOT, full), mb: (size / 1048576).toFixed(2), reason: '>45MB' });
      }
    }
  }
}

walk(ROOT);
console.log(`[check_git_size] Scanned ${totalFiles} workspace files (limit 45 MB).`);
if (oversized.length) {
  console.error('[check_git_size] FAILED - Oversized/forbidden files detected:');
  for (const f of oversized) console.error(`  - ${f.rel}: ${f.mb} MB (${f.reason})`);
  process.exit(1);
}
console.log('[check_git_size] PASS: All files are strictly below 45 MB (GitHub 100 MB safe).');
