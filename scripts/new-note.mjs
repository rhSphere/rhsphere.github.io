import fs from "node:fs";
import path from "node:path";

const rawTitle = process.argv.slice(2).join(" ").trim() || "未命名随笔";
const today = new Date().toISOString().slice(0, 10);
const safeSlug = rawTitle
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, "-")
  .replace(/^-+|-+$/g, "");

const fileName = `${today}-${safeSlug || "note"}.md`;
const notesDir = path.resolve("src/content/notes");
const targetPath = path.join(notesDir, fileName);

fs.mkdirSync(notesDir, { recursive: true });

if (fs.existsSync(targetPath)) {
  console.error(`文件已存在 -> ${targetPath}`);
  process.exit(1);
}

const template = `---
title: ${rawTitle}
date: ${today}
summary: ""
tags: []
draft: false
---

在这里开始写正文……
`;

fs.writeFileSync(targetPath, template, "utf8");
console.log(`已创建随笔 -> ${targetPath}`);
