import { linkOrigin } from "./clip_rate.mjs";

// The same live-input rule used by the writer timeline: muted/bypassed
// sources do not reach this node. This inspects the wire, never media bytes.
export function linkSource(node, name) {
  const slot = node.inputs?.find((input) => input?.widget?.name === name || input?.name === name);
  if (slot?.link === null || slot?.link === undefined) return null;
  const graph = node.graph;
  const link = graph?.links?.[slot.link] ?? graph?._links?.get?.(slot.link);
  const source = graph?.getNodeById?.(link?.origin_id);
  return (source?.mode ?? 0) === 0 ? source ?? null : null;
}

// Keep in step with Python video_frames (node_h3_prompt_writer.py): H3 makes
// 5 frames plus steps of 17, at most 15 s at 24 fps, rounding a clip down.
export const H3_FPS = 24;
export function h3VideoFrames(frames) {
  const count = Math.trunc(Number(frames));
  if (!(count > 0)) return null;
  return Math.max(1, Math.floor((Math.min(count, 15 * H3_FPS) - 5) / 17)) * 17 + 5;
}

// What the clip node's face last worked out for its run ({frames,
// startSeconds, endSeconds}), or null when the clip is not that node or its
// count is only known at run time.
export function clipTimingFor(node) {
  // Through Reroutes and subgraphs, as every linked value is read.
  const timing = linkOrigin(node, "video")?.node?.__ausbossClipTiming;
  return timing && timing.frames > 0 ? timing : null;
}

// The words under "From the clip": what H3 will make of the clip's frames.
export function clipLengthWords(timing) {
  if (!timing) return null;
  const made = h3VideoFrames(timing.frames);
  const seconds = (frames) => String(Number((frames / H3_FPS).toFixed(2)));
  if (made < timing.frames) {
    const up = made + 17;
    const room = timing.roomFrames ?? Infinity;
    const stops = timing.startSeconds + made / H3_FPS;
    return {
      title: `H3 只生成 ${made} 帧，片段共 ${timing.frames} 帧 · ${seconds(made)} 秒`,
      note: `H3 会舍弃末尾 ${seconds(timing.frames - made)} 秒，停在视频第 ${String(Number(stops.toFixed(2)))} 秒处。要保留完整内容，请把片段时长设为 ${seconds(made)} 秒${up <= Math.min(room, 15 * H3_FPS) ? ` 或 ${seconds(up)} 秒` : ""}。`,
      warn: true,
    };
  }
  if (made === timing.frames) return { title: `H3 使用全部 ${made} 帧 · ${seconds(made)} 秒`, note: "片段时长已是 H3 支持的长度。", warn: false };
  return { title: `H3 生成 ${made} 帧 · ${seconds(made)} 秒`, note: `这是最短长度；片段共 ${timing.frames} 帧。`, warn: true };
}

// These video jobs keep the clip's own camera (Python MOVES_ARE and
// SWAP_VIDEO say so; a new voice or a change keeps the clip as it was shot).
// "keep going" makes new footage, so its camera is still the user's words.
const CAMERA_FROM_CLIP = ["copy its moves", "swap the person", "new voice", "change something", "swap the face", "swap the face and hair"];

// The Camera list's first choice adds no camera words. With a clip wired for
// one of those jobs that means the clip's own camera, so it reads that way.
export function cameraChoiceLabel(value, values, node) {
  if (value !== "as typed" || !node) return undefined;
  const job = node.widgets?.find((widget) => widget.name === "video_job")?.value;
  return CAMERA_FROM_CLIP.includes(job) && linkSource(node, "video") !== null ? "来自视频" : undefined;
}

// Keep in step with Python KEEPS_ITS_LENGTH. Other jobs use seconds normally.
export function clipSetsDuration(node, values) {
  return ["copy its moves", "swap the person", "new voice", "change something", "swap the face", "swap the face and hair"].includes(values.video_job)
    && linkSource(node, "video") !== null;
}
