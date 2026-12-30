# 人物画布提示词组 🆎

在一段文本里为人物画布写多张画面。每张画面包含一个场景，以及最多三个框各自的文案。运行一次就会生成所有画面。

## 如何使用

1. 在文本框里输入画面。单独一行 `---` 会切换到同一张画面的下一部分：先是场景，然后是框 1、框 2 和框 3。单独一行 `===` 开始下一张画面。
2. 把 `scene` 接到人物画布的 `scene` 输入，把 `box_1`、`box_2` 和 `box_3` 接到它的 `caption_1`、`caption_2` 和 `caption_3`。
3. 排队一次。画布、采样器和保存会为每张画面各运行一次。

```text
Photo of two friends at a cafe table on a sunny terrace.
---
A man with short dark hair in a grey linen shirt, holding a coffee cup.
---
A woman with long auburn hair in a yellow dress, laughing.
===
Photo of two friends walking down a rainy street at night.
---
A man in a long black coat, carrying an umbrella.
---
A woman in a red raincoat, smiling at him.
```

留空或省略的部分，会沿用画布上对应框里已经输入的内容。所以一张画面可以只改变场景，让人物保持不变。

想把画面保存在文件里，就把它存成 `.txt` 文件放到 ComfyUI 的 `input` 文件夹，然后在**文件**里选中它。文件会替代文本框。

## 每个文件保留自己的提示词

把 `number` 接到 保存图像 🆎 的 `prompt_number` 输入。这样每张保存的图片只包含生成它的那条提示词，而不是整个列表；把它拖回 ComfyUI 时，恢复的也只有那张画面的文字。

## 输出

- `scene`、`box_1`、`box_2`、`box_3`：每张画面各一段文字。
- `number`：这是第几张画面，从 1 开始。
- `count`：文本总共生成多少张画面。

## 技术细节

- 由三个或更多 `-` 或 `=` 组成的行算作分隔，行两边带空格也算。
- 一张画面最多有四部分（场景和三个框）；超过就是错误，并会显示是哪张画面。
- 这些输出是列表，所以它们之后的每个节点都会为每张画面运行一次。
- 文本逐行 🆎 也有对应的 **--- 分隔** 拆分，用于普通的提示词列表。
