const fs = require("fs"),
  cp = require("child_process"),
  postcss = require("postcss");
const temp = "public/assets/ai-dashboard.generated.css";
cp.execFileSync(
  process.execPath,
  [
    "node_modules/@tailwindcss/cli/dist/index.mjs",
    "-i",
    "src/styles/ai-dashboard.input.css",
    "-o",
    temp,
    "--minify",
  ],
  { stdio: "inherit" },
);
const root = postcss.parse(fs.readFileSync(temp, "utf8"));
root.walkAtRules("layer", (rule) => {
  if (rule.nodes) rule.replaceWith(...rule.nodes);
  else rule.remove();
});
root.walkRules((rule) => {
  if (rule.parent.type === "atrule" && rule.parent.name.includes("keyframes"))
    return;
  if (rule.selector.includes(":root") || rule.selector.includes(":host"))
    return;
  if (rule.selector.includes("&")) return;
  rule.selectors = rule.selectors.map((s) => ".ai-dashboard " + s);
});
fs.writeFileSync(
  "public/assets/ai-dashboard.css",
  root.toString() +
    "\n" +
    fs.readFileSync("src/styles/ai-dashboard.layout.css", "utf8"),
);
fs.unlinkSync(temp);
