// Windows Smart App Control can block Astro's unsigned native compiler (.node).
// If the native binding can't load, install the official WebAssembly build,
// which @astrojs/compiler-binding falls back to automatically.
// No-op on machines where the native binding loads (CI, Cloudflare, macOS…).
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

const require = createRequire(import.meta.url);
try {
  require('@astrojs/compiler-binding');
} catch {
  const { version } = require('@astrojs/compiler-binding/package.json');
  const pkg = `@astrojs/compiler-binding-wasm32-wasi@${version}`;
  console.log(`[ensure-astro-compiler] Native compiler blocked, installing ${pkg}`);
  execSync(`npm install --no-save --force --ignore-scripts ${pkg}`, { stdio: 'inherit' });
}
