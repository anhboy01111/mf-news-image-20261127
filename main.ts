import { copyFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

function main(): void {
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
  mkdirSync(outDir, { recursive: true });
  copyFileSync(resolve('entry.png'), join(outDir, 'entry.png'));
}

main();
