# Canteen portion planner

Provisional tool for estimating a starting quantity of one canteen item.

## Data

data.csv contains 20 synthetic entries for demonstration only, not self-collected observations. Replace them with real observations for the assignment.

Each row is one non-overlapping batch of the same item: date (YYYY-MM-DD), portions prepared, portions sold from that batch. Use non-negative whole numbers; sold cannot exceed prepared. Multiple batches can share a date. Keep the exact header date,prepared,sold.

## Run

With Node.js 18 or later, open a terminal in this folder and run: node portion_planner.js No packages are needed. Pass a different CSV path as the first argument if desired.

## Method and limits

The tool totals batches by date and rounds up average daily sales over the latest seven recorded dates. If fewer than seven dates exist, it uses all of them. Sell-outs can hide demand; holidays, events and closures are not modeled. Review the estimate with the person using it. Real output is pending collected data.

## Still needed

The real person, place, fieldwork, self-collected data, research, reflection and submission remain to be completed.

## Synthetic demo

demo-synthetic.csv contains invented values for demonstration only, not self-collected observations. Run: node portion_planner.js demo-synthetic.csv

Synthetic result: 48 portions suggested; average sold 47.3, average unsold 2.9, with one possible sell-out in the last seven service days.