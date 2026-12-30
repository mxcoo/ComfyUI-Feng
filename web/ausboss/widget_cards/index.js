// Widget cards for the nodes whose face was still a stack of classic canvas
// widgets. Each entry names the rows the card shows in place of those
// widgets; the card (js/shared/widget_card.mjs) hides the originals and
// mirrors them, so the backend, saved workflows and widget-to-input links
// are untouched. Rows with `when` appear only while they mean something,
// and a `group` row folds the rarely-touched settings behind one click.
import { PANEL_LABELS } from "../shared/panel_controls.mjs";
import { api } from "../../../../scripts/api.js";
import { app } from "../../../../scripts/app.js";
import { chainCallback, notifyAusbossChange } from "../shared/index.mjs";
import { formatWidgetVisibility } from "../shared/save_video_formats.mjs";
import { hideInputsInDef } from "../shared/widget_visibility.mjs";
import { castChipNames, castChips } from "../shared/h3_cast_chips.mjs";
import { FULL, fullPromptBox, isEdited, promptTab, promptTabs, simpleEditedNote } from "../shared/h3_full_prompt.mjs";
import { cameraChoiceLabel, clipSetsDuration } from "../shared/h3_duration.mjs";
import { loadImagePreview, loadImageStrip } from "../shared/load_image_strip.mjs";
import { momentStrip } from "../shared/moment_strip.mjs";
import { writerGear } from "../shared/h3_writer_gear.mjs";
import { swapReading, swapReadingFolded, swapReadingOpen, swapReadingShows } from "../shared/swap_reading.mjs";
import { mountWidgetCard } from "../shared/widget_card.mjs";
import { GRAPH_HEIGHT, videoControlGraph } from "../shared/video_control_graph.mjs";
import { copiesGrain, grainFromLinked } from "../shared/grain_auto.mjs";
import { FONT_UI, THEME } from "../shared/theme.mjs";
import { SOCKETLESS_CHOICE, SOCKETLESS_TEXT, SOCKETLESS_TOGGLE, commitWidgetValue, keepOldPromptValues, keepOldValues, markSocketless, resetUnknownValues } from "../shared/widget_card_math.mjs";
import { mediaViewQuery } from "../shared/media_list.mjs";
import { readsFill, readsFit } from "../shared/image_resize_rows.mjs";
import { gearIconSvg, openSettingsMenu } from "../shared/settings_menu.mjs";
import { SEAM_MENU, SEAM_MUTE_TITLES, isBlendIn, seamCornerReserve } from "../shared/stitch_seam.mjs";
import { NUMBER_LOOK_MENU, TEXT_LOOK_MENU, setTextLook, textLook, textLookCornerReserve } from "../shared/text_look.mjs";
import { fineEdgeLabel } from "../shared/touch_math.mjs";
import { valueToTake, wiredLimits } from "../shared/wired_limits.mjs";
import { isForeignRun } from "../shared/prompt_scope.mjs";
import { CROP_NOTE, SEARCH_NOTE, cropHint, keepRunNote, wiredSearchText } from "../shared/run_notes.mjs";
import { methodUses, runUses, vaeOptions } from "../shared/upscale_choices.mjs";

// The Source lists preview the hovered file straight from ComfyUI's /view.
const viewUrl = (value) => api.apiURL(`/view?${mediaViewQuery(value)}`);

// Film Grain's Auto: what the multiplier comes to for the picture on hand.
// The node's live stage (js/shared/live_stage.mjs) keeps Auto's own picks
// on node.__ausbossAuto once it knows the picture; until then a plain dash.
// Film Grain's Auto notes: the number each multiplier gives ("= 0.27"), from
// Auto's pick, or from the match while a picture to copy grain from is wired
// (js/shared/grain_auto.mjs keeps both).
function autoNote(node, which) {
  const picked = copiesGrain(node) ? node.__ausbossMatch : node.__ausbossAuto;
  const widget = node.widgets?.find((item) => item.name === `auto_${which}`);
  const times = Number(widget?.value);
  if (!picked || !Number.isFinite(times)) return "= -";
  if (which === "size") return `= ${Math.min(16, Math.max(0.5, picked.size * times)).toFixed(1)} px`;
  return `= ${Math.min(1, Math.max(0, picked[which] * times)).toFixed(2)}`;
}

const isMode = (name, ...modes) => (values) => modes.includes(values[name]);
// Cast Canvas · MOSS-Image and · Krea 2 share their card; Krea 2 has its
// planning steps, placement and prompt style on top.
const followsBodies = (values) => Boolean(values.follow_bodies);
function castCanvasCard(krea2) {
  return {
    minWidth: 420, first: true, hide: ["canvas", "segmenter"], socketless: ["canvas", "segmenter"],
    rows: [
      // No row: the canvas's shape and size menus set width and height, and
      // a wire (Latent Size) sets them instead. The pair stays `top` so its
      // sockets sit in the node's slot column for that wire.
      { pair: ["width", "height"], label: "Size", top: true, snap: true, pixels: true, when: () => false },
      { widget: "scene", kind: "textarea", placeholder: "整张图：场景、光线、风格", height: 56 },
      { widget: "negative", kind: "textarea", placeholder: krea2 ? "负面提示词（CFG 为 1 时不起作用）" : "负面提示词", height: 40 },
      { widget: "separation", label: "Separation", step: 0.05, decimals: 2 },
      { widget: "batch_size", label: "Batch" },
      { group: "advanced", label: "More" },
      ...(krea2 ? [
        { widget: "plan_steps", label: "规划步数", group: "advanced" },
        { widget: "placement", label: "Placement", step: 0.05, decimals: 2, group: "advanced" },
      ] : []),
      { widget: "softness", label: "Softness", suffix: "px", step: 16, snap: true, group: "advanced" },
      { widget: "follow_bodies", label: "Follow", onText: "bodies", offText: "boxes", group: "advanced" },
      { widget: "scan_step", label: "检测步", group: "advanced", when: followsBodies },
      { widget: "draft", label: "Draft", onText: "first", offText: "off", group: "advanced", when: followsBodies },
      ...(krea2 ? [{ widget: "prompt_style", label: "提示词写法", kind: "segment", group: "advanced" }] : []),
    ],
  };
}
// Load Image: the choices that read the width and height boxes.
const loadImageUsesBox = (values) => ["适配内框", "裁剪填充", "crop"].includes(values.size)
  || (values.size === "按比例裁剪" && values.ratio === "宽 : 高");
// Stitch Inpaint: Seam lives in the card's gear menu (shared/stitch_seam.mjs
// holds the menu and the rules). The gear in the card's corner opens the
// menu; a "blend in" chip beside it shows the mode at a glance and opens the
// same menu.
function seamCorner(node, card) {
  const tools = document.createElement("div");
  tools.style.cssText = "position:relative;display:flex;align-items:center;gap:5px";
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "ausboss-card-chip";
  chip.textContent = "融合过渡";
  chip.title = "接缝为融合过渡，因此不使用「修复边缘光晕」。可在齿轮菜单中修改。";
  const gear = document.createElement("button");
  gear.type = "button";
  gear.className = "ausboss-card-gear";
  gear.title = "拼接 Inpaint 设置";
  gear.innerHTML = gearIconSvg();
  const open = () => openSettingsMenu({
    scope: "stitch_inpaint",
    schema: SEAM_MENU,
    anchor: gear.getBoundingClientRect(),
    title: "拼接 Inpaint 设置",
    initial: { seam: card.values().seam, paste_onto: card.values().paste_onto },
    onChange: (values, key) => {
      if (key === "seam" || key === "paste_onto") card.setWidget(key, values[key]);
    },
  });
  gear.addEventListener("click", open);
  chip.addEventListener("click", open);
  // Under the chip, beside the muted Fix edge halo row: why it is dim.
  const note = document.createElement("div");
  note.append("未启用", document.createElement("br"), "因融合过渡");
  note.style.cssText = "position:absolute;top:33px;right:2px;text-align:right;white-space:nowrap;"
    + `color:${THEME.faint};font:9px/11px ${FONT_UI};`
    + "pointer-events:none";
  tools.append(chip, gear, note);
  return {
    element: tools,
    sync: (values) => {
      chip.hidden = !isBlendIn(values);
      note.hidden = chip.hidden;
      return seamCornerReserve(values);
    },
  };
}
// Color Match: one line under Method that says what the picked method does,
// so the short pill names need no trip to the tooltip.
const COLOR_MATCH_METHOD_HINTS = {
  lab: "移动色彩以匹配。安全的默认选项。",
  rgb: "与 lab 相同，但使用原生红绿蓝通道。",
  mkl: "用于色彩发生旋转而非仅平移的情况。",
  histogram: "精确匹配。最强、最不自然的选项。",
  kept: "用于编辑场景：将编辑前的图片作为参考图接入。",
};
function colorMatchMethodHint() {
  const element = document.createElement("div");
  element.style.cssText = "display:flex;align-items:center;height:100%;padding:0 2px;box-sizing:border-box;"
    + `color:${THEME.faint};font:11px/14px ${FONT_UI};`;
  return {
    element,
    sync: (values) => { element.textContent = COLOR_MATCH_METHOD_HINTS[values.method] ?? ""; },
  };
}
// Text, Integer and Float: the gear in the card's corner picks the node's
// look, the usual box or big and centred (shared/text_look.mjs). The look is
// kept on the node, not in a widget, so the node's inputs and saved values
// never change.
const lookCorner = (schema, title) => (node, card) => {
  const gear = document.createElement("button");
  gear.type = "button";
  gear.className = "ausboss-card-gear";
  gear.title = title;
  gear.innerHTML = gearIconSvg();
  gear.addEventListener("click", () => openSettingsMenu({
    scope: "text_look",
    schema,
    anchor: gear.getBoundingClientRect(),
    title,
    initial: { look: textLook(node) },
    onChange: (values) => {
      if (values.look === textLook(node)) return;
      setTextLook(node, values.look);
      card.refresh();
      node.graph?.setDirtyCanvas?.(true, true);
      notifyAusbossChange();
    },
  }));
  return { element: gear, sync: () => textLookCornerReserve(textLook(node)) };
};
const textLookCorner = lookCorner(TEXT_LOOK_MENU, "文字设置");
const numberLookCorner = lookCorner(NUMBER_LOOK_MENU, "数字设置");
// Upscale: a row shows only while the picked upscaler reads its setting,
// and the VAE list holds only the VAEs that suit it.
const upscaleUses = (name) => (values) => methodUses(values.upscaler, name);
const upscaleVaes = (node) => {
  const vae = node.widgets?.find((widget) => widget.name === "vae");
  const upscaler = node.widgets?.find((widget) => widget.name === "upscaler");
  const all = vae?.options?.values;
  return vaeOptions(upscaler?.value, typeof all === "function" ? all(vae) : all, { fallback: true });
};
// Save Video rows that only some formats read (crf, save_metadata).
const formatReads = (name) => (values) => formatWidgetVisibility(String(values.format))[name];

const CARDS = {
  AUSBOSS_NODES_ImageResize: {
    minWidth: 300,
    rows: [
      { widget: "target_mode", label: "Target", kind: "select",
        labels: { "width+height": "宽 × 高", longest_edge: "长边", shortest_edge: "短边", megapixels: "Megapixels", scale_factor: "缩放倍数" } },
      // Sockets for the pair sit among the node's inputs (one socket per
      // row is the rule, and a size is what people wire).
      { pair: ["width", "height"], label: "Size", prefixes: ["W", "H"], sep: "×", top: true, pixels: true, when: isMode("target_mode", "width+height") },
      { widget: "edge_length", label: "Edge", suffix: "px", when: isMode("target_mode", "longest_edge", "shortest_edge") },
      { widget: "megapixels", label: "Budget", suffix: "MP", when: isMode("target_mode", "megapixels") },
      { widget: "scale_factor", label: "Scale", suffix: "×", when: isMode("target_mode", "scale_factor") },
      { widget: "keep_proportion", label: "Fit", kind: "segment", labels: { cover_crop: "cover" }, when: readsFit },
      { widget: "fill_color", label: "Fill", kind: "color", when: readsFill },
      { widget: "divisible_by", label: "Multiple" },
      { widget: "interpolation", label: "Filter", kind: "select" },
    ],
  },
  // One node, many small jobs: a new job is a new choice in the list, and
  // its own rows show only while it is picked.
  AUSBOSS_NODES_ImageToolbox: {
    minWidth: 280,
    resetUnknown: { width: 512, height: 512, position: "左上角", move_right: 0, move_down: 0 },
    rows: [
      { widget: "job", label: "Job", kind: "select" },
      { widget: "pieces", label: "Pieces", when: isMode("job", "按间距切分图块") },
      { widget: "width", label: "Width", suffix: "px", when: isMode("job", "裁剪一块") },
      { widget: "height", label: "Height", suffix: "px", when: isMode("job", "裁剪一块") },
      { widget: "position", label: "Position", kind: "select", when: isMode("job", "裁剪一块") },
      { widget: "move_right", label: "右移", suffix: "px", when: isMode("job", "裁剪一块") },
      { widget: "move_down", label: "下移", suffix: "px", when: isMode("job", "裁剪一块") },
    ],
  },
  AUSBOSS_NODES_PauseShot: { minWidth: 260, first: true, hide: ["view"], socketless: ["view"], rows: [
    { widget: "pause", label: "Pause", onText: "等我操作", offText: "自动跑完" },
  ] },
  AUSBOSS_NODES_PhotoCamera: {
    minWidth: 260,
    rows: [
      { widget: "fov", label: "Lens", suffix: "°", step: 1, decimals: 1, title: "照片的广角范围，以角度计。在此接入 MoGe 的 Get FoV。" },
      { group: "advanced", label: "More" },
      { widget: "pad_factor", label: "裁剪边距", suffix: "×", step: 0.05, decimals: 2, group: "advanced" },
      { widget: "canvas_width", label: "360 width", suffix: "px", step: 256, snap: true, group: "advanced" },
    ],
  },
  AUSBOSS_NODES_EditLock: {
    minWidth: 300,
    rows: [
      { widget: "lock", label: "Lock", kind: "segment",
        titles: { auto: "锁定未改动的部分；整张图变化时自动让位", always: "整张图变化时也锁定", off: "不操作" } },
      { widget: "tolerance", label: "Tolerance", decimals: 2, suffix: "×" },
    ],
  },
  AUSBOSS_NODES_EditLockRestore: {
    minWidth: 300,
    rows: [
      { widget: "feather", label: "Feather", suffix: "px" },
      { widget: "remove_tint", label: "去除色偏" },
    ],
  },
  AUSBOSS_NODES_ColorMatch: {
    minWidth: 300,
    rows: [
      { widget: "strength", label: "Strength" },
      { widget: "method", label: "Method", kind: "segment", labels: { histogram: "hist" }, titles: { histogram: "histogram" } },
      { panel: colorMatchMethodHint, height: 28 },
      { widget: "reference_mode", label: "Reference", kind: "segment", labels: { reference: "reference", first_frame: "首帧" } },
      { widget: "invert_mask", label: "反转 mask" },
    ],
  },
  // One number to set: the megapixels of the finished picture, in half
  // steps. The rest has defaults that hold for the models tried and sits
  // behind More.
  AUSBOSS_NODES_TiledUpscale: {
    minWidth: 300,
    rows: [
      { widget: "megapixels", label: "Megapixels", suffix: "MP", step: 0.5, snap: true, decimals: 1, title: "成品图的尺寸。设为 0 则保持原图尺寸。" },
      { group: "advanced", label: "More" },
      { widget: "tile_megapixels", label: "分块尺寸", suffix: "MP", step: 0.5, snap: true, decimals: 1, group: "advanced" },
      { widget: "overlap", label: "Overlap", suffix: "px", group: "advanced" },
      { widget: "multiple", label: "Multiple", snap: true, step: 8, group: "advanced" },
      { widget: "max_growth", label: "重绘上限", suffix: "×", decimals: 1, group: "advanced" },
    ],
  },
  AUSBOSS_NODES_TiledUpscaleStitch: { minWidth: 260, rows: [{ widget: "keep_colors", label: "保留色彩" }] },
  AUSBOSS_NODES_StitchInpaint: {
    minWidth: 300,
    // A workflow saved before Seam existed holds the card's own empty value
    // in the slot Seam now takes; it loads as classic. One saved with Seam
    // holds it in Paste onto's slot, and loads as crop.
    resetUnknown: { seam: "classic", paste_onto: "crop", follow_changes: false, seamless_edges: false, empty_mask: "keep picture" },
    // A new node pastes the whole edit; one saved before the choice existed
    // gave the picture back, and still does.
    keepOld: { empty_mask: "keep picture" },
    // Seam and Paste onto have no row and no socket: the gear menu sets them.
    hide: ["seam", "paste_onto"],
    socketless: ["seam", "paste_onto"],
    corner: seamCorner,
    rows: [
      { widget: "color_match", label: "色调匹配" },
      { widget: "fix_edge_halo", label: "修复边缘光晕", mute: isBlendIn, muteTitle: SEAM_MUTE_TITLES.fix_edge_halo },
      { widget: "follow_changes", label: "跟随改动", mute: isBlendIn, muteTitle: SEAM_MUTE_TITLES.follow_changes },
      { widget: "seamless_edges", label: "Seamless", mute: isBlendIn, muteTitle: SEAM_MUTE_TITLES.seamless_edges },
      { widget: "empty_mask", label: "空遮罩时", labels: { "keep picture": "keep" } },
    ],
  },
  AUSBOSS_NODES_CropForInpaint: {
    minWidth: 320, runNote: CROP_NOTE,
    // A workflow saved before Stay in picture existed holds the card's own
    // empty value in the slot keep_inside now takes; it loads on, the node's
    // default and what an API prompt without keep_inside runs with.
    resetUnknown: { keep_inside: true },
    rows: [
      { widget: "context_factor", label: "Context", suffix: "×" },
      { widget: "keep_inside", label: "保持在画面内" },
      { widget: "blend_pixels", label: "Blend", suffix: "px" },
      { widget: "output_multiple", label: "Multiple" },
      { widget: "mask_grow", label: "Grow", suffix: "px" },
      { widget: "mask_blur", label: "Blur" },
      { widget: "invert_mask", label: "反转遮罩" },
      { group: "advanced", label: "目标尺寸、外扩", note: cropHint,
        noteTitle: "模型拿到的图像很小，结果常会出现锯齿或模糊。展开此处，把目标设为 1 MP 或更高。" },
      { widget: "context_pixels", label: "额外上下文", suffix: "px", group: "advanced" },
      { widget: "target_width", label: "目标宽度", suffix: "px", group: "advanced" },
      { widget: "target_height", label: "目标高度", suffix: "px", group: "advanced" },
      { widget: "target_megapixels", label: "Target", suffix: "MP", group: "advanced" },
      { widget: "rescale_algorithm", label: "Rescale", kind: "segment", group: "advanced" },
      { widget: "extend_left", label: "向左扩展", suffix: "px", group: "advanced" },
      { widget: "extend_right", label: "向右扩展", suffix: "px", group: "advanced" },
      { widget: "extend_up", label: "向上扩展", suffix: "px", group: "advanced" },
      { widget: "extend_down", label: "向下扩展", suffix: "px", group: "advanced" },
    ],
  },
  AUSBOSS_NODES_RefineMask: {
    minWidth: 300, first: true,
    // A workflow saved by a 1.x release holds the preview panel's own empty
    // value where preview now sits; it loads on, the node's default. One
    // saved by 2.x before Max hole size existed holds the card's there; it
    // loads 0, no limit, as the node ran then. detail_range and fix_threshold
    // came later still, and Remove specks, Close gaps and the two time rows
    // after them; older saves hold the card's value there.
    resetUnknown: { preview: true, max_hole_size: 0, detail_range: 12, fix_threshold: 0.01, remove_specks: 0, close_gaps: 0, grow_frames: 0, smooth_frames: 0 },
    rows: [
      { widget: "expand", label: "Expand", suffix: "px" },
      { widget: "blur", label: "Blur" },
      { group: "advanced", label: "More" },
      { widget: "fill_holes", label: "填充孔洞", group: "advanced" },
      { widget: "max_hole_size", label: "最大孔洞", suffix: "%", group: "advanced",
        mute: (values) => values.fill_holes !== true, muteTitle: "仅在「填充孔洞」开启时生效。" },
      { widget: "remove_specks", label: "清除斑点", suffix: "%", group: "advanced" },
      { widget: "close_gaps", label: "弥合间隙", suffix: "px", group: "advanced" },
      { widget: "smooth", label: "Smooth", suffix: "px", group: "advanced" },
      { widget: "grow_frames", label: "时间扩张", suffix: "fr", group: "advanced" },
      { widget: "smooth_frames", label: "时间平滑", suffix: "fr", group: "advanced" },
      { widget: "black_point", label: "黑点", group: "advanced" },
      { widget: "white_point", label: "白点", group: "advanced" },
      { widget: "edge_refine", label: "Edge", kind: "segment", labels: { "guided filter": "guided" }, group: "advanced" },
      { widget: "detail_range", label: "细节范围", group: "advanced",
        mute: (values) => values.edge_refine === "off", muteTitle: "仅在「边缘」开启时生效。" },
      { widget: "fix_threshold", label: "修复阈值", group: "advanced",
        mute: (values) => values.edge_refine !== "matting", muteTitle: "仅在「边缘」为 matting 时生效。" },
    ],
  },
  // The settings of Image Folder. Its gallery (js/image_folder) sits under
  // the card and owns the hidden `pictures` widget. The ticks on the gallery
  // write it, so it takes no link: a second text link would land there once
  // Folder is wired.
  AUSBOSS_NODES_ImageFolder: {
    minWidth: 320, first: true, hide: ["pictures"], socketless: ["pictures"],
    rows: [
      { widget: "source", label: "From", kind: "segment", labels: PANEL_LABELS.sources },
      { widget: "folder", label: "Folder", placeholder: "文件夹本身",
        button: { text: "Browse", title: "选择 ComfyUI 的 input 或 output 文件夹内的一个目录。",
          onClick: (node, state) => node.__ausbossImageFolder?.browse(state?.root?.querySelector(".ausboss-card-btn")) } },
      { widget: "subfolders", label: "Subfolders" },
      { widget: "sort", label: "Order", kind: "select" },
      { widget: "run", label: "Run", kind: "segment" },
      { widget: "position", label: "Picture", when: (values) => values.run === "每次运行" },
      { widget: "after_run", label: "运行后", kind: "segment", when: (values) => values.run === "每次运行" },
      { widget: "at_the_end", label: "最后", kind: "segment", when: (values) => values.run === "每次运行" },
    ],
  },
  // The settings of Mask by Touch. Its picture (js/mask_by_touch) sits above
  // the card and owns the hidden `touches` and `ask` widgets. The picture
  // writes both, so neither takes a link: with a socket, a text link dragged
  // over the node lit a drop target at the card's top edge.
  AUSBOSS_NODES_MaskByTouch: {
    minWidth: 400, hide: ["touches", "ask"], socketless: ["touches", "ask"],
    rows: [
      { widget: "grow", label: "Grow", suffix: "px" },
      // Half a pixel a step, a tenth with Shift.
      { widget: "soften", label: "Soften", suffix: "px", step: 0.5, decimals: 1 },
      // Off, or the model file that does it. With one file it reads off | on;
      // with more, each by its own name.
      { widget: "fine_edges", label: "精细边缘", labels: fineEdgeLabel },
      { group: "advanced", label: "More" },
      { widget: "smooth", label: "Smooth", suffix: "px", group: "advanced" },
      { widget: "fill_holes", label: "填充小孔", group: "advanced" },
      { widget: "invert", label: "Invert", group: "advanced" },
      { widget: "if_nothing", label: "若无结果", kind: "segment", group: "advanced" },
      // What a different picture coming in does to the picks.
      { widget: "new_picture", label: "新图", kind: "segment", group: "advanced" },
      { widget: "free_vram", label: "释放显存", group: "advanced" },
    ],
  },
  // The canvas size of Layout Boxes. Its canvas (js/layout_boxes) sits under
  // the card and owns the hidden `layout` widget. A picture on `background`
  // sets the size, so the row dims while one is wired, as width and height
  // are hidden on Create Bounding Boxes then.
  AUSBOSS_NODES_LayoutBoxes: {
    minWidth: 360, first: true, hide: ["layout"],
    rows: [
      { pair: ["width", "height"], label: "Canvas", prefixes: ["W", "H"], sep: "×", top: true, snap: true, linkedBy: ["background"] },
    ],
  },
  // Cast Canvas: the settings above the canvas (js/cast_canvas). The canvas
  // writes the hidden `canvas` widget, so it takes no link. Finding the
  // bodies has its own settings only while it is on.
  AUSBOSS_NODES_CastCanvasMoss: castCanvasCard(false),
  AUSBOSS_NODES_CastCanvasKrea2: castCanvasCard(true),
  AUSBOSS_NODES_MaskByName: {
    minWidth: 300, first: true, runNote: SEARCH_NOTE,
    rows: [
      { widget: "name", label: "查找", readOnlyText: wiredSearchText },
      { widget: "several", label: "有多个时", kind: "segment" },
      { widget: "grow", label: "Grow", suffix: "px" },
      { widget: "soften", label: "Soften", suffix: "px" },
      { widget: "if_nothing", label: "若无结果", kind: "segment" },
      { group: "advanced", label: "More" },
      { widget: "zoom_in", label: "放大查找", group: "advanced" },
      { widget: "threshold", label: "Sureness", group: "advanced" },
      { widget: "fill_holes", label: "填充孔洞", group: "advanced" },
      { widget: "free_vram", label: "释放显存", group: "advanced" },
    ],
  },
  AUSBOSS_NODES_FrameInterpolate: {
    minWidth: 300,
    rows: [
      { pair: ["source_fps", "target_fps"], label: "FPS", sep: "→", top: true },
      { widget: "method", label: "Method", kind: "select", labels: { "optical flow (requires cached RAFT weights)": "光流 (RAFT)" } },
      { widget: "scene_cut_threshold", label: "镜头切换" },
      { widget: "batch_size", label: "Batch" },
    ],
  },
  // Video Pieces: how a long clip is cut into pieces for a loop. Scene cut
  // only means something while pieces start at cuts.
  AUSBOSS_NODES_VideoPieces: {
    minWidth: 300,
    rows: [
      { widget: "piece_frames", label: "Piece" },
      { widget: "shared_frames", label: "Shared" },
      { widget: "split_at_cuts", label: "切镜时", onText: "新建片段", offText: "继续衔接" },
      { widget: "scene_cut_threshold", label: "镜头切换", when: (values) => values.split_at_cuts },
    ],
  },
  AUSBOSS_NODES_FlashVSRUpscale: {
    minWidth: 340,
    rows: [
      { widget: "model", label: "Model", kind: "select" },
      { widget: "scale", label: "Scale", suffix: "×", decimals: 2 },
      { widget: "color_match", label: "保留色彩" },
    ],
  },
  AUSBOSS_NODES_AlignImage: {
    minWidth: 300,
    rows: [
      { widget: "mode", label: "Mode", kind: "segment" },
      { widget: "multiple", label: "Multiple" },
      { widget: "crop_position", label: "Anchor", kind: "select", when: isMode("mode", "crop") },
      { widget: "pad_position", label: "Anchor", kind: "select", when: isMode("mode", "pad") },
      { widget: "pad_fill", label: "填充方式", kind: "segment", when: isMode("mode", "pad") },
      { widget: "pad_color", label: "填充颜色", kind: "color", when: (values) => values.mode === "pad" && values.pad_fill === "color" },
    ],
  },
  AUSBOSS_NODES_RealignToSource: {
    minWidth: 300,
    rows: [
      { widget: "fit", label: "Fit", kind: "segment",
        titles: { "zoom + shift": "水平与垂直独立缩放再加平移：Qwen 编辑时的漂移方式", affine: "同时带轻微旋转或剪切" } },
      { widget: "empty_fill", label: "空白填充", kind: "segment",
        titles: { edge: "拉伸最近边缘像素", source: "使用原图像素", gray: "纯 #808080，用于 inpaint 阶段" } },
      { widget: "max_zoom", label: "最大缩放", suffix: "%" },
    ],
  },
  // a, b and c are socket-only inputs (forceInput), so the card is the
  // expression alone; the values arrive on the node's left edge.
  AUSBOSS_NODES_MathExpression: {
    minWidth: 300,
    rows: [{ widget: "expression", label: "f(a, b, c)", placeholder: "a + b" }],
  },
  AUSBOSS_NODES_SelectEveryNth: { minWidth: 280, rows: [{ widget: "nth", label: "每隔 N 个" }, { widget: "offset", label: "Offset" }] },
  AUSBOSS_NODES_SplitBatch: { minWidth: 280, rows: [{ widget: "index", label: "在此切分" }] },
  AUSBOSS_NODES_MergeBatches: { minWidth: 300, rows: [{ widget: "on_mismatch", label: "Mismatch", kind: "segment", labels: { "resize to a": "match a", "resize to b": "match b" }, titles: { "resize to a": "将 b 缩放到 a 的尺寸", "resize to b": "将 a 缩放到 b 的尺寸", error: "停止运行" } }] },
  // Like ComfyUI's own Primitive node, both take over the limits of the
  // input they are wired to: wired to a sampler's denoise, Float stops at 1.
  // A new box also takes the value of the first input it is wired to
  // (`takesWired`), so wiring it up does not change that setting. The gear
  // picks the look; big is one large centred number.
  AUSBOSS_NODES_Integer: {
    minWidth: 260, takesWired: "value", look: textLook, corner: numberLookCorner,
    rows: [{ widget: "value", label: "Value", limits: wiredLimits, looks: { big: { height: 56 } } }],
  },
  AUSBOSS_NODES_Float: {
    minWidth: 260, takesWired: "value", look: textLook, corner: numberLookCorner,
    rows: [{ widget: "value", label: "Value", decimals: 3, trimZeros: true, limits: wiredLimits, looks: { big: { height: 56 } } }],
  },
  // The gear picks the look; big is a compact field of large centred
  // letters, for a word or two over a picture.
  AUSBOSS_NODES_Text: {
    minWidth: 300, look: textLook, corner: textLookCorner,
    rows: [{ widget: "text", kind: "textarea", placeholder: "提示词、描述或共享文本", height: 100, grow: true,
      looks: { big: { height: 62, placeholder: "在此输入" } } }],
  },
  // One line for each run. The three settings under the box say where a run
  // ends, whether a leading "1." comes off, and how many lines run at most.
  AUSBOSS_NODES_TextLines: {
    minWidth: 320,
    rows: [
      { widget: "text", kind: "textarea", placeholder: "每行一次运行", height: 100, grow: true },
      { widget: "split", label: "分隔方式", kind: "segment" },
      { widget: "remove_numbering", label: "Numbering", onText: "remove", offText: "keep" },
      { widget: "limit", label: "Limit" },
      { widget: "file", label: "File", kind: "select" },
    ],
  },
  // Many Cast Canvas pictures in one text: --- between the parts of a
  // picture, === between pictures. A .txt file can stand in for the box.
  AUSBOSS_NODES_CastPromptSets: {
    minWidth: 320,
    rows: [
      { widget: "text", kind: "textarea", placeholder: "场景\n---\n框 1\n---\n框 2\n===\n下一张图", height: 140, grow: true },
      { widget: "file", label: "File", kind: "select" },
    ],
  },
  // The seed arrives on a socket (forceInput), so the card is the prompt
  // alone, with its {a|b} choice sets.
  AUSBOSS_NODES_PromptVariations: {
    minWidth: 300,
    rows: [{ widget: "text", kind: "textarea", placeholder: "A woman in a {red|blue|green} {sweater|jacket}. One choice is picked from each set.", height: 100, grow: true }],
  },
  // All the words go in the box, and the strip under it shows when each
  // moment plays. The pictures, the video, the voice and the song arrive on
  // sockets, and each picture's job sits under the words.
  AUSBOSS_NODES_H3PromptWriter: {
    minWidth: 420,
    hide: ["job_1", "job_2", "job_3", "job_4", "video_job", "full_prompt", "model_asks"],
    socketless: ["job_1", "job_2", "job_3", "job_4", "video_job", "full_prompt", "model_asks"],
    resetUnknown: { sound: "", music: "", clip_sound: false, full_prompt: "", tidy: false, model_asks: "" },
    // The gear: which sockets show, and what the model on clip is asked.
    corner: writerGear,
    rows: [
      // Simple is the card as it always was; Full prompt shows the prompt the
      // node wrote and sends an edit made there instead (js/shared/h3_full_prompt.mjs).
      { panel: promptTabs, height: 30 },
      { panel: simpleEditedNote, height: 30, when: (values, node) => promptTab(node) !== FULL && isEdited(values) },
      { section: "H3 接收内容", when: (values, node) => promptTab(node) === FULL },
      { panel: fullPromptBox, height: 210, grow: true, when: (values, node) => promptTab(node) === FULL },
      { section: "将发生的内容", when: (values, node) => promptTab(node) !== FULL },
      {
        when: (values, node) => promptTab(node) !== FULL,
        widget: "script", kind: "textarea", height: 118, grow: true,
        placeholder: "描述将发生什么，每行一件事。图片 1 为 @1。空行切到新场景。\n\n替换：留空则替换所有人，或指定替换对象。可选的新外观写在单独一行：@1 看起来是一个金发、穿黑色连帽衫的女性。",
      },
      { panel: momentStrip, height: 76, when: (values, node) => promptTab(node) !== FULL && !swapReadingShows(values, node) },
      // A swap shows how its lines were read instead: the cast H3 gets, or plain words.
      { panel: swapReadingFolded, height: 44, when: (values, node) => promptTab(node) !== FULL && swapReadingShows(values, node) && !swapReadingOpen(node) },
      { panel: swapReading, height: 150, when: (values, node) => promptTab(node) !== FULL && swapReadingShows(values, node) && swapReadingOpen(node) },
      { widget: "sound", label: "Sound", placeholder: "（例如 雨点打窗）", when: (values, node) => promptTab(node) !== FULL },
      { widget: "music", label: "Music", placeholder: "（例如 慢板钢琴）", when: (values, node) => promptTab(node) !== FULL },
      { section: "图片与设置" },
      // The row is there once a picture or a video is plugged in.
      { panel: castChips, height: 30, when: (values, node) => castChipNames(node).length > 0 },
      { widget: "seconds", label: "Length", suffix: "s", readOnlyText: (node, values) => clipSetsDuration(node, values) ? "来自视频片段" : "", readOnlyTitle: "该视频任务使用传入的视频片段，因此不使用「时长」。" },
      { widget: "camera", label: "Camera", kind: "select", labels: cameraChoiceLabel },
      { widget: "look", label: "Look", kind: "select" },
      { group: "more", label: "More" },
      { widget: "song_start", label: "歌曲起始", suffix: "s", decimals: 1, trimZeros: true, group: "more" },
      { widget: "cut_on_beat", label: "按节拍切换", group: "more" },
      { widget: "language", label: "Language", group: "more" },
      { widget: "clip_sound", label: "片段自带音频", group: "more" },
      { widget: "tidy", label: "整理我的台词", group: "more" },
    ],
  },
  // The upscaler file and the new short edge; the clip, its sound and the
  // audio VAE arrive on sockets.
  AUSBOSS_NODES_H3UpscaleLatent: {
    minWidth: 300,
    rows: [
      { widget: "upscale_model", label: "Upscaler", kind: "select" },
      { widget: "short_edge", label: "短边", suffix: "px" },
    ],
  },
  // Saved by a 1.x release, these two hold that empty value too and open
  // with preview on, like Mask Refine.
  AUSBOSS_NODES_SelectFrame: { minWidth: 280, first: true, resetUnknown: { preview: true }, rows: [{ widget: "frame_number", label: "Frame" }] },
  AUSBOSS_NODES_LaMaInpaint: { minWidth: 280, first: true, resetUnknown: { preview: true }, rows: [{ widget: "model", label: "Model", kind: "select" }] },
  AUSBOSS_NODES_Krea2OutpaintModelPatch: {
    minWidth: 320,
    rows: [
      { widget: "placement", label: "Reference", kind: "segment", labels: { "source rectangle": "源矩形", "whole canvas": "整画布" } },
      { widget: "kv_cache", label: "KV 缓存", onText: "每次运行", offText: "每步" },
    ],
  },
  AUSBOSS_NODES_Krea2Encode: {
    minWidth: 320,
    // Older saves hand reference_size the card's empty value.
    resetUnknown: { reference_size: "small" },
    rows: [
      { widget: "prompt", kind: "textarea", placeholder: "提示词 - 描述整张成品画布", height: 96, grow: true },
      { widget: "negative_prompt", kind: "textarea", placeholder: "负向提示词（CFG 1 时忽略）", height: 44 },
      { widget: "vlm_reference", label: "VLM 参考", title: "开启时，视觉塔也会看到参考图。整画布参考的 AnyPaint 用开；源矩形参考的 Registered Outpaint 用关。需匹配 adapter 的 conditioning 契约。" },
      { widget: "reference_size", label: "参考尺寸", kind: "segment", title: "small 适合扩图和局部重绘。结果必须与参考图对齐时（例如姿势骨架）选 full。" },
    ],
  },
  AUSBOSS_NODES_LoadVideo: {
    // Frame rate, Every nth and the frame limit (as Duration) are in the timing card
    // under the player (js/load_video). The card hides them, so App mode can
    // still show them as fields.
    minWidth: 320, first: true, hide: ["upload", "every_nth", "max_frames", "force_rate"],
    rows: [
      { widget: "video", label: "Source", kind: "select", preview: { kind: "video", url: viewUrl },
        button: { text: PANEL_LABELS.load, title: "将视频上传到 ComfyUI 的 input 目录", onClick: (node) => node.widgets?.find((w) => w.name === "upload")?.callback?.() } },
      { widget: "custom_width", label: "Width", suffix: "px", title: "0 表示保持源宽度；只设一边可保持宽高比。" },
      { widget: "custom_height", label: "Height", suffix: "px", title: "0 表示保持源高度；只设一边可保持宽高比。" },
    ],
  },
  AUSBOSS_NODES_LoadAudio: {
    // The wave and Start, Duration and Ends at live in the panel under the
    // card (js/load_audio); max_seconds is the Duration there. The card
    // hides it, so App mode can still show it as a field.
    minWidth: 280, first: true, hide: ["upload", "max_seconds"],
    // Older saves hand clean_up the upload button's empty value.
    resetUnknown: { clean_up: false },
    rows: [
      { widget: "audio", label: "Source", kind: "select",
        button: { text: PANEL_LABELS.load, title: "将音频文件上传到 ComfyUI 的 input 目录", onClick: (node) => node.widgets?.find((w) => w.name === "upload")?.callback?.() } },
      { widget: "clean_up", label: "清理音频", onText: PANEL_LABELS.on, offText: PANEL_LABELS.off,
        title: "用于人声录音。开启时会剪掉首尾静音、去除哼声和嘶嘶声，并均匀音量。关闭则原样输出。" },
    ],
  },
  // Load Image: the file, then where it is in the folder and the size it
  // goes in and comes out at, then the size settings. ComfyUI's own picture
  // preview sits under the card, so its mask editor and copy and paste work
  // as they do on the stock loader.
  AUSBOSS_NODES_LoadImage: {
    minWidth: 320, first: true, hide: ["upload"],
    rows: [
      { widget: "image", label: "Source", kind: "select", preview: { kind: "image", url: viewUrl },
        button: { text: PANEL_LABELS.load, title: "将图片上传到 ComfyUI 的 input 目录", onClick: (node) => node.widgets?.find((w) => w.name === "upload")?.callback?.() } },
      { panel: loadImageStrip, height: 26 },
      { panel: loadImagePreview, height: 72 },
      { widget: "size", label: "Size", kind: "select" },
      { widget: "megapixels", label: "Megapixels", suffix: "MP", when: isMode("size", "megapixels") },
      { widget: "longest_side", label: "长边", suffix: "px", when: isMode("size", "longest side") },
      { widget: "scale", label: "Scale", suffix: "\u00d7", when: isMode("size", "scale") },
      { widget: "ratio", label: "Ratio", kind: "select", when: isMode("size", "crop to ratio") },
      { widget: "width", label: "Width", suffix: "px", when: loadImageUsesBox },
      { widget: "height", label: "Height", suffix: "px", when: loadImageUsesBox },
      { widget: "crop_from", label: "Keep", kind: "select", when: isMode("size", "crop to fill", "crop", "crop to ratio") },
      { widget: "multiple", label: "取整到", snap: true, step: 8, when: (values) => values.size !== "off" },
      { group: "more", label: "More" },
      { widget: "method", label: "Method", kind: "select", group: "more" },
      { widget: "enlarge", label: "Enlarge", group: "more" },
    ],
  },
  AUSBOSS_NODES_LoadImagePad: {
    minWidth: 340, first: true, hide: ["upload"],
    rows: [
      { widget: "image", label: "Source", kind: "select", preview: { kind: "image", url: viewUrl }, linkedBy: ["source_image"],
        button: { text: PANEL_LABELS.load, title: "将图片上传到 ComfyUI 的 input 目录", onClick: (node) => node.widgets?.find((w) => w.name === "upload")?.callback?.() } },
      { widget: "mode", label: "Fill", kind: "select" },
      { widget: "fill_color", label: "Color", kind: "color", when: isMode("mode", "color") },
      { widget: "backdrop_blur", label: "Backdrop", when: isMode("mode", "pillarbox blur") },
      { widget: "feather", label: "Feather", suffix: "px" },
      { widget: "canvas_multiple", label: "Multiple", snap: true, step: 8 },
      { widget: "target_megapixels", label: "Budget", suffix: "MP" },
      { group: "padding", label: "精确填充" },
      { widget: "pad_left", label: "Left", suffix: "px", group: "padding" },
      { widget: "pad_top", label: "Top", suffix: "px", group: "padding" },
      { widget: "pad_right", label: "Right", suffix: "px", group: "padding" },
      { widget: "pad_bottom", label: "Bottom", suffix: "px", group: "padding" },
    ],
  },
  AUSBOSS_NODES_SaveVideo: {
    // step_preview is the Preview steps switch on the player (js/save_video).
    minWidth: 320, first: true, hide: ["step_preview"],
    rows: [
      { widget: "filename_prefix", label: "Prefix", placeholder: "video" },
      { widget: "format", label: "Format", kind: "select" },
      // CRF and Metadata show only for the formats that read them; fps keeps
      // its lifted socket either way.
      { pair: ["fps", "crf"], label: "FPS · CRF", sep: "·", top: true, when: formatReads("crf") },
      { widget: "fps", label: "FPS", top: true, when: (values) => !formatReads("crf")(values) },
      { widget: "pingpong", label: "Ping-pong", onText: "正放、倒放", offText: "off" },
      { widget: "save_metadata", label: PANEL_LABELS.embed, onText: PANEL_LABELS.on, offText: PANEL_LABELS.off, when: formatReads("save_metadata"), title: "开启时将工作流嵌入视频文件，把文件拖回画布即可还原生成它的图。" },
    ],
  },
  // The strengths at the top and the bottom of the curve box. The curve
  // itself (js/strength_curve) sits above the card and owns the hidden
  // `points` widget.
  AUSBOSS_NODES_StrengthCurve: {
    minWidth: 320, hide: ["points"], socketless: ["points"],
    rows: [
      { widget: "high", label: "Top", step: 0.05, decimals: 2, title: "曲线框顶端的强度。1 为满强度。" },
      { widget: "low", label: "Bottom", step: 0.05, decimals: 2, title: "曲线框底端的强度。0 为关闭。" },
    ],
  },
  // Video ControlNet: what to follow and how hard, then Advanced. The graph
  // under Advanced (js/shared/video_control_graph.mjs) owns the hidden
  // `curve` widget: the strength over the video's time.
  AUSBOSS_NODES_VideoControlNet: {
    minWidth: 380, first: true, hide: ["curve"], socketless: ["curve"],
    rows: [
      { widget: "guide_by", label: "引导方式", kind: "segment" },
      { widget: "strength", label: "Strength", kind: "segment" },
      { widget: "custom_strength", label: "Value", step: 0.05, decimals: 2, when: (values) => values.strength === "custom" },
      { widget: "pose_of", label: "姿态用于", kind: "select", when: (values) => values.guide_by === "pose", title: "引导谁的动作。人物替换时，选择被替换的人物：仅重绘其所在部分，其余部分取自你的视频片段。" },
      { group: "advanced", label: "Advanced" },
      { panel: videoControlGraph, height: GRAPH_HEIGHT, when: (values, node) => Boolean(node?.properties?.ausboss_show_advanced) && values.guide_by !== "off" },
      { widget: "guide_steps", label: "引导前", suffix: "%", group: "advanced", title: "仅在前几步（决定动作阶段）引导。40% 保留时序，让新人物外观自由发挥。" },
      { widget: "face_points", label: "脸部关键点", group: "advanced", when: (values) => values.guide_by === "pose" },
      { widget: "hands", label: "Hands", group: "advanced", when: (values) => values.guide_by === "pose" },
      { widget: "pose_every", label: "每隔", suffix: "fr", group: "advanced", when: (values) => values.guide_by === "pose", title: "每隔 N 帧检测一次姿态，并在帧间平滑过渡。设为 2 约节省一半时间。" },
      { widget: "pose_model", label: "姿态模型", kind: "select", group: "advanced", when: (values) => values.guide_by === "pose" },
    ],
  },
  // Film Grain, Cut Out and Keep Detail show their result: the card sits
  // above the preview panel (js/input_preview), which owns the hidden
  // preview switch.
  // Auto picks the amount and size from the picture (js/shared/live_stage.mjs
  // measures it), or copies grain_from's grain (the node's run works out the
  // match); Amount, Size and, while copying, Color then read as multipliers
  // in their own boxes (auto_amount, auto_size, auto_color), so each mode
  // keeps its own numbers.
  AUSBOSS_NODES_FilmGrain: {
    minWidth: 300, first: true,
    resetUnknown: { auto: false, auto_amount: 1, auto_size: 1, auto_color: 1 },
    rows: [
      // With a picture on grain_from, Auto copies its grain: "on" reads
      // "match", and Color counts from the match too.
      { widget: "auto", label: "Auto", onText: (node) => (grainFromLinked(node) ? "match" : "on"), offText: "off" },
      { section: "1 × = 自动选择", when: (v, node) => Boolean(v.auto) && !grainFromLinked(node) },
      { section: "1 × = 匹配值", when: (v, node) => Boolean(v.auto) && grainFromLinked(node) },
      { widget: "amount", label: "Amount", when: (v) => !v.auto },
      { widget: "size", label: "Size", suffix: "px", when: (v) => !v.auto },
      { widget: "auto_amount", label: "Amount", suffix: "\u00d7", when: (v) => Boolean(v.auto), note: (node) => autoNote(node, "amount") },
      { widget: "auto_size", label: "Size", suffix: "\u00d7", when: (v) => Boolean(v.auto), note: (node) => autoNote(node, "size") },
      { widget: "roughness", label: "Roughness" },
      { widget: "color", label: "Color", when: (v, node) => !(v.auto && grainFromLinked(node)) },
      { widget: "auto_color", label: "Color", suffix: "\u00d7", when: (v, node) => Boolean(v.auto) && grainFromLinked(node), note: (node) => autoNote(node, "color") },
      { widget: "moving", label: "视频颗粒", onText: "moving", offText: "still" },
      { group: "advanced", label: "More" },
      { widget: "seed", label: "Seed", group: "advanced" },
    ],
  },
  AUSBOSS_NODES_CutOut: {
    minWidth: 300, first: true,
    rows: [
      { widget: "keep", label: "Keep", kind: "segment", labels: { white: "白部", black: "黑部" } },
      { widget: "grow", label: "Grow", suffix: "px" },
      { widget: "feather", label: "Feather", suffix: "px" },
      { widget: "clean_edges", label: "清理边缘" },
      { group: "advanced", label: "More" },
      { widget: "clear_haze", label: "去除雾感", group: "advanced" },
      { widget: "solid_above", label: "上部实色", group: "advanced" },
      { widget: "smooth_frames", label: "视频平滑", suffix: "fr", group: "advanced" },
    ],
  },
  // The settings of Upscale. Its Compare section (js/upscale) sits under the
  // card and owns the hidden `compare` and `compare_with` widgets, so
  // neither takes a link.
  AUSBOSS_NODES_Upscale: {
    minWidth: 320, first: true, hide: ["compare", "compare_with"], socketless: ["compare", "compare_with"],
    rows: [
      { widget: "upscaler", label: "Upscaler", kind: "select" },
      { widget: "scale", label: "Scale", suffix: "×", step: 0.5, trimZeros: true },
      { widget: "vae", label: "VAE", kind: "select", options: upscaleVaes, when: upscaleUses("vae") },
      { widget: "creativity", label: "Creativity", when: upscaleUses("creativity") },
      { widget: "seed", label: "Seed", when: upscaleUses("seed") },
      { widget: "color_fix", label: "色彩修复", when: upscaleUses("color_fix") },
      { widget: "video", label: "Video", when: (values) => runUses(values, "video") },
    ],
  },
  AUSBOSS_NODES_FollowVideoLatent: {
    minWidth: 400, first: true,
    rows: [
      // Five choices on one pill on purpose: custom sits beside the levels
      // it replaces and brings the strength row in under them.
      { widget: "follow", label: "Follow", kind: "segment" },
      { widget: "strength", label: "Strength", step: 0.001, decimals: 3, when: (v) => v.follow === "custom" },
    ],
  },
  // Follow Crop: the square that stays on a mask through a video, and the
  // paste that puts the redraw back.
  AUSBOSS_NODES_FollowCrop: {
    minWidth: 300, first: true,
    rows: [
      { widget: "size", label: "裁剪尺寸", suffix: "px" },
      { widget: "room", label: "Room", suffix: "×", decimals: 1 },
      { widget: "outline", label: "Outline", suffix: "%", decimals: 0 },
    ],
  },
  AUSBOSS_NODES_FollowPaste: {
    minWidth: 300, first: true,
    rows: [
      { widget: "tone_match", label: "色调匹配" },
      { widget: "motion_smear", label: "运动拖影" },
    ],
  },
  AUSBOSS_NODES_KeepDetail: {
    minWidth: 300, first: true,
    rows: [
      { widget: "detail_size", label: "细节尺寸", suffix: "px" },
      { widget: "strength", label: "Strength" },
      { widget: "color_detail", label: "Detail", onText: "颜色 + 亮度", offText: "仅亮度" },
      { group: "advanced", label: "More" },
      { widget: "edge_safe", label: "边缘保护", group: "advanced" },
    ],
  },
};

function cardWidgetNames(config) {
  return [...config.rows.flatMap((row) => row.pair ?? (row.widget ? [row.widget] : [])), ...(config.hide ?? [])];
}

app.registerExtension({
  name: "ausboss.widget_cards",
  // A prompt in API format has no saved node to configure: ComfyUI makes new
  // nodes and fills in what the prompt holds. An input it leaves out ran on
  // the old default, so the `keepOld` values go on here.
  setup() {
    const original = app.loadApiJson;
    if (typeof original !== "function" || app.__ausbossKeepOldPrompts) return;
    app.__ausbossKeepOldPrompts = true;
    app.loadApiJson = async function (prompt, ...rest) {
      const result = await original.apply(this, [prompt, ...rest]);
      try {
        const keep = Object.fromEntries(Object.entries(CARDS).filter(([, card]) => card.keepOld).map(([type, card]) => [type, card.keepOld]));
        keepOldPromptValues(app.rootGraph ?? app.graph, prompt, keep);
      } catch (error) {
        console.warn("[AusBoss] could not check an older prompt's values:", error);
      }
      return result;
    };
  },
  // The widgets of the inputs a card lists as socketless (markSocketless in
  // shared/widget_card_math.mjs): the stock ones, marked socketless so the
  // frontend gives them no input slot - no dot to draw or aim at in either
  // renderer, no row to reserve.
  getCustomWidgets() {
    return {
      // inputData is the input's spec: its options hold the choices.
      [SOCKETLESS_CHOICE](node, inputName, inputData) {
        const spec = inputData?.[1] ?? {};
        const values = Array.isArray(spec.options) ? spec.options : Array.isArray(inputData?.[0]) ? inputData[0] : [];
        const widget = node.addWidget("combo", inputName, spec.default ?? values[0], () => {}, { values });
        widget.options.socketless = true;
        return { widget };
      },
      // A BOOLEAN, as the stock toggle is made.
      [SOCKETLESS_TOGGLE](node, inputName, inputData) {
        const spec = inputData?.[1] ?? {};
        const widget = node.addWidget("toggle", inputName, Boolean(spec.default), () => {}, {});
        widget.options.socketless = true;
        return { widget };
      },
      // A one-line STRING, as the stock text widget is made.
      [SOCKETLESS_TEXT](node, inputName, inputData) {
        const spec = inputData?.[1] ?? {};
        const widget = node.addWidget("text", inputName, spec.default ?? "", () => {}, {});
        if (typeof spec.dynamicPrompts === "boolean") widget.dynamicPrompts = spec.dynamicPrompts;
        widget.options.socketless = true;
        return { widget };
      },
    };
  },
  // R (refresh model lists) gives a choice new options after the cards
  // were drawn: each card draws again, so a new model file gets its button.
  async refreshComboInNodes() {
    const root = app.rootGraph ?? app.graph;
    for (const graph of [root, ...(root?.subgraphs?.values?.() ?? [])]) {
      for (const node of graph?._nodes ?? []) node.__ausbossCard?.refresh?.();
    }
  },
  beforeRegisterNodeDef(nodeType, nodeData) {
    const config = CARDS[nodeData?.name];
    if (!config) return;
    hideInputsInDef(nodeData, cardWidgetNames(config));
    if (config.socketless?.length) {
      markSocketless(nodeData, config.socketless);
      // A workflow saved while the widget still had a socket brings the
      // empty slot back with it; an unlinked one goes again.
      chainCallback(nodeType.prototype, "onConfigure", function () {
        for (let index = (this.inputs?.length ?? 0) - 1; index >= 0; index -= 1) {
          const input = this.inputs[index];
          const linked = typeof this.isInputConnected === "function" ? this.isInputConnected(index) : input?.link != null;
          if (config.socketless.includes(input?.widget?.name) && !linked) {
            this.removeInput(index);
          }
        }
      });
    }
    if (config.resetUnknown) {
      // Positional widget values from an older save can land a value that is
      // not one of a choice's options, or not on/off for a switch; put the
      // default back before the card draws it, so the graph queues what the
      // user sees.
      chainCallback(nodeType.prototype, "onConfigure", function () {
        resetUnknownValues(this.widgets, config.resetUnknown);
      });
    }
    if (config.keepOld) {
      chainCallback(nodeType.prototype, "onConfigure", function (saved) {
        keepOldValues(this.widgets, saved, config.keepOld);
      });
    }
    if (config.runNote) {
      // `runNote`: what the last run told this card (shared/run_notes.mjs).
      // Another wire means it is no longer true.
      chainCallback(nodeType.prototype, "onExecuted", function (message) {
        if (isForeignRun()) return;
        keepRunNote(this, config.runNote, message);
        this.__ausbossCard?.refresh?.();
      });
      chainCallback(nodeType.prototype, "onConnectionsChange", function (type) {
        if (app.configuringGraph || type !== (globalThis.LiteGraph?.INPUT ?? 1)) return;
        delete this[config.runNote];
      });
    }
    if (config.takesWired) {
      // Only a box made by hand is "new": one that came with a workflow or a
      // paste was configured, and keeps the value it was saved with.
      const initial = nodeData?.input?.required?.[config.takesWired]?.[1]?.default ?? 0;
      chainCallback(nodeType.prototype, "onNodeCreated", function () { this.__ausbossNew = true; });
      chainCallback(nodeType.prototype, "onConfigure", function () { this.__ausbossNew = false; });
      chainCallback(nodeType.prototype, "onConnectionsChange", function (type, _slot, connected) {
        if (type !== (globalThis.LiteGraph?.OUTPUT ?? 2) || !connected) return;
        const widget = this.widgets?.find((entry) => entry.name === config.takesWired);
        const take = valueToTake({
          fresh: this.__ausbossNew, value: widget?.value, initial,
          wires: this.outputs?.[0]?.links?.length ?? 0, wired: wiredLimits(this),
        });
        this.__ausbossNew = false;
        if (take !== null && widget) commitWidgetValue(this, widget, take, app.canvas);
      });
    }
    chainCallback(nodeType.prototype, "onNodeCreated", function () {
      if (this.__ausbossCard) return;
      mountWidgetCard(this, config);
      const width = Math.max(this.size?.[0] || 0, config.minWidth ?? 300);
      this.setSize?.([width, this.computeSize?.()[1] || this.size?.[1] || 0]);
    });
  },
});
