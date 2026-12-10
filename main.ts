// Letter to Your Future Self: One Crypto Lesson
// Writes the letter to /output/entry.txt. Deterministic, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Dear future me,

Remember the night you sat on the kitchen floor at 3 a.m., thumb over the sell button, everything down 70%? You didn't press it. You put the phone down, made tea, and waited for morning.

That wait is the lesson. The worst decisions don't arrive as panic — they arrive as relief, at 3 a.m., dressed as "cutting your losses." Sleep first. If you still want to sell in daylight, sell then. Never let a red candle at 3 a.m. decide for you.

— Past you`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
console.log(`Wrote /output/entry.txt (${letter.length} characters)`);
