// Structural checks for the plugin, run in CI and before every release:
//   node tests/check.mjs          offline checks
//   node tests/check.mjs --live   also compares the tool list with the live connector
// Exits 1 on the first group of failures, listing every failure found.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// The plugin lives in plugin/, the folder submitted to the directory. The directory
// refuses scripts in it from an unverified organisation, so the tests and CI stay
// outside it.
const PLUGIN = "plugin";
const failures = [];
const fail = (msg) => failures.push(msg);
const readJson = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));

// The connector's tools. --live checks this list against tools/list.
const TOOLS = [
  "scope_check",
  "required_fields",
  "what_changed",
  "registry_guidance",
  "create_draft_passport",
  "report_answer",
  "get_profile",
  "update_profile",
  "delete_profile",
];
// registry_guidance topic values, which skills name in backticks like tools.
const TOPICS = ["registration", "identifiers", "data_carrier", "data_format", "standards", "where_created", "access"];
const CONNECTOR_URL = "https://ai.tracepass.eu/compliance/mcp";
const RESERVED = ["claude", "anthropic", "official", "plugin", "mcp", "test"];

// plugin.json
const plugin = readJson(`${PLUGIN}/.claude-plugin/plugin.json`);
if (!/^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/.test(plugin.name ?? "")) fail("plugin.json: name breaks the naming pattern");
if (RESERVED.includes(plugin.name)) fail("plugin.json: name is a reserved word");
for (const key of ["version", "description", "license", "homepage", "repository"]) {
  if (typeof plugin[key] !== "string" || plugin[key] === "") fail(`plugin.json: ${key} missing`);
}
if (!plugin.author?.name) fail("plugin.json: author.name missing");
// The directory shows only https links; it strikes out a mailto: support link.
for (const key of ["homepage", "documentationUrl", "supportUrl", "privacyPolicyUrl", "termsOfServiceUrl"]) {
  if (!/^https:\/\//.test(plugin[key] ?? "")) fail(`plugin.json: ${key} must be an https URL`);
}
if (!existsSync(join(root, "LICENSE"))) fail("LICENSE missing");
else if (readFileSync(join(root, "LICENSE"), "utf8") !== readFileSync(join(root, PLUGIN, "LICENSE"), "utf8"))
  fail(`${PLUGIN}/LICENSE differs from LICENSE`);
// The listing icon: the one image allowed in the folder, at the path the directory reads.
const ICON = ".claude-plugin/icon.png";
if (plugin.icon !== ICON) fail(`plugin.json: icon must be ${ICON}`);

// The submitted folder holds only Markdown, JSON, the licence and the icon.
const walk = (dir) =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)],
  );
for (const f of walk(PLUGIN)) {
  if (!/\.(md|json)$/.test(f) && f !== join(PLUGIN, "LICENSE") && f !== join(PLUGIN, ICON))
    fail(`${f}: only .md, .json, LICENSE and the icon belong in ${PLUGIN}/`);
}

// marketplace.json lists this plugin from its folder
const market = readJson(".claude-plugin/marketplace.json");
const listed = market.plugins?.find((p) => p.name === plugin.name);
if (!listed || listed.source !== `./${PLUGIN}`) fail(`marketplace.json: plugin not listed with source ./${PLUGIN}`);

// .mcp.json: one remote server, https, no credentials
const mcp = readJson(`${PLUGIN}/.mcp.json`);
const servers = Object.entries(mcp.mcpServers ?? {});
if (servers.length !== 1) fail(".mcp.json: expected exactly one server");
for (const [name, s] of servers) {
  if (s.type !== "http") fail(`.mcp.json: ${name} type is not http`);
  if (s.url !== CONNECTOR_URL) fail(`.mcp.json: ${name} url is not ${CONNECTOR_URL}`);
  if (s.headers) fail(`.mcp.json: ${name} carries headers (credentials belong in userConfig)`);
}

// skills: front matter, names, tool references, no regulatory data
const skillsDir = join(root, PLUGIN, "skills");
const skills = readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
if (skills.length === 0) fail("skills: none found");
const skillNames = new Set(skills.map((d) => d.name));
for (const dir of skills) {
  const file = join(skillsDir, dir.name, "SKILL.md");
  if (!existsSync(file)) {
    fail(`skills/${dir.name}: SKILL.md missing`);
    continue;
  }
  const text = readFileSync(file, "utf8");
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!fm) {
    fail(`skills/${dir.name}: no front matter`);
    continue;
  }
  const name = /^name: (.+)$/m.exec(fm[1])?.[1]?.trim();
  const description = /^description: (.+)$/m.exec(fm[1])?.[1]?.trim();
  if (name !== dir.name) fail(`skills/${dir.name}: front matter name "${name}" differs from the folder`);
  if (!description || description.length < 40) fail(`skills/${dir.name}: description missing or too short`);
  if (/allowed-tools/.test(fm[1])) fail(`skills/${dir.name}: allowed-tools is not used in this plugin`);
  for (const m of text.matchAll(/`([a-z]+(?:_[a-z]+)+)`/g)) {
    if (!TOOLS.includes(m[1]) && !TOPICS.includes(m[1])) fail(`skills/${dir.name}: names unknown tool \`${m[1]}\``);
  }
  for (const m of text.matchAll(/`([a-z]+(?:-[a-z]+)+)` skill/g)) {
    if (!skillNames.has(m[1])) fail(`skills/${dir.name}: points to missing skill ${m[1]}`);
  }
  // The plugin holds no regulatory data: no years, no article numbers.
  const body = text.slice(fm[0].length);
  if (/\b20\d\d\b/.test(body)) fail(`skills/${dir.name}: contains a year; facts come from the tools`);
  if (/\bArt(?:icle|\.)\s*\d/.test(body)) fail(`skills/${dir.name}: contains an article number; facts come from the tools`);
}

// README: at least 40 words outside code blocks, names every skill
const readme = readFileSync(join(root, PLUGIN, "README.md"), "utf8");
const prose = readme.replace(/```[\s\S]*?```/g, "");
if (prose.split(/\s+/).filter(Boolean).length < 40) fail("README: under 40 words outside code blocks");
for (const s of skillNames) if (!readme.includes(`\`${s}\``)) fail(`README: does not name skill ${s}`);
// The directory's word check refuses command-like text anywhere in the plugin: install
// steps (even in plain words), shell or package-manager commands, variables, names of
// settings or credentials files, settings names, and web addresses outside plain
// [text](target) links (those stop an update once the plugin is live).
const COMMAND_TEXT = [
  [/```/, "a code block"],
  [/(^|\s)\/plugin\b/m, "a /plugin command"],
  [/\b(install|set up|setup)\b/i, "install or set-up steps"],
  [/\b(npm|npx|pip|brew|curl|wget)\b/, "a package manager or shell command"],
  [/\$[A-Z_{]/, "a variable"],
  [/\.mcp\.json|settings\.json|CLAUDE\.md|\.env\b/, "a settings or credentials file name"],
  [/\b(locale|api key|token)\b/i, "a settings or credential name"],
  [/(?<!\]\()https?:\/\//, "a web address outside a [text](target) link"],
];
for (const f of walk(PLUGIN).filter((f) => f.endsWith(".md"))) {
  const text = readFileSync(join(root, f), "utf8");
  for (const [re, what] of COMMAND_TEXT) if (re.test(text)) fail(`${f}: contains ${what}; the directory refuses it`);
}
// The directory refuses a plugin whose server can send, publish, delete, pay or change
// access unless the README says so in plain words: every tool that writes is named there.
const WRITE_TOOLS = ["create_draft_passport", "update_profile", "delete_profile", "report_answer"];
const canChange = /## What it can change\n([\s\S]*?)\n## /.exec(readme)?.[1] ?? "";
for (const t of WRITE_TOOLS) if (!canChange.includes(`\`${t}\``)) fail(`README: "What it can change" does not name ${t}`);

if (process.argv.includes("--live")) {
  const headers = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };
  const post = (body, sid) =>
    fetch(CONNECTOR_URL, { method: "POST", headers: sid ? { ...headers, "mcp-session-id": sid } : headers, body: JSON.stringify(body) });
  const init = await post({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "plugin-check", version: plugin.version } } });
  const sid = init.headers.get("mcp-session-id") ?? undefined;
  await init.text();
  await (await post({ jsonrpc: "2.0", method: "notifications/initialized" }, sid)).text();
  const raw = await (await post({ jsonrpc: "2.0", id: 2, method: "tools/list" }, sid)).text();
  const json = JSON.parse(raw.split("\n").find((l) => l.startsWith("data: {") || l.startsWith("{")).replace(/^data: /, ""));
  const live = json.result.tools.map((t) => t.name).sort();
  const known = [...TOOLS].sort();
  if (live.join() !== known.join()) fail(`live tools differ: live [${live}] vs plugin [${known}]`);
  const topics = json.result.tools.find((t) => t.name === "registry_guidance")?.inputSchema?.properties?.topic?.enum ?? [];
  if ([...topics].sort().join() !== [...TOPICS].sort().join()) fail(`live registry topics differ: live [${topics}] vs plugin [${TOPICS}]`);
  for (const t of json.result.tools) {
    const a = t.annotations ?? {};
    if (!(a.title ?? t.title)) fail(`live tool ${t.name}: no title`);
    if (a.readOnlyHint === undefined && a.destructiveHint === undefined) fail(`live tool ${t.name}: no read-only or destructive hint`);
    if (a.readOnlyHint !== true && !WRITE_TOOLS.includes(t.name)) fail(`live tool ${t.name} writes but README "What it can change" does not name it`);
  }
}

if (failures.length) {
  console.error(failures.map((f) => `✗ ${f}`).join("\n"));
  process.exit(1);
}
console.log(`✓ plugin checks passed (${skills.length} skills${process.argv.includes("--live") ? ", live tool list" : ""})`);
