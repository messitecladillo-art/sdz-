import * as esbuild from 'esbuild';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const watch = process.argv.includes('--watch');

const config = {
  entryPoints: [path.join(ROOT, 'src/game/main.js')],
  bundle: true,
  minify: !watch,
  format: 'esm',
  target: ['es2020'],
  sourcemap: watch ? 'inline' : false,
  outfile: path.join(ROOT, 'public/dist/sdzgta.bundle.js'),
  logLevel: 'info',
  define: {
    'process.env.NODE_ENV': watch ? '"development"' : '"production"',
  },
};

if (watch) {
  const ctx = await esbuild.context(config);
  await ctx.watch();
  console.log('[SDZGTA] esbuild watching src/game/main.js...');
} else {
  const res = await esbuild.build(config);
  console.log('[SDZGTA] Client bundle built cleanly.', res.warnings.length ? res.warnings : '');
}
