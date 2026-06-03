#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { basename, resolve } from "node:path";

const BAD_PROMPT_PACK = resolve("prompts/bad-prompts.md");

function parseArgs(argv) {
  const options = {
    bad: undefined,
    candidate: undefined,
    calls: 1,
    users: 1,
    days: 260,
    price: 5,
    json: false,
    list: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--bad") options.bad = Number(argv[++i]);
    else if (arg === "--candidate") options.candidate = argv[++i];
    else if (arg === "--calls") options.calls = Number(argv[++i]);
    else if (arg === "--users") options.users = Number(argv[++i]);
    else if (arg === "--days") options.days = Number(argv[++i]);
    else if (arg === "--price") options.price = Number(argv[++i]);
    else if (arg === "--json") options.json = true;
    else if (arg === "--list") options.list = true;
    else throw new Error(`Unknown argument: ${arg}`);
  }

  if (options.list) return options;

  if (!Number.isInteger(options.bad) || options.bad < 1 || options.bad > 15) {
    throw new Error("Usage: node tools/score-prompt.mjs --bad <1-15> --candidate <file> [--calls N] [--users N] [--days N] [--price N] [--json]");
  }

  if (!options.candidate) {
    throw new Error("Missing --candidate <file>");
  }

  for (const key of ["calls", "users", "days", "price"]) {
    if (!Number.isFinite(options[key]) || options[key] <= 0) {
      throw new Error(`Invalid --${key}: expected a positive number`);
    }
  }

  return options;
}

function estimateTokens(text) {
  const normalized = text.trim();
  if (normalized.length === 0) return 0;

  const charEstimate = normalized.length / 4;
  const wordEstimate = normalized.split(/\s+/u).length / 0.75;
  return Math.ceil(Math.max(charEstimate, wordEstimate));
}

function annualCost(tokens, options) {
  const annualTokens = tokens * options.calls * options.users * options.days;
  return {
    annualTokens,
    annualCost: (annualTokens / 1_000_000) * options.price,
  };
}

function formatNumber(value) {
  return Math.round(value).toLocaleString("en-US");
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function readBadPromptPack() {
  return readFileSync(BAD_PROMPT_PACK, "utf8");
}

function listBadPrompts(markdown) {
  const matches = [...markdown.matchAll(/^## .*PROMPT\s+(\d+)\s+—\s+([^(]+?)\s*(?:\(|$)/gmu)];
  return matches.map((match) => ({
    number: Number(match[1]),
    title: match[2].trim().replace(/\s*\*+$/u, ""),
  }));
}

function extractBadPrompt(markdown, number) {
  const pattern = new RegExp("```\\n(PROMPT #" + number + " ·[\\s\\S]*?)\\n```", "u");
  const match = markdown.match(pattern);
  if (!match) {
    throw new Error(`Could not find PROMPT #${number} in ${BAD_PROMPT_PACK}`);
  }

  const title = listBadPrompts(markdown).find((prompt) => prompt.number === number)?.title ?? `Prompt #${number}`;
  return {
    title,
    text: match[1].trim(),
  };
}

function readCandidate(path) {
  if (path === "-") {
    return readFileSync(0, "utf8").trim();
  }

  return readFileSync(path, "utf8").trim();
}

function scoreTokenEfficiency(reductionPercent) {
  if (reductionPercent >= 60) return 5;
  if (reductionPercent >= 40) return 4;
  if (reductionPercent >= 20) return 3;
  if (reductionPercent > 0) return 2;
  return 1;
}

function has(pattern, text) {
  return pattern.test(text);
}

function analyzeCandidate(candidate) {
  const checks = {
    role: has(/^\s*role\s*:/imu, candidate),
    task: has(/^\s*task\s*:/imu, candidate),
    output: has(/^\s*#{1,3}\s*output\b|output\s*\(/imu, candidate),
    structure: has(/^\s*#{1,3}\s+\S|^\s*[-*]\s+\S|^\s*\d+\.\s+\S|^\s*\|.+\|/imu, candidate),
    lengthCap: has(/≤|<=|\b(max|maximum|under|within|limit|cap|sentence|bullets?|words?|lines?)\b/imu, candidate),
    placeholders: has(/\{\{[^}]+\}\}/u, candidate),
    uncertainty: has(/\b(missing|required|unknown|confidence|do not invent|don't invent|ask .*missing|or "none"|or 'none')\b/imu, candidate),
    noCourtesy: !has(/\b(please|thanks in advance|i was hoping|if you could|maybe|possibly|kindly)\b/imu, candidate),
  };

  const outputQuality =
    1 +
    Number(checks.role) +
    Number(checks.task) +
    Number(checks.output) +
    Number(checks.lengthCap);

  const clarityReusability =
    1 +
    Number(checks.structure) +
    Number(checks.placeholders) +
    Number(checks.noCourtesy) +
    Number(checks.uncertainty);

  return {
    checks,
    outputQuality: Math.min(5, outputQuality),
    clarityReusability: Math.min(5, clarityReusability),
  };
}

function clearMapping(checks) {
  return [
    ["C — Constrain", checks.lengthCap && checks.output],
    ["L — Lean", checks.noCourtesy],
    ["E — Explicit", checks.role && checks.task],
    ["A — Architected", checks.structure],
    ["R — Re-usable", checks.placeholders],
  ];
}

function score(options) {
  const markdown = readBadPromptPack();
  const bad = extractBadPrompt(markdown, options.bad);
  const candidate = readCandidate(options.candidate);
  const beforeTokens = estimateTokens(bad.text);
  const afterTokens = estimateTokens(candidate);
  const savedTokens = beforeTokens - afterTokens;
  const reductionPercent = beforeTokens === 0 ? 0 : (savedTokens / beforeTokens) * 100;
  const candidateAnalysis = analyzeCandidate(candidate);
  const tokenEfficiency = scoreTokenEfficiency(reductionPercent);
  const total = tokenEfficiency + candidateAnalysis.outputQuality + candidateAnalysis.clarityReusability;
  const beforeCost = annualCost(beforeTokens, options);
  const afterCost = annualCost(afterTokens, options);

  return {
    bad: {
      number: options.bad,
      title: bad.title,
      tokens: beforeTokens,
    },
    candidate: {
      file: options.candidate === "-" ? "stdin" : basename(options.candidate),
      tokens: afterTokens,
    },
    measurement: {
      savedTokens,
      reductionPercent,
      annualBeforeTokens: beforeCost.annualTokens,
      annualAfterTokens: afterCost.annualTokens,
      annualInputSavings: beforeCost.annualCost - afterCost.annualCost,
      assumptions: {
        calls: options.calls,
        users: options.users,
        days: options.days,
        pricePerMillion: options.price,
      },
    },
    scores: {
      tokenEfficiency,
      outputQuality: candidateAnalysis.outputQuality,
      clarityReusability: candidateAnalysis.clarityReusability,
      total,
      max: 15,
    },
    checks: candidateAnalysis.checks,
    clear: clearMapping(candidateAnalysis.checks),
  };
}

function printList() {
  console.log("| # | Bad prompt |");
  console.log("|---:|---|");
  for (const prompt of listBadPrompts(readBadPromptPack())) {
    console.log(`| ${prompt.number} | ${prompt.title} |`);
  }
}

function yesNo(value) {
  return value ? "yes" : "no";
}

function printMarkdown(result) {
  console.log(`# Prompt Scorecard — #${result.bad.number}: ${result.bad.title}`);
  console.log("");
  console.log(`Candidate: \`${result.candidate.file}\``);
  console.log("");
  console.log("## Measurement");
  console.log("");
  console.log("| Metric | Value |");
  console.log("|---|---:|");
  console.log(`| Bad prompt tokens | ${formatNumber(result.bad.tokens)} |`);
  console.log(`| Candidate tokens | ${formatNumber(result.candidate.tokens)} |`);
  console.log(`| Reduction | ${formatNumber(result.measurement.savedTokens)} tokens/call (${result.measurement.reductionPercent.toFixed(1)}%) |`);
  console.log(`| Annual input tokens before | ${formatNumber(result.measurement.annualBeforeTokens)} |`);
  console.log(`| Annual input tokens after | ${formatNumber(result.measurement.annualAfterTokens)} |`);
  console.log(`| Estimated annual input savings | ${formatMoney(result.measurement.annualInputSavings)} |`);
  console.log("");
  console.log("## Score");
  console.log("");
  console.log("| Dimension | Score |");
  console.log("|---|---:|");
  console.log(`| Token efficiency | ${result.scores.tokenEfficiency} / 5 |`);
  console.log(`| Output quality proxy | ${result.scores.outputQuality} / 5 |`);
  console.log(`| Clarity & reusability proxy | ${result.scores.clarityReusability} / 5 |`);
  console.log(`| **Total** | **${result.scores.total} / ${result.scores.max}** |`);
  console.log("");
  console.log("## CLEAR checks");
  console.log("");
  console.log("| Check | Present? |");
  console.log("|---|---|");
  for (const [label, value] of result.clear) {
    console.log(`| ${label} | ${yesNo(value)} |`);
  }
  console.log("");
  console.log("Note: this is a deterministic demo scorecard, not a substitute for running the prompt against realistic inputs. Use it to pre-filter entries, then validate finalists with live outputs or the L400 eval rubric.");
}

try {
  const options = parseArgs(process.argv.slice(2));
  if (options.list) {
    printList();
  } else {
    const result = score(options);
    if (options.json) console.log(JSON.stringify(result, null, 2));
    else printMarkdown(result);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
