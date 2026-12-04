import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const REPO = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const KIT_FILES = ['cli.mjs', 'install.mjs', 'package.json'];
const KIT_DOCS = ['AGENTS.md', 'STACK.md', 'CATALOGO.md', 'HERRAMIENTAS-EXTERNAS.md'];

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'agentesweb-install-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  const kit = path.join(root, 'frontend-web-agents');
  fs.mkdirSync(kit);
  for (const file of KIT_FILES) fs.copyFileSync(path.join(REPO, file), path.join(kit, file));
  for (const file of KIT_DOCS) fs.writeFileSync(path.join(kit, file), `${file}\n`);
  fs.cpSync(path.join(REPO, 'skills', 'web-design'), path.join(kit, 'skills', 'web-design'), { recursive: true });

  const bin = path.join(root, 'bin');
  fs.mkdirSync(bin);
  if (process.platform === 'win32') {
    fs.writeFileSync(path.join(bin, 'npx.cmd'), '@echo off\r\nexit /b 0\r\n');
  } else {
    const npx = path.join(bin, 'npx');
    fs.writeFileSync(npx, '#!/bin/sh\nexit 0\n');
    fs.chmodSync(npx, 0o755);
  }

  const pathKey = Object.keys(process.env).find((key) => key.toLowerCase() === 'path') ?? 'PATH';
  const env = { ...process.env, [pathKey]: `${bin}${path.delimiter}${process.env[pathKey] ?? ''}` };
  return { root, kit, env };
}

function runInstall({ kit, env }, args = [], input) {
  return spawnSync(process.execPath, [path.join(kit, 'cli.mjs'), 'install', ...args], {
    cwd: kit,
    env,
    input,
    encoding: 'utf8',
  });
}

test('install asks which CLI to use and targets its skill directory by default', (t) => {
  const context = fixture(t);
  const result = runInstall(context, [], '5\n');

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, new RegExp(`Installing into ${context.root.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  assert.match(result.stdout, /Antigravity \(agy\)/);
  assert.equal(fs.existsSync(path.join(context.root, '.design', 'kit', 'install.json')), true);
  const install = JSON.parse(fs.readFileSync(path.join(context.root, '.design', 'kit', 'install.json'), 'utf8'));
  assert.equal(install.cli, 'antigravity');
  assert.equal(install.harness, 'agents');
  assert.deepEqual(install.skillDirs, ['.agents/skills']);
  assert.equal(fs.existsSync(path.join(context.kit, '.design')), false);
});

test('install with a project path keeps that explicit target', (t) => {
  const context = fixture(t);
  const target = path.join(context.root, 'chosen-project');
  fs.mkdirSync(target);
  const result = runInstall(context, [target, '--profile', 'minimal', '--cli', 'opencode', '--harness', 'agents']);

  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stdout, /Select the CLI/);
  const install = JSON.parse(fs.readFileSync(path.join(target, '.design', 'kit', 'install.json'), 'utf8'));
  assert.equal(install.profile, 'minimal');
  assert.equal(install.cli, 'opencode');
  assert.deepEqual(install.skillDirs, ['.agents/skills']);
  assert.equal(fs.existsSync(path.join(context.root, '.design')), false);
});

test('CLI choices select the matching skill folders and are recorded', (t) => {
  const cases = [
    { choice: '1', cli: 'claude-code', skillDirs: ['.claude/skills'] },
    { choice: '9', cli: 'multiple', skillDirs: ['.claude/skills', '.agents/skills'] },
  ];

  for (const example of cases) {
    const context = fixture(t);
    const result = runInstall(context, [], `${example.choice}\n`);

    assert.equal(result.status, 0, result.stderr);
    const install = JSON.parse(fs.readFileSync(path.join(context.root, '.design', 'kit', 'install.json'), 'utf8'));
    assert.equal(install.cli, example.cli);
    assert.deepEqual(install.skillDirs, example.skillDirs);
  }
});

test('install without a CLI choice or explicit harness explains how to proceed non-interactively', (t) => {
  const result = runInstall(fixture(t));

  assert.equal(result.status, 1);
  assert.match(result.stderr, /no CLI selection received/);
  assert.match(result.stderr, /--harness claude\|agents\|all/);
});
