export const INPUT_FOLDER_MODE = "input folder";
export const LOCAL_PATH_MODE = "local path";

export function normalizeVideoSourceMode(value) {
  return value === LOCAL_PATH_MODE ? LOCAL_PATH_MODE : INPUT_FOLDER_MODE;
}

export function normalizeVideoOptions(values, selected = "") {
  const result = [];
  for (const value of Array.isArray(values) ? values : []) {
    const text = String(value ?? "");
    if (text && !result.includes(text)) result.push(text);
  }
  const current = String(selected ?? "");
  if (current && !result.includes(current)) result.push(current);
  return result;
}

// A whole path, as a workflow may hold from when this source was a box to
// type one in. The server no longer reads one, so it counts as nothing
// picked and the hint asks for the pick.
export function isWholePath(value) {
  return /^"?(?:[\\/~]|[A-Za-z]:)/.test(String(value ?? "").trim());
}

// What the Outputs list has picked: the saved value, or nothing for a whole path.
export function pickedOutput(localPath) {
  const text = String(localPath ?? "").trim();
  return isWholePath(text) ? "" : text;
}

export function videoSourceState(mode, video, localPath) {
  const normalizedMode = normalizeVideoSourceMode(mode);
  const local = normalizedMode === LOCAL_PATH_MODE;
  const selection = local ? pickedOutput(localPath) : String(video ?? "").trim();
  return {
    mode: normalizedMode,
    selection,
    key: selection ? `${local ? "local" : "input"}:${selection}` : "",
    hint: !local
      ? "选择已上传的视频，或将视频放入 ComfyUI 的 input 文件夹。"
      : isWholePath(localPath)
        ? "重新选择视频。手动输入的路径不再读取。"
        : "ComfyUI 输出文件夹中的视频，最新在最前。",
  };
}

// Images store the folder annotation in their image widget. Only video uses local_path.
export function mediaSourceState(kind, mode, selection, localPath) {
  if (kind !== "image") return videoSourceState(mode, selection, localPath);
  const image = String(selection ?? "");
  return {
    mode: INPUT_FOLDER_MODE,
    selection: image,
    key: image,
    hint: "选择已上传的图片，或将图片拖到此节点上。",
  };
}

// The widget that holds the picked picture or clip, when there is one to
// let go of: the Clear action on the source card shows only then, and
// blanks exactly this widget (the blank state example workflows are saved
// in). A typed path from an older workflow counts as nothing picked.
export function clearSourceWidget(kind, mode, selection, localPath) {
  const source = mediaSourceState(kind, mode, selection, localPath);
  if (!source.selection) return null;
  if (kind === "image") return "image";
  return source.mode === LOCAL_PATH_MODE ? "local_path" : "video";
}
