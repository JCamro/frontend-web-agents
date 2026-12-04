#!/usr/bin/env node
/**
 * agentesweb project installer: installs only what the project needs.
 *
 *   node <kit-folder>/install.mjs [project-dir] [options]
 *       project-dir defaults to the parent directory of the kit folder
 *
 * Options
 *   --profile minimal|create|full   what to install (default: create)
 *       minimal  web-design, impeccable                      audit or reorganize what exists
 *       create   minimal + frontend-design, emil-design-eng  create or redesign (default)
 *       full     create + modern-web-guidance                everything the kit offers
 *   --skills a,b,c                  exact list (overrides --profile). web-design is always included
 *   --add a,b                       extra skills on top of the profile
 *   --harness claude|agents|all|auto   select a target without the interactive CLI question
 *       claude   .claude/skills          (Claude Code reads only this folder)
 *       agents   .agents/skills          (Codex, OpenCode, Antigravity, Gemini CLI, GitHub Copilot)
 *       all      both folders
 *       auto     ask which CLI will use the skills (default)
 *   --cli <id>                       select without prompting: claude-code|opencode|codex|
 *                                    gemini-cli|antigravity|github-copilot|hermes|other|multiple
 *   --help
 *
 * Skills: web-design (this kit), impeccable (pbakaus/impeccable, no hooks), emil-design-eng
 * (emilkowalski/skills), frontend-design (anthropics/skills, Apache-2.0), modern-web-guidance
 * (GoogleChrome/modern-web-guidance). The kit's reference documents always go to
 * <project>/.design/kit/ so every agent finds them without knowing where the kit lives.
 *
 * Everything is written inside the project. The one exception is Impeccable's own installer,
 * which keeps its engine binary under ~/.impeccable. Run it again to update.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const KIT = path.dirname(fileURLToPath(import.meta.url));
const KIT_DOCS = ['AGENTS.md', 'STACK.md', 'CATALOGO.md', 'HERRAMIENTAS-EXTERNAS.md'];
const ALL_SKILLS = ['web-design', 'impeccable', 'frontend-design', 'emil-design-eng', 'modern-web-guidance'];
const PROFILES = {
  minimal: ['web-design', 'impeccable'],
  create: ['web-design', 'impeccable', 'frontend-design', 'emil-design-eng'],
  full: ALL_SKILLS,
};
const OTHER_TOOLS = ['codex', 'opencode', 'antigravity', 'gemini-cli', 'github-copilot'];
const CLI_CHOICES = [
  { id: 'claude-code', name: 'Claude Code', harness: 'claude' },
  { id: 'opencode', name: 'OpenCode', harness: 'agents' },
  { id: 'codex', name: 'Codex', harness: 'agents' },
  { id: 'gemini-cli', name: 'Gemini CLI', harness: 'agents' },
  { id: 'antigravity', name: 'Antigravity (agy)', harness: 'agents' },
  { id: 'github-copilot', name: 'GitHub Copilot', harness: 'agents' },
  { id: 'hermes', name: 'Hermes Agent', harness: 'agents' },
  { id: 'other', name: 'Other CLI compatible with .agents/skills/', harness: 'agents' },
  { id: 'multiple', name: 'Multiple CLIs (Claude Code and another CLI)', harness: 'all' },
];

function fail(message) {
  console.error(`install: ${message}`);
  process.exit(1);
}

async function askCli() {
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  console.log('Which CLI will use the installed skills?');
  CLI_CHOICES.forEach((choice, index) => console.log(`  ${index + 1}. ${choice.name}`));

  try {
    while (true) {
      const answer = await new Promise((resolve, reject) => {
        const onLine = (line) => {
          cleanup();
          resolve(line);
        };
        const onClose = () => {
          cleanup();
          reject(new Error('input closed'));
        };
        const cleanup = () => {
          prompt.removeListener('line', onLine);
          prompt.removeListener('close', onClose);
        };
        prompt.once('line', onLine);
        prompt.once('close', onClose);
        process.stdout.write('Select a number: ');
      }).catch(() => fail('no CLI selection received; rerun with --harness claude|agents|all for non-interactive use'));
      const index = Number(answer.trim()) - 1;
      if (Number.isInteger(index) && index >= 0 && index < CLI_CHOICES.length) return CLI_CHOICES[index];
      console.log(`Choose a number from 1 to ${CLI_CHOICES.length}.`);
    }
  } finally {
    prompt.close();
  }
}

// --- arguments -------------------------------------------------------------------------------
const flags = {};
const positional = [];
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (!arg.startsWith('--')) {
    positional.push(arg);
    continue;
  }
  const [key, inline] = arg.slice(2).split('=');
  if (inline !== undefined) flags[key] = inline;
  else if (argv[i + 1] && !argv[i + 1].startsWith('--')) flags[key] = argv[(i += 1)];
  else flags[key] = true;
}

if (flags.help) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^#!.*\n/, '').replace(/^\/\*\*\n|^ \* ?/gm, ''));
  process.exit(0);
}

const project = path.resolve(positional[0] ?? path.dirname(KIT));
if (project === KIT) fail('run it from your project folder, or pass the project path. This is the kit folder.');
if (!fs.existsSync(project) || !fs.statSync(project).isDirectory()) fail(`${project} is not a folder.`);

const list = (value) => String(value).split(',').map((s) => s.trim()).filter(Boolean);
const check = (names) => {
  const unknown = names.filter((n) => !ALL_SKILLS.includes(n));
  if (unknown.length) fail(`unknown skill: ${unknown.join(', ')}. Available: ${ALL_SKILLS.join(', ')}`);
};

// --- what to install -------------------------------------------------------------------------
let profileName = 'custom';
let skills;
if (flags.skills) {
  skills = list(flags.skills);
  check(skills);
} else {
  profileName = flags.profile ?? 'create';
  if (!PROFILES[profileName]) fail(`unknown profile: ${profileName}. Available: ${Object.keys(PROFILES).join(', ')}`);
  skills = [...PROFILES[profileName]];
}
if (flags.add) {
  const extra = list(flags.add);
  check(extra);
  skills.push(...extra);
}
if (!skills.includes('web-design')) skills.unshift('web-design');
skills = ALL_SKILLS.filter((s) => skills.includes(s));

// --- for which tools ---------------------------------------------------------------------------
function detectHarness() {
  const has = (p) => fs.existsSync(path.join(project, p));
  const claude = has('.claude') || has('CLAUDE.md');
  const others = ['.agents', 'AGENTS.md', '.codex', '.gemini', '.opencode', '.github/copilot-instructions.md'].some(has);
  if (claude && others) return 'all';
  if (others) return 'agents';
  return 'claude';
}
const requested = flags.harness && flags.harness !== true ? flags.harness : 'auto';
if (!['claude', 'agents', 'all', 'auto'].includes(requested)) fail(`unknown harness: ${requested}. Available: claude, agents, all, auto`);
const explicitCli = flags.cli ? CLI_CHOICES.find((choice) => choice.id === flags.cli) : null;
if (flags.cli && !explicitCli) fail(`unknown CLI: ${flags.cli}. Run install without --cli to see the choices.`);
if (explicitCli && requested !== 'auto' && explicitCli.harness !== requested) {
  fail(`--cli ${explicitCli.id} uses harness ${explicitCli.harness}, not ${requested}`);
}
const selectedCli = explicitCli ?? (requested === 'auto' ? await askCli() : null);
const harness = selectedCli?.harness ?? requested;
const useClaude = harness !== 'agents';
const useOthers = harness !== 'claude';
const skillDirs = [...(useClaude ? ['.claude/skills'] : []), ...(useOthers ? ['.agents/skills'] : [])];
const cliAgents = [...(useClaude ? ['claude-code'] : []), ...(useOthers ? OTHER_TOOLS : [])];
const providers = [...(useClaude ? ['claude'] : []), ...(useOthers ? ['codex'] : [])].join(',');

// --- helpers ---------------------------------------------------------------------------------
/** Copies a skill that lives in this kit into the skill folders of the project. */
function copyKitSkill(name) {
  const source = path.join(KIT, 'skills', name);
  if (!fs.existsSync(path.join(source, 'SKILL.md'))) throw new Error(`skills/${name}/SKILL.md not found in the kit`);
  for (const base of skillDirs) {
    const dest = path.join(project, base, name);
    fs.rmSync(dest, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.cpSync(source, dest, { recursive: true });
  }
}

const kitVersion = JSON.parse(fs.readFileSync(path.join(KIT, 'package.json'), 'utf8')).version;

/** Copies the reference documents and writes what was installed. */
function copyKitDocs() {
  const dest = path.join(project, '.design', 'kit');
  fs.mkdirSync(dest, { recursive: true });
  for (const file of KIT_DOCS) fs.copyFileSync(path.join(KIT, file), path.join(dest, file));
  fs.writeFileSync(path.join(dest, 'KIT-VERSION'), `${kitVersion}\n`);
  const record = {
    kit: kitVersion,
    profile: profileName,
    skills,
    cli: selectedCli?.id ?? null,
    harness,
    skillDirs,
    installedAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(dest, 'install.json'), `${JSON.stringify(record, null, 2)}\n`);
}

const skillsCli = (source, skill) => `npx -y skills@latest add ${source} -s ${skill} ${cliAgents.map((a) => `-a ${a}`).join(' ')} --copy -y`;
const STEP = {
  'web-design': { run: () => copyKitSkill('web-design') },
  'emil-design-eng': { command: skillsCli('emilkowalski/skills', 'emil-design-eng') },
  'frontend-design': { command: skillsCli('anthropics/skills', 'frontend-design') },
  'modern-web-guidance': { command: skillsCli('GoogleChrome/modern-web-guidance', 'modern-web-guidance') },
  impeccable: { command: `npx -y impeccable@latest install -y --providers=${providers} --scope=project --no-hooks --force` },
};
const steps = [
  ...skills.map((name) => ({ label: name, ...STEP[name] })),
  { label: 'kit documents (.design/kit)', run: copyKitDocs },
];

// --- run -------------------------------------------------------------------------------------
console.log(`Installing into ${project}`);
console.log(`  profile : ${profileName}${flags.add ? ` + ${flags.add}` : ''}`);
console.log(`  skills  : ${skills.join(', ')}`);
console.log(`  skipped : ${ALL_SKILLS.filter((s) => !skills.includes(s)).join(', ') || '(none)'}`);
console.log(`  cli     : ${selectedCli?.name ?? (harness === 'all' ? 'Multiple CLI groups' : harness)}`);
console.log(`  tools   : ${harness}${selectedCli ? ' (selected)' : ''} -> ${skillDirs.join(', ')}`);
console.log('  change it with --profile, --skills, --add or --harness (see --help)\n');

let failed = 0;
for (const step of steps) {
  console.log(`> ${step.label}`);
  if (step.run) {
    try {
      step.run();
    } catch (error) {
      failed += 1;
      console.error(`install: ${step.label} failed: ${error.message}\n`);
    }
    continue;
  }
  const result = spawnSync(step.command, { cwd: project, stdio: 'inherit', shell: true });
  if (result.status !== 0) {
    failed += 1;
    console.error(`install: ${step.label} failed (exit ${result.status ?? 'none'}). Retry with:\n  cd "${project}" && ${step.command}\n`);
  }
}

// The skills CLI keeps its lock file at the project root, and `npx skills check` and `update` only
// find it there. Earlier versions of this installer moved it to .design/, which left the skills
// "untracked": bring it back if that happened.
const rootLock = path.join(project, 'skills-lock.json');
const movedLock = path.join(project, '.design', 'skills-lock.json');
if (!fs.existsSync(rootLock) && fs.existsSync(movedLock)) fs.renameSync(movedLock, rootLock);

// Screenshots and the reference catalog are working files, not project history.
const gitignore = path.join(project, '.gitignore');
const current = fs.existsSync(gitignore) ? fs.readFileSync(gitignore, 'utf8') : '';
const missing = ['.design/cache/', '.design/shots/'].filter((line) => !current.split(/\r?\n/).includes(line));
if (missing.length > 0) {
  const prefix = current === '' || current.endsWith('\n') ? '' : '\n';
  fs.writeFileSync(gitignore, `${current}${prefix}${missing.join('\n')}\n`);
}

console.log(failed === 0
  ? '\nDone. Open your agent in this project and ask, for example: "create a landing page for <product>".'
  : `\n${failed} step(s) failed; see the messages above.`);
process.exit(failed === 0 ? 0 : 1);
