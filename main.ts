const fs = require("node:fs");
const file = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + file);
fs.writeFileSync("/output/" + file.replace(".in", ".out"), data.map((byte) => ((byte | 32) - 97) >>> 0 < 26 ? byte ^ 32 : byte));
