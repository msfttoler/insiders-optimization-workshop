#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { basename } from "node:path";

function parseArgs(argv) {
  const files = [];
  const options = {
    calls: 1,
    users: 1,
    days: 260,
    price: 5,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--calls") options.calls = Number(argv[++i]);
    else if (arg === "--users") options.users = Number(argv[++i]);
    else if (arg === "--days") options.days = Number(argv[++i]);
    else if (arg === "--price") options.price = Number(argv[++i]);
    else files.push(arg);
  }

  if (files.length === 0 || files.length > 2) {
    throw new Error("Usage: node tools/token-budget.mjs <before.md> [after.md] [--calls N] [--users N] [--days N] [--price N]");
  }

  for (const [key, value] of Object.entries(options)) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error(`Invalid --${key}: expected a positive number`);
    }
  }

  return { files, options };
}

function estimateTokens(text) {
  const normalized = text.trim();
  if (normalized.length === 0) return 0;

  const charEstimate = normalized.length / 4;
  const wordEstimate = normalized.split(/\s+/u).length / 0.75;
  return Math.ceil(Math.max(charEstimate, wordEstimate));
}

function money(tokens, options) {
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

function row(label, tokens, options) {
  const totals = money(tokens, options);
  return {
    label,
    tokens,
    annualTokens: totals.annualTokens,
    annualCost: totals.annualCost,
  };
}

function printRows(rows) {
  console.log("| Prompt | Estimated tokens | Annual tokens | Annual input cost |");
  console.log("|---|---:|---:|---:|");
  for (const item of rows) {
    console.log(`| ${item.label} | ${formatNumber(item.tokens)} | ${formatNumber(item.annualTokens)} | ${formatMoney(item.annualCost)} |`);
  }
}

try {
  const { files, options } = parseArgs(process.argv.slice(2));
  const rows = files.map((file) => row(basename(file), estimateTokens(readFileSync(file, "utf8")), options));

  printRows(rows);

  if (rows.length === 2) {
    const [before, after] = rows;
    const saved = before.tokens - after.tokens;
    const reduction = before.tokens === 0 ? 0 : (saved / before.tokens) * 100;
    const annualSavings = before.annualCost - after.annualCost;
    console.log("");
    console.log(`Reduction: ${formatNumber(saved)} tokens/call (${reduction.toFixed(1)}%)`);
    console.log(`Estimated annual input savings: ${formatMoney(annualSavings)}`);
  }

  console.log("");
  console.log("Note: token counts are estimates for workshop planning. Validate production prompts with your model/provider tokenizer.");
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
