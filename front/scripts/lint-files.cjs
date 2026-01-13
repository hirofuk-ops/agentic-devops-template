const { spawnSync } = require('child_process');

const args = process.argv.slice(2);
const fix = args.includes('--fix');

function getFiles() {
  const path = require('path');
  const res = [];
  function walk(dir) {
    let entries;
    try {
      entries = require('fs').readdirSync(dir, { withFileTypes: true });
    } catch (err) {
      console.error('walk read error for', dir, err && err.message);
      return;
    }
    for (const e of entries) {
      const p = path.join(dir, e.name);
      // debug
      // console.log('visiting', p);
      if (e.isDirectory()) walk(p);
      else if (/\.(ts|tsx)$/.test(e.name)) res.push(p);
    }
  }
  walk(path.resolve(process.cwd(), 'src'));
  return res;
}

const files = getFiles();
if (files.length === 0) {
  console.log('Debug: collected 0 files from src.');
  console.log('cwd:', process.cwd());
  console.log('src exists:', require('fs').existsSync(require('path').join(process.cwd(), 'src')));
  process.exit(0);
}
console.log('Debug: collected files count=', files.length);
console.log(files.slice(0,20).map(f => f.replace(process.cwd(), '.')));

const eslintArgs = ['--no-ignore', '--config', '.eslintrc.cjs', ...files];
if (fix) eslintArgs.splice(1, 0, '--fix');

console.log('Running eslint with args length=', eslintArgs.length);
const res = spawnSync('npx', ['eslint', ...eslintArgs], { encoding: 'utf8' });
if (res.error) {
  console.error('npx spawn error:', res.error && res.error.message);
  // fallback to local eslint binary via node
  try {
    const path = require('path');
    const bin = path.resolve(process.cwd(), 'node_modules', 'eslint', 'bin', 'eslint.js');
    console.log('Falling back to node', bin);
    const res2 = spawnSync('node', [bin, ...eslintArgs], { encoding: 'utf8' });
    if (res2.stdout) process.stdout.write(res2.stdout);
    if (res2.stderr) process.stderr.write(res2.stderr);
    console.log('fallback eslint exit code:', res2.status);
    process.exit(res2.status || 0);
  } catch (e) {
    console.error('fallback failed', e && e.message);
    process.exit(2);
  }
} else {
  if (res.stdout) process.stdout.write(res.stdout);
  if (res.stderr) process.stderr.write(res.stderr);
  console.log('eslint exit code:', res.status);
  process.exit(res.status || 0);
}
