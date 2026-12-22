// Copies the files the site serves into public/ before `dev` and `build`.
// Sources stay in assets/ and resume/ so they can be edited in one place.
// Only the public resume (no phone number) is copied; nothing else from resume/ is.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const copies = [
  ["assets/photo", "public/assets/photo"],
  ["assets/projects", "public/assets/projects"],
  ["assets/journey", "public/assets/journey"],
  ["assets/og", "public/assets/og"],
  [
    "resume/Sukesh_Periyasamy_Master_Resume_Public.pdf",
    "public/resume/Sukesh_Periyasamy_Master_Resume_Public.pdf",
  ],
];

for (const [from, to] of copies) {
  const source = path.join(root, from);
  const target = path.join(root, to);
  if (!fs.existsSync(source)) continue;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true });
}
