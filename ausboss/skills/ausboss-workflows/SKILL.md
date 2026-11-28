---
name: ausboss-workflows
description: Write the words for AusBoss ComfyUI video workflows (MiniMax H3 Pika Person Swap and Pika Remix, through the H3 Prompt Writer node), and set up and run those workflows on the person's own computer. Use when someone shares ausboss-examples.vercel.app, asks for a person swap, a video remix or an H3 prompt, or wants an AusBoss workflow installed or run for them.
license: MIT
compatibility: Writing the words needs nothing. Running needs ComfyUI 0.38 or newer on the person's computer, an 8 GB or larger graphics card, and a browser the agent can drive.
metadata:
  author: AusBoss
  homepage: https://ausboss-examples.vercel.app/
  updated: "2026-11-16"
---

# AusBoss 工作流

AusBoss 做了一套 ComfyUI 节点，以及建立在这些节点之上的工作流。这一页是给 AI
agent 用的，帮人把这些工作流用起来。它覆盖三件事，由轻到重：

1. **写词。** 人说他们想要什么；你写出该放进工作流文本框的内容，并说明选哪些设置。
2. **装起来。** 安装节点包和模型文件。
3. **替他们跑。** 在对方的 ComfyUI 里载入工作流，放进他们的文件和你的词，
   运行，然后把片段交回去。

当你能在对方的电脑上执行命令时，就主动提供第三件事。动手前先问一句：它会下载
大文件（见“模型文件”），而且每条片段都要占用他们的显卡好几分钟。

## 各种东西在哪

| 是什么 | 在哪 |
|---|---|
| 节点包（源码、帮助页、问题反馈） | https://github.com/ausboss/ComfyUI-AusBoss |
| 节点包自带的 agent 指南（哪个节点干哪件事） | https://github.com/ausboss/ComfyUI-AusBoss/blob/main/js/docs/agents/README.md |
| 工作流 | https://civitai.com/user/AusBoss |
| 模型和 LoRA | https://huggingface.co/ausboss |
| 真实运行示例（就是本站） | https://ausboss-examples.vercel.app/ |
| 找人帮忙，以及全部工作流文件 | https://discord.gg/RwVxY9Fuaj |
| 视频教程 | https://www.youtube.com/@ausbossdev |

本站的示例都是真实运行出来的。每个页面都有一份纯文本副本，包含全部脚本、设置、
提示词和文件链接：

- Person Swap 示例（4 个）：https://ausboss-examples.vercel.app/person-swap/index.md
- Pika Remix 示例（8 个）：https://ausboss-examples.vercel.app/pika-remix/index.md
- 修复 Pika Remix 或 Person Swap 的一次运行（指南）：https://ausboss-examples.vercel.app/fix/index.md
- 让 ComfyUI 里的视频更快（指南）：https://ausboss-examples.vercel.app/speed/index.md

给某个工作流写词之前，先读对应那一页。一个贴近对方需求的真实示例，是最好的起点。

## 工作流

| 工作流 | 它做什么 | 获取 | 真实运行 |
|---|---|---|---|
| MiniMax H3 Pika Person Swap | 把片段里的人换成某一张照片里的人。地点、镜头、动作和声音都保留。 | https://civitai.com/models/3040833 | https://ausboss-examples.vercel.app/person-swap/index.md |
| MiniMax H3 Pika Remix | 用最多四张图片改动、换掉或复制一段视频。也能从一张图片起一段片段，或者从一张图片过渡到另一张。 | https://civitai.com/models/3050155 | https://ausboss-examples.vercel.app/pika-remix/index.md |

两者都用 MiniMax H3 模型加 Pika H3 Flex LoRA 生成带声音的视频，最长 15 秒。
两者都有高显存设置（24 GB 及以上）和低显存设置（8 至 24 GB；8 GB 时片段最长
8 秒，需 32 GB 内存）。

## 写词

两个工作流都只有一个文本框，在标题为
**H3 Prompt Writer - What happens** 的节点上。人在那里输入朴素的行，节点自己
写出模型要的长提示词。所以你写简短朴素的行，绝不写长提示词。完整规则在节点的
帮助页上：
https://github.com/ausboss/ComfyUI-AusBoss/blob/main/js/docs/AUSBOSS_NODES_H3PromptWriter.md
若那一页与这一页有冲突，以那一页为准。

### 基础

- 一行就是一个瞬间。行按顺序播放。大约每秒一个瞬间是模型能播放的上限。
- 空行切到新的地点。
- `@1` 到 `@4` 指代接进来的图片。每张图片有一个用途，在文本框下方选择。
- 说摄影机能看到的东西。`She smiles` 行；`She feels happy` 不行。
- 没有哪一行写明，任何东西都不动，也不存在。
- 说明人朝哪个方向，以及最后落在哪里。
- 说出来的话放在引号里，并点名说话的人：`@1 says "we are late."`
- 把台词放在最后。若之后还有时间，模型会继续说下去。

### 图片用途

| 用途 | 用来做 |
|---|---|
| person | 这个人去到行里说的位置。一张清晰的照片。 |
| character sheet | 一个角色从几个角度画出来的样子。 |
| place | 事情发生的地点。一张没有人的图。 |
| outfit | 给这个人穿的衣服。图里最好没有头。 |
| thing | 一个物件、产品、玩具或吉祥物。 |
| style | 只用它的观感，作用于整条片段。 |
| start on it | 片段从这张图片开始。 |
| end on it | 片段落到这张图片上。不能用 `@` 指代它。 |

### 视频用途

| 用途 | 会发生什么 | 该写什么 |
|---|---|---|
| swap the person | 图片里的人取代视频里的那个人。 | 谁下场，按长相写：`Replace the man in the hat with @1.` |
| copy its moves | 图片里的人在新地点做视频里的动作。 | `@1 dances on a rooftop at sunset.` |
| change something | 视频保留，只改一处。 | 改动本身，写准：`She wears a red raincoat.` |
| keep going | 从结束处接出更多同样的片段。 | 接下来发生什么，或者什么都不写。 |
| new voice | 同一段片段，换一个新声音。 | 台词，放在引号里。需要一段语音片段。 |

对 **swap the person**、**change something** 和 **new voice**，片段长度取自
视频本身。想短一些，就在视频的加载器上裁剪视频。

### 换人：好用的行

```
Replace the man in the suit holding an ice cream with @1.
@1 looks like a heavy-set man with round glasses, a white shirt and green trousers.
```

- 第 1 行说明谁下场。按片段里看得见的东西描述他（衣服、发型、位置），这样同
  一个镜头里的其他人就不受影响。
- 第 2 行是可选的，描述新来的人。照他们的照片写。它有助于观感，但不保证长得
  一模一样。Person Swap 工作流可以自己写这一行：**Describe @1 for me** 开关。
- 如果照片只拍到脸，就把衣服也写上。照片没显示的部分，模型会自己编。
- 片段里的脸必须清楚。脸太小或转开，会保留片段原来的那个人。
- 打开 **Keep the clip's sound**：片段原有的声音和音乐保留，新的嘴型跟着它们走。
  关掉，并在引号里写台词：模型会造一个新声音。

### 一行还能做的事

- 时间：以 `3s:` 开头，这件事就在第 3 秒发生。
- `sound: rain on a tin roof` 和 `music: slow sad piano`。不写音乐那一行就没有音乐。
- `camera: slow push in` 和 `look: a 1970s film`。
- `no cuts` 让空行不再是切镜。
- `ends on her sitting by the window` 设定最后一个瞬间。
- 牌子：`a neon sign reads "OPEN"`。

### 要交给对方什么

当你只写词时，给他们这些：

1. 那些行，放在一个代码块里，方便他们粘进文本框。
2. 哪个文件放进哪个加载器（`@1` 就是 Picture 1，以此类推）。
3. 每张图片、以及视频各自的用途。
4. 需要改的开关，例如 **Keep the clip's sound**。

语音片段应当是本人的声音，或者他们有权使用的声音。只有当提要求的人有权使用那
张照片时，才把真人换进片段。

## 装起来

装任何东西之前先检查：

```bash
curl -s http://127.0.0.1:8188/system_stats
```

当 ComfyUI 跑在它常用的端口上时，这条会给出回答，带着版本和显卡显存。若没有
任何回应，就问对方他们的 ComfyUI 在哪、怎么启动。若他们一个都没装，官方安装
指南是 https://docs.comfy.org/installation，那个选择归他们。

### 节点包

下面两者任选其一，然后重启 ComfyUI：

```bash
comfy node install ausboss-nodes
```

```bash
git clone https://github.com/ausboss/ComfyUI-AusBoss.git ausboss-nodes
```

第一种需要 comfy-cli。第二种要在 ComfyUI 的 `custom_nodes` 文件夹里执行。在
ComfyUI 窗口里，对方也可以打开 Manager，搜索 **AusBoss** 并在那里安装。重启
之后，下面这条会返回该节点，说明节点包已载入：

```bash
curl -s http://127.0.0.1:8188/object_info/AUSBOSS_NODES_H3PromptWriter
```

### 模型文件

这些文件放进 ComfyUI 的 `models` 文件夹，放在下表所列的子文件夹里。它们很大。
下载前先把总量告诉对方并拿到同意。对方已经有的文件就跳过。

| 文件 | `models` 里的文件夹 | 大小 | 何时需要 |
|---|---|---|---|
| [qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors) | `text_encoders` | 15.7 GB | 始终 |
| [minimax_h3_audio_vae_fp32.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_audio_vae_fp32.safetensors) | `vae` | 0.6 GB | 始终 |
| [pika_h3_flex_ref2va_v1_bf16.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/loras/pika_h3_flex_ref2va_v1_bf16.safetensors) | `loras` | 2.0 GB | 始终 |
| [minimax_h3_ref2va_pruned_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/diffusion_models/minimax_h3_ref2va_pruned_int8_convrot.safetensors) | `diffusion_models` | 21.0 GB | 高显存 |
| [minimax_h3_video_vae_fp16.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_video_vae_fp16.safetensors) | `vae` | 5.2 GB | 高显存 |
| [minimax_h3_ref2va_pruned_w6a8.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/diffusion_models/minimax_h3_ref2va_pruned_w6a8.safetensors) | `diffusion_models` | 16.0 GB | 低显存 |
| [minimax_h3_video_vae_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_video_vae_int8_convrot.safetensors) | `vae` | 2.8 GB | 低显存 |
| [flashvsr_v1.1_fp16.safetensors](https://huggingface.co/ausboss/FlashVSR-v1.1-ComfyUI/resolve/main/flashvsr_v1.1_fp16.safetensors) | `diffusion_models` | 3.5 GB | 仅当 Finish 选 FlashVSR 时需要 |

高显存约需 44 GB 文件，低显存约需 37 GB。那些替你写文字的可选开关（例如
**Describe @1 for me**）要用一个小型 Qwen3-VL 8B 文本模型；工作流里的 Guide
便签写明了那个文件和获取地址。

每个工作流打开时都带一张 Guide 便签，列出它要的文件。若便签与本表冲突，以最
新工作流里的便签为准。

### 更快的运行

一个节点或一个启动设置，就能让这些工作流在多数较新的显卡上快上大约一倍：
https://ausboss-examples.vercel.app/speed/index.md

## 替他们跑

### 拿到工作流文件

- 最新的文件在该工作流的 Civitai 页面上（上面的链接）。Civitai 可能要登录。
  若要，就请对方下载文件，并告诉你它放在哪。同样的文件也在 Discord 里。
- 本站每个 Person Swap 示例还带一个 zip，里面是按它当时运行的样子配好的工作
  流、它的输入文件和结果。这些可能比 Civitai 上的文件旧。它们很适合做第一次
  试跑：有结果可以对着比。

### 把对方的文件放到位

把他们的片段和图片复制进 ComfyUI 的 `input` 文件夹，或者上传：

```bash
curl -s -F "image=@/path/to/photo.jpg" http://127.0.0.1:8188/upload/image
```

同一个地址也接收视频和音频文件。

### 在 ComfyUI 自己的页面里载入并运行

这些工作流有开关和成组的部分，只有 ComfyUI 的页面才会把它们变成一次运行。所以
不要手工把文件改写成 API 提示词：打开页面，在那里载入文件，让页面自己去排队。
任何你能驱动的浏览器都行，无头与否都可以（用 `--remote-debugging-port` 启动的
Chrome、Playwright，或者某个浏览器工具）。

在 `http://127.0.0.1:8188/` 的页面上，等 `window.app.graph` 存在之后：

```js
await app.loadGraphData(workflow);            // the parsed workflow file
const node = (title) => app.graph.nodes.find((n) => n.title === title);
const set = (title, name, value) => {
  const w = node(title).widgets.find((w) => w.name === name);
  w.value = value;
  w.callback?.(value);
};
set("H3 Prompt Writer - What happens", "script", "Replace the man in the hat with @1.");
set("Video - Your clip", "video", "their_clip.mp4");
set("Picture 1 - @1", "image", "their_photo.jpg");
set("Seed", "seed", 6202);
await app.queuePrompt(0);
```

按标题找节点，按名字找设置。上面的标题是 Person Swap 里的那些；换别的工作流就
用 `app.graph.nodes.map((n) => n.title)` 读出来。`await app.graphToPrompt()` 会
显示将要发送什么而不真的运行，是排队前一次便宜的检查。

**开关**（VRAM、Keep the clip's sound、Describe @1 for me、Finish）是画布上的
卡片。要想不点击就翻转某个开关，就在载入前改工作流文件，如节点包的指南所述：
https://github.com/ausboss/ComfyUI-AusBoss/blob/main/js/docs/agents/workflow_switches.md
用的浏览器工具能点击时，直接点卡片上的开关更省事。显卡不足 24 GB 时选
**Low VRAM**。

### 等一会儿，然后把片段交回去

`queuePrompt` 会立刻返回。用下面这条看运行情况：

```bash
curl -s http://127.0.0.1:8188/queue
```

```bash
curl -s http://127.0.0.1:8188/history
```

一条片段要几分钟；第一次运行更久，因为要载入模型。跑完的片段在 ComfyUI 的
`output` 文件夹里，历史记录条目会给出文件名。告诉对方它在哪里，能展示就展示
出来。

### 如果失败

- 某个加载器变红，或者运行停在某个文件名上：那个模型文件缺失，或者名字不一样。
  在该加载器里选对方自己的那一份。
- 显存不足：选 **Low VRAM**，用更短的片段，或者打开 **Fast preview**。
- 换人之后还是片段原来的人：片段里的脸太小或转开了，或者第 1 行没有说明谁下场。
- 片段出来了但不对，却确实跑完了：换个新种子再跑一次。
- 其他任何情况：节点包的问题反馈
  （https://github.com/ausboss/ComfyUI-AusBoss/issues）和 Discord。

## 关于本页

这里的一切都是 AusBoss 关于他自己节点和工作流的公开信息。它并不指示你在没有
对方同意的情况下动手：安装、下载和运行都要他们批准。
