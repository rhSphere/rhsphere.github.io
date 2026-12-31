---
title: 随笔排版模板（草稿示例）
date: 2026-12-30
summary: 这是一篇默认开启 draft 的本地模板，线上构建会自动隐藏，改为 false 即可公开。
tags: [随笔]
draft: true
---

把 `draft: true` 改成 `draft: false`，或者在 `src/content/notes/` 目录下新建任意 `.md` 文件，推送到 `main` 分支后就会自动出现在首页与 `/notes/` 列表中。

## 支持常用 Markdown 语法

> 引用段落会自动应用暖色左边框，亮色和深色主题下都保持舒适对比度。

- 支持普通无序与有序列表
- 支持行内代码标识如 `aha.rhsphere.com`
- `date`、`summary`、`tags` 均为可选项，不想带日期写常青笔记也可以直接省略 `date`

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, aha.rhsphere.com")
}
```
