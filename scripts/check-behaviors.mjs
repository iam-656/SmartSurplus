import fs from "node:fs";
import path from "node:path";

const testRoots = ["tests/unit", "tests/integration", "tests/acceptance", "supabase/tests/database"];
const bIdPattern = /\b(B-\d{2})\b/g;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else if (/\.(spec\.ts|test\.ts|test\.sql)$/.test(entry.name)) results.push(full);
  }
  return results;
}

const foundIds = new Set();
for (const root of testRoots) {
  for (const file of walk(root)) {
    const content = fs.readFileSync(file, "utf8");
    let match;
    while ((match = bIdPattern.exec(content)) !== null) {
      foundIds.add(match[1]);
    }
  }
}

console.log(`check-behaviors: found ${foundIds.size} behavior IDs referenced in tests:`, [...foundIds].sort().join(", "));

