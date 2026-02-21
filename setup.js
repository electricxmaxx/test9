#!/usr/bin/env node
/**
 * setup.js — copies Scramjet dist files to the static directory
 * Run after `npm install`
 */

const fs = require("fs");
const path = require("path");

const possiblePaths = [
  "node_modules/scramjet-core/dist",
  "node_modules/@mercuryworkshop/scramjet/dist",
  "node_modules/scramjet/dist",
];

const outDir = path.join(__dirname, "static", "scramjet");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

let found = false;
for (const p of possiblePaths) {
  const full = path.join(__dirname, p);
  if (fs.existsSync(full)) {
    const files = fs.readdirSync(full);
    files.forEach((file) => {
      fs.copyFileSync(path.join(full, file), path.join(outDir, file));
    });
    console.log(`✅ Copied Scramjet files from ${p} → static/scramjet/`);
    found = true;
    break;
  }
}

if (!found) {
  console.warn("⚠️  Scramjet dist not found in node_modules.");
  console.warn("   Install it manually: npm install scramjet-core");
  console.warn("   Or get the latest from: https://github.com/MercuryWorkshop/scramjet");
}
