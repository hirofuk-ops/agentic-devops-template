const { spawnSync } = require('child_process');
const fs = require('fs');

const args = process.argv.slice(2);
const fix = args.includes('--fix');

function getFiles() {
  const out = spawnSync('git', ['ls-files', 'src/**/*.ts', 'src/**/*.tsx'], { encoding: 'utf8' });
  if (out.error) {
    console.error('git ls-files failed', out.error);
    process.exit(1);
  }
  const files = out.stdout.split('\n').filter(Boolean);
  return files;
}

const files = getFiles();
if (files.length === 0) {
  console.log('No tracked TS/TSX files to lint.');
  process.exit(0);
}

const eslintArgs = ['--config', '.eslintrc.cjs', ...files];
if (fix) eslintArgs.splice(1, 0, '--fix');

const res = spawnSync('npx', ['eslint', ...eslintArgs], { stdio: 'inherit' });
process.exit(res.status);
