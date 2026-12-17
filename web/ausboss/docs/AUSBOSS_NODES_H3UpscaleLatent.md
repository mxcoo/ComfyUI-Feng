# H3 Latent 放大 🆎

把一段 MiniMax H3 片段放大，好跑第二遍。它在 latent 里用 H3 latent 放大器放大片段，锁住片段自己的声音，并把新尺寸交给 H3 条件节点。随后 KSampler 以低去噪度跑一遍，把画面重绘出更多细节，而声音、以及跟着声音走的嘴部，保持原样。

## 接线好的第二遍

1. 成品片段的帧连同 H3 视频 VAE 一起送进 **VAE Encode**。
2. 那份 latent 接进 **H3 Latent 放大** 🆎，连同片段的 `audio` 和 H3 的 `audio_vae`。
3. `width`、`height` 和 `frames` 接进 H3 条件节点（MiniMax H3 Image to Video），配一段描述片段的提示词。
4. KSampler 以低去噪度（比如 0.3）取用 `latent`，VAE Decode 再把它变回帧。片段的声音原样送到 Save Video。

## 控件

- **放大器**（`upscale_model`）：MiniMax H3 latent 放大器，是 `models/latent_upscale_models` 里的一个文件，例如 `minimax_h3_latent_upscaler_3d_conv_v1_fp16.safetensors`。
- **短边**（`short_edge`）：放大后片段的短边，单位像素。长边按片段的形状跟随，两边都落到 32 的倍数，因为 H3 要求这样。当它等于或小于片段自己的短边时，尺寸保持不变，本节点只锁声音。

## 输入

- **latent**：片段的帧经 H3 视频 VAE 过 VAE Encode 得到的 latent，或某个 H3 节点的 latent（使用它的画面半边）。
- **audio**（可选）：片段的声音。它会被裁或用静音补到片段的长度，再编码并锁上。它需要 `audio_vae`。
- **audio_vae**（可选）：H3 音频 VAE。如果没有插 `audio`，片段会被锁成静音；如果某个 H3 latent 已经自带声音，就保留那份声音。

两者都不接时，声音半边留空自由变化，这只在高去噪度时才说得通。

## 输出

- **latent**：更大的画面加声音的 latent。它的噪声遮罩让采样器改动画面，同时把声音原样锁死。
- **width**、**height**：新尺寸，单位像素。
- **frames**：片段的帧数，供条件节点的时长使用。

## 行为

- 声音锁定是 ComfyUI 自带的：一张噪声遮罩，一部分给画面、一部分给声音。ComfyUI 告诉 H3 被锁住的声音是干净的，所以什么也不会被改动。
- 放大器文件只读取一次，并在多次运行之间留在内存里。它只在运行时以半精度移到显卡上，如果需要空间，其他模型会先被移出去。
- 它可以放大到任意尺寸。放大器是按大约 2 倍训练的；超过这个倍数，细节可能变柔。
- 放大器网络由 LBH-123-AI 提供（MIT 代码，Apache-2.0 权重）。本节点直接读取它的权重并自带代码。
