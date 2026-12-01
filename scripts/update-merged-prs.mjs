// Refreshes the merged pull request snapshot and the PR counts in the resume.
// Run by .github/workflows/update-merged-prs.yml; also works locally with GITHUB_TOKEN set.
//
// 1. Searches GitHub for samchinmaya's merged PRs to other people's repositories.
// 2. Records each one's org and repo in src/data/merged-prs.json (the site's fallback when GitHub can't be reached).
// 3. Updates the merged PR counts in resume/resume.tex for the repos listed under openSource in src/data/resume.tsx.
// 4. Writes which PRs are new to the log, the job summary and the workflow outputs.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";

const USERNAME = "samchinmaya";
const SNAPSHOT = "src/data/merged-prs.json";
const DATA = "src/data/resume.tsx";
const RESUME_TEX = "resume/resume.tex";

const headers = { Accept: "application/vnd.github+json", "User-Agent": `${USERNAME}-portfolio` };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function searchMergedPRs() {
  const query = `author:${USERNAME} is:pr is:merged -user:${USERNAME}`;
  const items = [];
  // The search API returns at most 100 per page and 1000 in total.
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(
      `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=created&order=desc&per_page=100&page=${page}`,
      { headers }
    );
    if (!res.ok) throw new Error(`GitHub search failed: ${res.status} ${await res.text()}`);
    const data = await res.json();
    if (data.incomplete_results) throw new Error("GitHub search returned incomplete results, try again later");
    items.push(...data.items);
    if (data.items.length < 100) break;
  }
  return items.map((item) => {
    const repo = item.repository_url.replace("https://api.github.com/repos/", "");
    return {
      org: repo.split("/")[0],
      repo,
      number: item.number,
      title: item.title,
      url: item.html_url,
      mergedAt: item.pull_request.merged_at ?? item.created_at,
    };
  });
}

function readText(path) {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return "";
  }
}

// The repos listed under openSource, the same set the site counts.
function listedRepos() {
  const source = readFileSync(DATA, "utf8");
  const openSource = source.slice(source.indexOf("openSource:"));
  return new Set([...openSource.matchAll(/repo:\s*"([^"]+)"/g)].map((m) => m[1]));
}

function updateResume(prs, listed) {
  const count = (repo) => prs.filter((pr) => pr.repo === repo).length;
  const total = prs.filter((pr) => listed.has(pr.repo)).length;
  const replacements = [
    [/(contributor with )\d+( merged PRs)/, total],
    [/(\\underline\{)\d+( plugin PRs\})/, count("openMF/selfservice-plugin")],
    [/(\\underline\{)\d+( MCP server PRs\})/, count("openMF/mcp-mifosx-self-service")],
  ];
  const before = readFileSync(RESUME_TEX, "utf8");
  let after = before;
  for (const [pattern, value] of replacements) {
    if (!pattern.test(after)) throw new Error(`${RESUME_TEX}: no match for ${pattern}`);
    after = after.replace(pattern, `$1${value}$2`);
  }
  if (after !== before) writeFileSync(RESUME_TEX, after);
  return { total, changed: after !== before };
}

const previousText = readText(SNAPSHOT);
const previous = previousText ? JSON.parse(previousText).prs : [];
const known = new Set(previous.map((pr) => pr.url));
const prs = (await searchMergedPRs()).sort((a, b) => b.mergedAt.localeCompare(a.mergedAt) || b.number - a.number);
const added = prs.filter((pr) => !known.has(pr.url));

const snapshot = `${JSON.stringify({ prs }, null, 2)}\n`;
const snapshotChanged = snapshot !== previousText;
if (snapshotChanged) writeFileSync(SNAPSHOT, snapshot);

const listed = listedRepos();
const resume = updateResume(prs, listed);

const lines = added.map((pr) => `- ${pr.org} · ${pr.repo}#${pr.number}: ${pr.title} (merged ${pr.mergedAt.slice(0, 10)})`);
console.log(`${prs.length} merged PRs, ${resume.total} in the listed repos, ${added.length} new`);
if (lines.length) console.log(lines.join("\n"));

if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    `### Merged PRs\n\n${resume.total} in the listed repos, ${added.length} new.\n\n${lines.join("\n")}\n`
  );
}
if (process.env.GITHUB_OUTPUT) {
  const message = added.length
    ? `docs(portfolio): add ${added.length} merged PR${added.length === 1 ? "" : "s"}\n\n${added
        .map((pr) => `- ${pr.repo}#${pr.number}: ${pr.title}`)
        .join("\n")}`
    : "docs(portfolio): refresh the merged PR snapshot";
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    `changed=${snapshotChanged || resume.changed}\nresume_changed=${resume.changed}\nmessage<<EOF\n${message}\nEOF\n`
  );
}
