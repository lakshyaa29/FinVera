'use strict';

const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
const http = require('node:http');
const { spawn, spawnSync } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');

const root = path.resolve(__dirname, '..');
const stateDir = path.join(root, '.launcher');
const lockFile = path.join(stateDir, 'instance.json');
const noBrowser = process.argv.includes('--no-browser');
let child;
let ownsLock = false;
let stopping = false;

function alive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try { process.kill(pid, 0); return true; } catch { return false; }
}

function readState() {
  try { return JSON.parse(fs.readFileSync(lockFile, 'utf8')); } catch { return null; }
}

function writeState(url) {
  fs.writeFileSync(lockFile, JSON.stringify({ pid: process.pid, url }));
}

function stop() {
  if (stopping) return;
  stopping = true;
  if (child && child.exitCode === null && child.signalCode === null) {
    if (process.platform === 'win32') {
      // Stop only this launcher's process tree, including Next.js workers.
      spawnSync('taskkill.exe', ['/pid', String(child.pid), '/t', '/f'], { windowsHide: true, stdio: 'ignore' });
    } else {
      child.kill('SIGTERM');
    }
  }
  if (ownsLock) {
    fs.rmSync(lockFile, { force: true });
    ownsLock = false;
  }
}

process.on('exit', stop);
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(signal, () => { stop(); process.exit(0); });
}

function isReady(url) {
  return new Promise((resolve) => {
    const request = http.get(url, (response) => {
      const ok = response.statusCode === 200;
      response.resume();
      response.on('end', () => resolve(ok));
      response.on('error', () => resolve(false));
    });
    request.setTimeout(5000, () => request.destroy());
    request.on('error', () => resolve(false));
  });
}

function openBrowser(url) {
  if (noBrowser) return;
  let browser;
  if (process.platform === 'win32') {
    browser = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], { windowsHide: true, stdio: 'ignore' });
  } else {
    browser = spawn(process.platform === 'darwin' ? 'open' : 'xdg-open', [url], { stdio: 'ignore' });
  }
  browser.on('error', () => console.log(`Open this address in your browser: ${url}`));
  browser.unref();
}

async function claimInstance() {
  fs.mkdirSync(stateDir, { recursive: true });
  // Exclusive creation also serializes two simultaneous double-clicks.
  for (let attempt = 0; attempt < 300; attempt++) {
    try {
      const fd = fs.openSync(lockFile, 'wx');
      ownsLock = true;
      fs.writeFileSync(fd, JSON.stringify({ pid: process.pid, url: null }));
      fs.closeSync(fd);
      return true;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
    const state = readState();
    if (state && !alive(state.pid)) {
      fs.rmSync(lockFile, { force: true });
      continue;
    }
    if (!state) {
      // A newly created file may not have been written yet.
      const age = Date.now() - fs.statSync(lockFile).mtimeMs;
      if (age > 10000) { fs.rmSync(lockFile, { force: true }); continue; }
    }
    if (state?.url && await isReady(state.url)) {
      console.log(`FinVera is already running: ${state.url}`);
      openBrowser(state.url);
      return false;
    }
    if (attempt === 0) console.log('Waiting for the existing FinVera launcher...');
    await delay(1000);
  }
  throw new Error('The other FinVera launcher is not responding. Close its window and try again.');
}

async function availablePort(start) {
  for (let port = start; port < Math.min(start + 100, 65536); port++) {
    const available = await new Promise((resolve, reject) => {
      const server = net.createServer();
      server.once('error', (error) => {
        if (['EADDRINUSE', 'EACCES'].includes(error.code)) resolve(false);
        else reject(error);
      });
      server.listen(port, '127.0.0.1', () => server.close(() => resolve(true)));
    });
    if (available) return port;
  }
  throw new Error('No available local port. Close an unused server and try again.');
}

async function installDependencies() {
  console.log('Installing application dependencies (internet required on first launch)...');
  const command = process.platform === 'win32' ? (process.env.ComSpec || 'cmd.exe') : 'npm';
  const args = process.platform === 'win32'
    ? ['/d', '/s', '/c', 'npm ci --no-audit --no-fund']
    : ['ci', '--no-audit', '--no-fund'];
  child = spawn(command, args, { cwd: root, stdio: 'inherit', windowsHide: true });
  await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('exit', (code) => code === 0 ? resolve() : reject(new Error('Dependency installation failed. Check your internet connection and try again.')));
  });
}

async function main() {
  process.chdir(root);
  const [major, minor] = process.versions.node.split('.').map(Number);
  if (major < 20 || (major === 20 && minor < 9)) throw new Error('Install Node.js 20.9 or newer, then launch FinVera again.');
  const portIndex = process.argv.indexOf('--port');
  const requestedPort = Number(portIndex < 0 ? 3000 : process.argv[portIndex + 1]);
  if (!Number.isInteger(requestedPort) || requestedPort < 1 || requestedPort > 65535) throw new Error('--port must be a number from 1 to 65535.');
  console.log('\nFinVera - browser launcher\n');
  if (!await claimInstance()) return;
  const nextCli = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');
  if (!fs.existsSync(nextCli)) await installDependencies();
  const port = await availablePort(requestedPort);
  const url = `http://127.0.0.1:${port}`;
  console.log(`Starting FinVera at ${url}`);
  console.log('Keep this window open. Press Ctrl+C or close it to stop FinVera.\n');
  child = spawn(process.execPath, [nextCli, 'dev', '--hostname', '127.0.0.1', '--port', String(port)], {
    cwd: root, stdio: 'inherit', windowsHide: true,
  });
  let startupError;
  child.once('error', (error) => { startupError = error; });
  child.once('exit', (code) => {
    if (!stopping) {
      console.error(`FinVera server stopped (exit ${code}).`);
      process.exitCode = code || 1;
    }
  });
  const deadline = Date.now() + 180000;
  while (Date.now() < deadline) {
    if (startupError) throw startupError;
    if (child.exitCode !== null || child.signalCode !== null) throw new Error('The server could not start. See the error above.');
    if (await isReady(url)) {
      writeState(url);
      console.log(`\nFinVera is ready: ${url}\n`);
      openBrowser(url);
      return;
    }
    await delay(1000);
  }
  throw new Error('FinVera did not become ready within three minutes. Check the server messages above.');
}

main().catch((error) => {
  console.error(`\nCould not launch FinVera: ${error.message}`);
  stop();
  process.exitCode = 1;
});
