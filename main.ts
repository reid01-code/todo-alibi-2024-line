// Exhibit A: one TODO comment, still on duty since 2024.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const alibi: string =
  "That 2024 TODO is not unfinished code, it is a load-bearing comment: three services parse it at startup and one dashboard graphs its age.";

function assertThat(fact: boolean, reason: string): asserts fact {
  if (!fact) throw new Error(`alibi rejected: ${reason}`);
}

const sentenceEnders: number = (alibi.match(/[.!?]/g) ?? []).length;
const banned: string[] = ["fix later", "coming soon", "work in progress", "next sprint"];

assertThat(alibi.length >= 40, "too short to explain two years");
assertThat(alibi.length <= 200, "the alibi itself needs a TODO now");
assertThat(!/[\r\n]/.test(alibi), "comments may sprawl; this line may not");
assertThat(/^[\x20-\x7E]+$/.test(alibi), "ASCII only, like the original comment");
assertThat(alibi.endsWith("."), "end it properly, unlike the TODO");
assertThat(sentenceEnders === 1, "one sentence, no sequel planned");
assertThat(alibi.includes("2024 TODO"), "the vintage must be named");
assertThat(alibi.includes("load-bearing comment"), "the defense rests on this phrase");
assertThat(alibi.includes("three services parse it"), "witnesses must be specific");
assertThat(alibi.includes("dashboard graphs its age"), "the dashboard is the best witness");
assertThat((alibi.match(/:/g) ?? []).length === 1, "exactly one colon, like the original TODO:");
assertThat(alibi.indexOf("2024 TODO") < alibi.indexOf("dashboard"), "the comment predates its dashboard");
assertThat(!alibi.includes("http") && !alibi.includes("@"), "no links or handles in evidence");
for (const phrase of banned) {
  assertThat(!alibi.toLowerCase().includes(phrase), `stock excuse used: ${phrase}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
assertThat(typeof outputDir === "string" && outputDir.length > 0, "MAKEFUN_OUTPUT_DIR unset");

mkdirSync(outputDir as string, { recursive: true });
const entryPath: string = resolve(outputDir as string, "entry.txt");
const payload: string = `${alibi}\n`;
writeFileSync(entryPath, payload, "utf8");

// Archaeology check: dig the file back up and compare every byte.
assertThat(readFileSync(entryPath, "utf8") === payload, "entry.txt changed under us");

process.stdout.write(payload);
