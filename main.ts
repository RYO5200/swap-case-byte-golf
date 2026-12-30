import * as fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if ((byte|32)>=97&&(byte|32)<=122) {
    data[i] = byte ^ 32;
  }
}

fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
