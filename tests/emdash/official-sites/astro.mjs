import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { selectedTemplates } from './templates.mjs';
const root = dirname(fileURLToPath(import.meta.url));

// Runs one Astro subcommand (`build` or `check`) on each selected template.
export function astro(command, names) {
  for (const mode of selectedTemplates(names)) {
    execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), command, '--root', join(root, mode)], { cwd: root, stdio: 'inherit', timeout: 180000 });
  }
}
