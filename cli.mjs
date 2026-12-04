#!/usr/bin/env node
/**
 * agentesweb: one command for the design kit.
 *
 *   agentesweb init [--to <dir>] [--dry-run]   copy the design-* agents to ~/.claude/agents
 *   agentesweb install [project] [options]     choose a CLI and install skills (see install.mjs --help)
 *   agentesweb doctor [project] [--plugin]     check the setup (no network)
 *
 * Run it from the kit folder with:  node cli.mjs <command>
 * or from anywhere with:            npx <path-or-github-spec-of-the-kit> <command>
 *
 * `init` also writes ~/.claude/agentesweb.json with the kit location, so the agents can find
 * install.mjs on any machine without a path written in their instructions.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = path.dirname(fileURLToPath(import.meta.url));
const AGENTS_SRC = path.join(KIT, 'agents');
const SKILLS = ['web-design', 'impeccable', 'emil-design-eng', 'frontend-design', 'modern-web-guidance'];
const KIT_DOCS = ['AGENTS.md', 'STACK.md', 'CATALOGO.md', 'HERRAMIENTAS-EXTERNAS.md'];
const GLOBAL_SKILL_DIRS = [
  '.claude/skills', '.agents/skills', '.codex/skills', '.copilot/skills', '.config/opencode/skills',
  '.gemini/skills', '.gemini/config/skills', '.gemini/antigravity/skills', '.gemini/antigravity-cli/skills',
];

const args = process.argv.slice(2);
const command = args.shift();

function flag(list, name) {
  const i = list.indexOf(name);
  return i >= 0 ? list[i + 1] : undefined;
}

const agentFiles = () => fs.readdirSync(AGENTS_SRC).filter((f) => /^design-.+\.md$/.test(f)).sort();

function init(list) {
  const custom = flag(list, '--to');
  const target = path.resolve(custom ?? path.join(os.homedir(), '.claude', 'agents'));
  const dry = list.includes('--dry-run');
  const files = agentFiles();
  if (!dry) fs.mkdirSync(target, { recursive: true });
  const counts = { new: 0, updated: 0, same: 0 };
  for (const file of files) {
    const wanted = fs.readFileSync(path.join(AGENTS_SRC, file), 'utf8');
    const dest = path.join(target, file);
    const current = fs.existsSync(dest) ? fs.readFileSync(dest, 'utf8') : null;
    const status = current === null ? 'new' : current === wanted ? 'same' : 'updated';
    counts[status] += 1;
    if (!dry && status !== 'same') fs.writeFileSync(dest, wanted);
    console.log(`  ${status.padEnd(8)} ${file}`);
  }
  console.log(`\n${dry ? '[dry run] ' : ''}${files.length} agents -> ${target}`);
  console.log(`new: ${counts.new}, updated: ${counts.updated}, unchanged: ${counts.same}`);
  if (!dry && !custom) {
    const pointer = path.join(os.homedir(), '.claude', 'agentesweb.json');
    fs.writeFileSync(pointer, `${JSON.stringify({ kit: KIT, updated: new Date().toISOString() }, null, 2)}\n`);
    console.log(`kit location saved in ${pointer}`);
  }
  console.log('\nNext: open your agent in a project and ask "instala el kit de diseño".');
}

function install(list) {
  // Everything is passed through: the project folder and --profile, --skills, --add, --harness.
  const result = spawnSync(process.execPath, [path.join(KIT, 'install.mjs'), ...list], { stdio: 'inherit' });
  process.exit(result.status ?? 1);
}

function doctor(list) {
  const plugin = list.includes('--plugin');
  const positional = list.filter((a) => !a.startsWith('--'));
  const project = path.resolve(positional[0] ?? process.cwd());
  const home = os.homedir();
  const checks = [];
  const add = (ok, label, detail = '') => checks.push({ ok, label, detail });
  const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);

  // Agents: copied to the user account, or provided by the plugin.
  if (plugin) {
    add(true, 'agents come from the plugin (user agents check skipped)');
  } else {
    const files = agentFiles();
    const agentsDir = path.join(home, '.claude', 'agents');
    const stale = files.filter((f) => read(path.join(agentsDir, f)) !== fs.readFileSync(path.join(AGENTS_SRC, f), 'utf8'));
    add(stale.length === 0, `${files.length} design agents in ~/.claude/agents match the kit`, stale.length ? `missing or different: ${stale.join(', ')}. Run: agentesweb init` : '');
  }

  // No global Impeccable.
  const globals = GLOBAL_SKILL_DIRS.map((d) => path.join(home, d, 'impeccable', 'SKILL.md')).filter((p) => fs.existsSync(p));
  add(globals.length === 0, 'no global Impeccable skill', globals.join(', '));
  add(!/impeccable/i.test(read(path.join(home, '.claude', 'settings.json')) ?? ''), 'no Impeccable hooks in ~/.claude/settings.json');

  // The project, unless we are inside the kit itself.
  if (project === KIT) {
    add(true, 'project checks skipped (this is the kit folder)');
  } else {
    // What was chosen at install time decides what must be there.
    let record = null;
    try {
      record = JSON.parse(read(path.join(project, '.design', 'kit', 'install.json')) ?? 'null');
    } catch {
      record = null;
    }
    add(Boolean(record), '.design/kit/install.json exists (records what was installed)', record ? `profile ${record.profile}, tools ${record.harness}` : 'run the install first');
    const expectedSkills = record?.skills ?? SKILLS;
    const expectedDirs = record?.skillDirs ?? ['.claude/skills'];
    for (const skill of expectedSkills) {
      for (const base of expectedDirs) {
        const found = fs.existsSync(path.join(project, base, skill, 'SKILL.md'));
        add(found, `${base}/${skill}`, found ? '' : 'missing');
      }
    }
    if (expectedSkills.includes('impeccable') && expectedDirs.includes('.claude/skills')) {
      const agentsPath = path.join(project, '.claude', 'agents');
      const impeccableAgents = fs.existsSync(agentsPath) ? fs.readdirSync(agentsPath).filter((f) => f.startsWith('impeccable-')) : [];
      add(impeccableAgents.length > 0, `.claude/agents has ${impeccableAgents.length} impeccable agents`);
    }
    const hookText = ['settings.json', 'settings.local.json'].map((f) => read(path.join(project, '.claude', f)) ?? '').join('\n');
    add(!/impeccable/i.test(hookText), 'no Impeccable hooks in the project settings');
    const missingDocs = KIT_DOCS.filter((f) => !fs.existsSync(path.join(project, '.design', 'kit', f)));
    add(missingDocs.length === 0, '.design/kit has the kit documents', missingDocs.join(', '));
    const ignore = (read(path.join(project, '.gitignore')) ?? '').split(/\r?\n/);
    add(ignore.includes('.design/cache/') && ignore.includes('.design/shots/'), '.gitignore lists .design/cache/ and .design/shots/');
    add(fs.existsSync(path.join(project, '.design', 'installed.md')), '.design/installed.md exists (written by the design-installer agent)');
  }

  for (const c of checks) console.log(`  ${c.ok ? '[ok]' : '[!!]'} ${c.label}${c.detail ? `  (${c.detail})` : ''}`);
  const failed = checks.filter((c) => !c.ok).length;
  console.log(failed === 0 ? '\nAll checks passed.' : `\n${failed} check(s) failed.`);
  process.exit(failed === 0 ? 0 : 1);
}

const commands = { init, install, doctor };
if (!commands[command]) {
  console.log(`agentesweb - design kit

Usage:
  agentesweb init [--to <dir>] [--dry-run]   copy the design-* agents to ~/.claude/agents
  agentesweb install [project] [options]     asks which CLI will use the skills:
                                             --profile minimal|create|full,
                                             --skills a,b  --add a
                                             --cli <id> or --harness claude|agents|all|auto
  agentesweb doctor [project] [--plugin]     check the setup (no network)

Run from the kit folder: node cli.mjs <command>   |   from anywhere: npx <path-or-github-spec> <command>`);
  process.exit(command ? 1 : 0);
}
commands[command](args);
