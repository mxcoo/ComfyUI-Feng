# AusBoss 节点：给 AI agent 的选型指南

把这一页交给一个 AI agent，它就能给一件事挑出合适的 AusBoss 节点、把它接进工作流，并查到每个输入的说明。这页随包一起发布，所以它也在你的 ComfyUI 安装里，路径是 `custom_nodes/<本插件目录>/js/docs/agents/`。

**如果你是那个 agent：** 先在下面的表里找到要做的事，接线之前先读那个节点的帮助页。每个帮助页都是本包里的 `js/docs/<节点 id>.md`。ComfyUI 的节点帮助面板显示的也是同一页。

## 哪件事用哪个节点

| 要做的事 | 节点（id） |
|---|---|
| 按画幅和百万像素挑图片尺寸，代替 Empty Latent | Latent 尺寸（`AUSBOSS_NODES_Resolution`） |
| 缩放图片，或把尺寸对齐到某个倍数 | 图像缩放（`AUSBOSS_NODES_ImageResize`）、对齐图像（`AUSBOSS_NODES_AlignImage`） |
| 读出图片的宽度和高度 | 图像尺寸（`AUSBOSS_NODES_ImageSize`） |
| 一个节点里加载图片并定尺寸或裁剪（百万像素、最长边、宽高框、比例） | 加载图像（`AUSBOSS_NODES_LoadImage`） |
| 扩图：加载图片并在四周加空白 | 加载图像 + 扩边（`AUSBOSS_NODES_LoadImagePad`） |
| 一个节点里完成图片的旋转、裁剪和扩边 | 图像裁剪 + 旋转 + 扩边（`AUSBOSS_NODES_ImageCropRotatePad`） |
| 只对遮罩里那块做局部重绘，再贴回去 | 局部重绘裁剪（`AUSBOSS_NODES_CropForInpaint`）→ 局部重绘拼接（`AUSBOSS_NODES_StitchInpaint`） |
| 不用提示词去掉水印或某个物件 | LaMa 局部重绘（`AUSBOSS_NODES_LaMaInpaint`） |
| 打一句要什么，拿到对应的遮罩 | 按名字取遮罩（`AUSBOSS_NODES_MaskByName`） |
| 点一下那个东西，拿到遮罩 | 点选取遮罩（`AUSBOSS_NODES_MaskByTouch`） |
| 扩张、收缩、填补或平滑遮罩 | 遮罩精修（`AUSBOSS_NODES_RefineMask`） |
| 让编辑模型动图时，没动的部分保持原样 | 编辑锁（`AUSBOSS_NODES_EditLock`）→ 编辑锁还原（`AUSBOSS_NODES_EditLockRestore`） |
| 把改过的图片重新对回原图 | 与源图重新对齐（`AUSBOSS_NODES_RealignToSource`，实验性） |
| 把一张图的颜色对到另一张图上 | 颜色匹配（`AUSBOSS_NODES_ColorMatch`） |
| 给图片或视频加胶片颗粒，或抄另一张图的颗粒 | 胶片颗粒（`AUSBOSS_NODES_FilmGrain`） |
| 把图片和遮罩变成边缘干净的透明抠图 | 抠图（`AUSBOSS_NODES_CutOut`） |
| 把原图的细节贴回被磨平的编辑结果 | 保留细节（`AUSBOSS_NODES_KeepDetail`） |
| 分块放大长边很大的图片 | 分块放大（`AUSBOSS_NODES_TiledUpscale`）→ 分块放大拼接（`AUSBOSS_NODES_TiledUpscaleStitch`） |
| 对比两张图 | 图像比较 A/B（`AUSBOSS_NODES_Compare`） |
| 保存图片（PNG、无损 WebP 或 JPEG XL） | 保存图像（`AUSBOSS_NODES_SaveImage`） |
| 对文件夹里的每张图跑一遍工作流 | 图像文件夹（`AUSBOSS_NODES_ImageFolder`） |
| 一次挂一串 LoRA | LoRA 加载器（`AUSBOSS_NODES_LoraLoader`） |
| 让某个 LoRA 行或 Krea 2 的参考图强度随步数变化 | 强度曲线（`AUSBOSS_NODES_StrengthCurve`）接到 LoRA 加载器的 `curve` 或 Krea 2 编码的 `reference_curve` |
| 用大白话写出 MiniMax H3 或 Pika H3 Flex 提示词 | H3 提示词撰写（`AUSBOSS_NODES_H3PromptWriter`）：[节点帮助](../AUSBOSS_NODES_H3PromptWriter.md) |
| Krea 2 的提示词，以及 Krea 2 扩图 | Krea 2 编码（`AUSBOSS_NODES_Krea2Encode`）、Krea 2 扩图模型补丁（`AUSBOSS_NODES_Krea2OutpaintModelPatch`） |
| 加载或保存视频 | 加载视频（`AUSBOSS_NODES_LoadVideo`）、保存视频（`AUSBOSS_NODES_SaveVideo`） |
| 加载音频并只保留一部分，最长不超过给定长度 | 加载音频（`AUSBOSS_NODES_LoadAudio`） |
| 旋转、裁剪、扩边视频：单帧，或整段 | 视频裁剪 + 旋转 + 扩边 → 单帧（`AUSBOSS_NODES_VideoCropRotatePad`）、→ 片段（`AUSBOSS_NODES_VideoCropRotatePadClip`） |
| 改片段的帧率 | 帧插值（`AUSBOSS_NODES_FrameInterpolate`） |
| 把片段放大并变清晰 | FlashVSR 放大（`AUSBOSS_NODES_FlashVSRUpscale`） |
| 处理帧批次 | 选择帧、每隔 N 帧选取、拆分批次、合并批次（`AUSBOSS_NODES_SelectFrame`、`_SelectEveryNth`、`_SplitBatch`、`_MergeBatches`） |
| 每行文字跑一遍工作流，比如一串提示词 | 文本行（`AUSBOSS_NODES_TextLines`） |
| 一个共用的种子、数字或文本 | 种子、整数、浮点数、文本（`AUSBOSS_NODES_Seed`、`_Integer`、`_Float`、`_Text`） |
| 每次运行按种子从 `{a\|b\|c}` 里挑一个的提示词 | 提示词变体（`AUSBOSS_NODES_PromptVariations`） |
| 对数字做计算 | 数学表达式（`AUSBOSS_NODES_MathExpression`） |
| 在节点上显示文字，或显示正在生成的画面 | 显示文本（`AUSBOSS_NODES_ShowText`）、分步预览（`AUSBOSS_NODES_StepPreview`） |
| 跑完 3D 查看器后停下来取景，背景是 360 全景 | 暂停取景（`AUSBOSS_NODES_PauseShot`）：[节点帮助](../AUSBOSS_NODES_PauseShot.md) |
| 把 3D 模型（Pixal3D）和照片对齐：查看器用照片的机位、裁剪块用照片的镜头、照片在 360 上的位置 | 照片相机（`AUSBOSS_NODES_PhotoCamera`）：[节点帮助](../AUSBOSS_NODES_PhotoCamera.md) |
| 步与步之间释放显存 | 释放显存（`AUSBOSS_NODES_FreeMemory`） |
| 给整次运行计时 | 运行计时器（`AUSBOSS_NODES_RunTimer`） |
| 分段关掉、打开工作流的一部分 | 工作流开关（`AUSBOSS_NODES_WorkflowSwitches`）：[它自己的 agent 指南](workflow_switches.md) |
| 在画布上说明一个共用的工作流 | 工作流说明卡（`AUSBOSS_NODES_WorkflowNote`）、标注便签（`AUSBOSS_NODES_Callout`） |
| 加一小块帮助文字，或带颜色的链接按钮 | 工作流说明磁贴（`AUSBOSS_NODES_WorkflowNoteTile`）、标注图块（`AUSBOSS_NODES_CalloutTile`） |
| 在画布上摆布框和文字 | 布局框（`AUSBOSS_NODES_LayoutBoxes`） |

每个节点的显示名都以 🆎 结尾，在节点菜单里排在 `🆎 AusBoss/<分组>` 下面。在工作流文件和 API 里，节点用它自己的 id 称呼，就是上面那个 `AUSBOSS_NODES_...`。

## 改工作流之前

- **按名字读设置。** 存下来的工作流会把每个节点的设置存两遍：`widgets_values` 里按位置存一份，`widgets_values_named` 里按名字存一份。读写都按名字来，两份要同步。
- **在跑着的 ComfyUI 里看节点的输入输出：** `GET /object_info/<节点 id>` 会列出它们、类型和默认值。
- **发布之后输入名不会再改、也不会重排**，所以原先能用的工作流一直能用。
- **示例工作流里的素材加载器是空的。** 排队之前先把要用的文件填进去。

## H3 换人与片段时长

做换人（swap）时，目标选择器单独占一行。可以再加一行可选内容 `@1 looks like a woman with blonde hair and a black hoodie.`，用来描述任务 1 里接的那个替换人物；里面的编号要用真实的图片编号。这能帮上外形的表达，但不保证认得出是谁。别的任务不要加这一行。没有这一行的旧脚本行为不变。

接了视频时，**换人**、**改点什么**、**新音色**这三个任务的时长由视频决定。卡片上会显示 **取自视频**，并隐藏数字时间轴的重定时；要裁短就在上游裁片段或限长。不要拿源文件的原始元数据去推算最终帧数：上游处理过，还有 H3 的整帧取整。其它任务和视频关闭时，仍然照常用 **秒数**。

## 示例工作流

本包的 `example_workflows/` 里放的是完整工作流，每个都附一张成品图。每个开头都是一张工作流说明卡，列出它需要的模型文件和放置位置。从最接近的那一个改起，别从零搭。

## 出问题的时候

- 再读一遍节点的帮助页，有「技术细节」或「注意事项」那节的一起读。
- 搜本包的 GitHub issues：https://github.com/ausboss/ComfyUI-AusBoss/issues
- 新开 bug 报告时写清 ComfyUI 版本、控制台横幅里显示的包版本、出问题的节点，以及能复现它的最小工作流。
