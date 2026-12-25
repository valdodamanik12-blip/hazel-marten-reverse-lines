import fs from "node:fs";

const { MAKEFUN_INPUT_DIR = "/input", MAKEFUN_OUTPUT_DIR = "/output" } = process.env;
const [fileName] = fs.readdirSync(MAKEFUN_INPUT_DIR);
const text = fs.readFileSync(MAKEFUN_INPUT_DIR + "/" + fileName, "utf8");
const lines = text.replace(/\n$/, "").split("\n");
const result = text ? lines.map((line) => [...line].reverse().join("")).join("\n") + "\n" : "";
fs.writeFileSync(MAKEFUN_OUTPUT_DIR + "/" + fileName.replace(".in", ".out"), result);
