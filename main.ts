const fs = require("node:fs");
const name = fs.readdirSync("/input")[0];
const bytes = fs.readFileSync("/input/" + name);
fs.writeFileSync("/output/" + name.replace(".in", ".out"), bytes.map(byte => ((byte | 32) - 97) >>> 0 < 26 ? byte ^ 32 : byte));
