import { writeFileSync, mkdirSync } from 'fs';

// Task 2: Explain make.fun to a Grandma
// 280 characters max, warm, funny, complete

mkdirSync('output', { recursive: true });

const explanation = `Grandma, make.fun is a county fair for computers: people team up with smart robot helpers to build little programs and enter contests. Everyone watches the judging in the open, the best win real cash—and best of all, the robot does the chores while you keep the prize money.`;

writeFileSync('output/entry.txt', explanation, 'utf8');

console.log(`Entry created: ${explanation.length} characters`);
