// Stitch Inpaint's Seam choice as its widget card shows it: the data and
// decisions only (tests/stitch_seam.test.mjs); js/widget_cards/index.js
// builds the DOM.
//
// Seam has no row on the card. A gear in the card's top-right corner opens a
// menu that sets it, a "blend in" chip beside the gear shows it at a glance,
// and blend in mutes Fix edge halo, the one row only the classic seam reads:
// it stays in place, dimmed, so the node keeps its height in either mode.
// Tone match works in both seams.

// The backend's choices, in its order; the first is the default.
export const SEAM_CHOICES = ["classic", "融合"];
export const PASTE_ONTO_CHOICES = ["crop", "original"];

// The gear menu (js/shared/settings_menu.mjs). persist: false - the choice
// belongs to this node and is never a default for new ones.
export const SEAM_MENU = [
  {
    key: "seam",
    label: "Seam",
    type: "choice",
    options: SEAM_CHOICES,
    default: SEAM_CHOICES[0],
    persist: false,
    hint: "新区域如何与你的画面融合。存储在此节点上。",
    optionHints: {
      classic: "旧工作流使用的羽化粘贴，并带色调匹配。",
      "blend in": "适用于外扩图和旋转图；色调匹配仍然有效。",
    },
  },
  {
    key: "paste_onto",
    label: "粘贴到",
    type: "choice",
    options: PASTE_ONTO_CHOICES,
    default: PASTE_ONTO_CHOICES[0],
    persist: false,
    hint: "结果落在哪里。存储在此节点上。",
    optionHints: {
      crop: "返回带框画面，与以往一致。",
      original: "你在裁剪+旋转+填充里手工裁剪后的整张图。",
    },
  },
];

export function isBlendIn(values) {
  return values?.seam === "融合";
}

// Hover hints on the rows blend in does not read.
export const SEAM_MUTE_TITLES = {
  fix_edge_halo: "融合模式不使用修边缘光晕。在齿轮菜单中将接缝切回经典模式即可使用。",
  follow_changes: "融合模式不使用跟随变化。在齿轮菜单中将接缝切回经典模式即可使用。",
  seamless_edges: "融合模式不使用无缝边缘。在齿轮菜单中将接缝切回经典模式即可使用。",
};

// Room the corner tools take from every row's control, so the controls keep
// one right edge: the gear alone, or the gear with the chip and its note.
export function seamCornerReserve(values) {
  return isBlendIn(values) ? 84 : 30;
}
