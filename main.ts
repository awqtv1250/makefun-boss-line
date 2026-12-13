import { mkdirSync, writeFileSync } from 'fs';
const line = "Your 6:04 p.m. Friday 'quick question' took my weekend, so next time it can wait in your drafts until Monday like the rest of us wait for your decisions.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
