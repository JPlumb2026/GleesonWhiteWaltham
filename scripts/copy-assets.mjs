// Copies design-system/assets into public/assets so images, logos and icons are served
// from one source of truth. Runs before `dev` and `build`.
import { cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dest = join(root, 'public', 'assets');
rmSync(dest, { recursive: true, force: true });
cpSync(join(root, 'design-system', 'assets'), dest, { recursive: true });
console.log('Copied design-system/assets → public/assets');
