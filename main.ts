import { mkdirSync, writeFileSync } from 'node:fs';
// The unsent reply, saved for a braver Monday.
const entryText = "Since my last three weekends became your 'quick questions,' I'm promoting your 6 p.m. Friday messages to Monday-morning problems.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entryText, 'utf8');
