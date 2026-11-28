import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

function main(): void {
  const rootDir = resolve(process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url)));
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
  mkdirSync(outDir, { recursive: true });
  copyFileSync(join(rootDir, 'entry.png'), join(outDir, 'entry.png'));
}

main();
