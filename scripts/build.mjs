// 构建脚本：先生成 RSS，再调用 vite build
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rssScript = join(__dirname, 'generate-rss.mjs');

async function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit', shell: true });
    child.on('close', (code) =>
      code === 0 ? resolve() : reject(new Error(`${cmd} exited with ${code}`))
    );
  });
}

async function main() {
  await run('node', [rssScript]);
  await run('npx', ['vite', 'build']);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
