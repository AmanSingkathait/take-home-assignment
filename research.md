\# Research: Canteen Portion Planner

\## Problem

\- Location: \[Actual canteen name and location\]

\- Person affected: \[Name and role of the canteen operator\]

\- Food preparation quantities are difficult to estimate when demand varies from day to day.

\- \[Describe what you personally observed in the past week.\]

\- Goal: Help the operator estimate how many portions to prepare while reducing unsold food and potential shortages.

\## Existing Solutions

1\. Paper-based food waste logs

   - Simple to maintain and inexpensive.

   - However, they record past waste rather than automatically estimating future preparation quantities.

2\. EPA Food and Packaging Waste Prevention Tool

   - Tracks food waste and generates summaries.

   - Its recommended tracking period and broader reporting requirements are more involved than a lightweight, single-item portion planner.

\## Research Sources

\### 1. US EPA — Tools for Preventing and Diverting Wasted Food

<https://www.epa.gov/sustainable-management-food/tools-preventing-and-diverting-wasted-food>

\- Measuring food waste helps identify preventable losses.

\- Daily records reveal patterns of over-preparation.

\- This supports recording prepared and sold quantities by date.

\### 2. WRAP — How to Conduct a Waste Audit in a Hospitality Business

<https://businessofrecycling.wrap.ngo/recycling-guide/hospitality/planning-your-hospitality-business-recycling-needs/how-to-conduct-a-waste-audit-for-a-hospitality-business>

\- Waste audits help identify where and how much waste is generated.

\- Repeated measurements account for busier and quieter days.

\- This supports using several days of observations rather than relying on a single day.

\## Proposed Solution

A lightweight Node.js tool that reads a CSV containing date, portions prepared, and portions sold. It estimates the next preparation quantity using average daily sales across the latest seven recorded dates and reports potential waste and sell-outs.

\## Limitations

The estimate does not account for holidays, events, sudden demand changes or demand lost after a sell-out. It supports the operator's decision rather than replacing it.