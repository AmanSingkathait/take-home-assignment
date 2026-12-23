"use strict";

const fs = require("node:fs");
const path = require("node:path");

const file = process.argv[2] || path.join(__dirname, "data.csv");
const fail = (message) => {
  console.error(`Error: ${message}`);
  process.exit(1);
};
let raw;
try {
  raw = fs.readFileSync(file, "utf8");
} catch (error) {
  fail(`Cannot read ${file}: ${error.message}`);
}
const lines = raw
  .replace(/^\uFEFF/, "")
  .trim()
  .split(/\r?\n/);
if (lines.shift().trim() !== "date,prepared,sold")
  fail("Header must be date,prepared,sold");
const rows = lines.map((line, index) => {
  const match = line
    .trim()
    .match(/^(\d{4}-\d{2}-\d{2})\s*,\s*(\d+)\s*,\s*(\d+)$/);
  if (!match) fail(`Line ${index + 2}: expected date,prepared,sold`);
  const [, date, preparedText, soldText] = match;
  const prepared = Number(preparedText),
    sold = Number(soldText);
  const parsedDate = new Date(`${date}T00:00:00Z`);
  if (isNaN(parsedDate) || parsedDate.toISOString().slice(0, 10) !== date)
    fail(`Line ${index + 2}: invalid date`);
  if (
    !Number.isSafeInteger(prepared) ||
    !Number.isSafeInteger(sold) ||
    sold > prepared
  )
    fail(`Line ${index + 2}: invalid counts`);
  return { date, prepared, sold };
});
if (rows.length < 20) fail("At least 20 collected entries are required");
const daily = new Map();
for (const row of rows) {
  const total = daily.get(row.date) || { date: row.date, prepared: 0, sold: 0 };
  total.prepared += row.prepared;
  total.sold += row.sold;
  daily.set(row.date, total);
}
const recent = [...daily.values()]
  .sort((a, b) => a.date.localeCompare(b.date))
  .slice(-7);
const average = recent.reduce((sum, row) => sum + row.sold, 0) / recent.length;
const leftover =
  recent.reduce((sum, row) => sum + row.prepared - row.sold, 0) / recent.length;
const stockouts = recent.filter(
  (row) => row.prepared > 0 && row.sold === row.prepared,
).length;
console.log(
  `Based on ${recent.length} service days, ending ${recent[recent.length - 1].date}:`,
);
console.log(
  `Average sold: ${average.toFixed(1)} portions; average unsold: ${leftover.toFixed(1)}`,
);
console.log(`Suggested starting quantity: ${Math.ceil(average)} portions`);
console.log(`Possible full sell-outs: ${stockouts} service days`);
console.log(
  "Review with staff: sell-outs can hide demand; events and closures are not modeled.",
);
