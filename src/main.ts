// main.ts — CLI of ARA 1837 Group Trip Coordinator.
//   bin/ara1837 demo | plan exemplo/group.json | grafico [file.svg] | serve | --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, DEMO, report, graficoSvg, type Input } from "./core.ts";
import { servir } from "./servidor.ts";

export function main(argv: string[]): number {
  const args: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--lang") { i++; continue; }
    args.push(argv[i]);
  }
  const cmd = args[0] || "demo";
  if (cmd === "--version" || cmd === "version") { console.log("ara1837 1.0.0"); return 0; }
  if (cmd === "demo") { process.stdout.write(report(analyze(DEMO))); return 0; }
  if (cmd === "plan" || cmd === "analyze") {
    if (!args[1]) { console.error("usage: ara1837 plan exemplo/group.json"); return 2; }
    const input = JSON.parse(readFileSync(args[1], "utf-8")) as Input;
    process.stdout.write(report(analyze(input)));
    return 0;
  }
  if (cmd === "grafico") {
    const svg = graficoSvg(analyze(DEMO));
    if (args[1]) { writeFileSync(args[1], svg); console.log("wrote " + args[1]); }
    else process.stdout.write(svg);
    return 0;
  }
  if (cmd === "serve") { servir(); return 0; }
  console.error("commands: demo | plan <file.json> | grafico [file.svg] | serve | --version");
  return 2;
}
if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  process.exitCode = main(process.argv.slice(2));
}
