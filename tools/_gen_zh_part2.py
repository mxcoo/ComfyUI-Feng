import json

# Part-02 translations: web/ausboss/shared/transform_editor.mjs (186 strings)
# Untranslated code constants kept as-is: CSS classes, selectors, font strings, dropdown values

t = {}

# === Toggle / settings ===
t["web/ausboss/shared/transform_editor.mjs#123:4656"] = "在图片上显示 mask"
t["web/ausboss/shared/transform_editor.mjs#124:4729"] = "青色覆盖模型绘制的区域：MaskEditor 中绘制的 mask，或 PNG 的透明部分。"

# Dropdown values - keep as-is (per AGENTS.md rule 7)
t["web/ausboss/shared/transform_editor.mjs#371:26605"] = "input folder"
t["web/ausboss/shared/transform_editor.mjs#374:26770"] = "frame index"

t["web/ausboss/shared/transform_editor.mjs#392:27526"] = "无法加载文件。"

# Dropdown value - keep as-is
t["web/ausboss/shared/transform_editor.mjs#398:27912"] = "input folder"

t["web/ausboss/shared/transform_editor.mjs#438:29660"] = "从 ComfyUI 的 input 文件夹选择文件，或加载新的 "
t["web/ausboss/shared/transform_editor.mjs#439:29748"] = "从 ComfyUI 的 output 文件夹选择已渲染的 "
t["web/ausboss/shared/transform_editor.mjs#439:29773"] = "。"
t["web/ausboss/shared/transform_editor.mjs#456:30470"] = "选择文件…"
t["web/ausboss/shared/transform_editor.mjs#456:30489"] = "选择输入视频…"
t["web/ausboss/shared/transform_editor.mjs#457:30527"] = "选择输入 "
t["web/ausboss/shared/transform_editor.mjs#472:31051"] = "选择输出 "
t["web/ausboss/shared/transform_editor.mjs#473:31091"] = "选择输出 "
t["web/ausboss/shared/transform_editor.mjs#475:31169"] = "s 显示在这里"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#491:31779"] = "ausboss-transform-button ausboss-transform-file ausboss-transform-source-action"

t["web/ausboss/shared/transform_editor.mjs#502:32389"] = "清除：取消选择 "
t["web/ausboss/shared/transform_editor.mjs#502:32415"] = "；节点回到空状态。"
t["web/ausboss/shared/transform_editor.mjs#581:35703"] = "裁剪 + 旋转 + 填充 🆎"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#598:36231"] = "ausboss-transform-button ausboss-transform-gear"

t["web/ausboss/shared/transform_editor.mjs#600:36322"] = "图片裁剪 + 旋转 + 填充设置"
t["web/ausboss/shared/transform_editor.mjs#607:36610"] = "图片裁剪 + 旋转 + 填充设置"
t["web/ausboss/shared/transform_editor.mjs#666:38965"] = "裁剪、填充与缩放"
t["web/ausboss/shared/transform_editor.mjs#682:39602"] = "隐藏比例、适配、对齐、填充、羽化、居中与缩放设置"
t["web/ausboss/shared/transform_editor.mjs#683:39678"] = "显示比例、适配、对齐、填充、羽化、居中与缩放设置"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#737:42066"] = "ausboss-transform-group ausboss-transform-limits"

t["web/ausboss/shared/transform_editor.mjs#743:42455"] = "片段长度限制"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#747:42685"] = "ausboss-transform-row ausboss-transform-canvas-row"

t["web/ausboss/shared/transform_editor.mjs#758:43206"] = "片段最短时长，单位秒。0 为关。更短的片段会增长到此时长；短于此的视频原样使用。"
t["web/ausboss/shared/transform_editor.mjs#759:43356"] = "片段最长时长，单位秒。0 为关。更长的片段或整个视频会被裁剪到此时长。"
t["web/ausboss/shared/transform_editor.mjs#781:44191"] = "隐藏片段长度限制"
t["web/ausboss/shared/transform_editor.mjs#781:44223"] = "显示片段长度限制：片段可设的最短与最长时长"
t["web/ausboss/shared/transform_editor.mjs#788:44562"] = "片段保持 "
t["web/ausboss/shared/transform_editor.mjs#788:44593"] = "无限制：片段按你设置的时长"

# Dropdown value - keep as-is
t["web/ausboss/shared/transform_editor.mjs#839:46960"] = "frame index"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#857:47904"] = "ausboss-transform-button ausboss-transform-open"

t["web/ausboss/shared/transform_editor.mjs#857:47955"] = "打开编辑器"
t["web/ausboss/shared/transform_editor.mjs#858:48043"] = "重置裁剪"
t["web/ausboss/shared/transform_editor.mjs#859:48078"] = "重新显示整张图片；旋转、填充和时间线保留。若锁已开，为保持形状添加的边带也一并移除。"
t["web/ausboss/shared/transform_editor.mjs#862:48387"] = "重置旋转、裁剪与填充，并关闭锁。填充、羽化、对齐与时间线保留。"
t["web/ausboss/shared/transform_editor.mjs#919:51529"] = "打开编辑器"
t["web/ausboss/shared/transform_editor.mjs#1028:56896"] = "裁剪 + 旋转 + 填充 🆎"

# CSS classes - keep as-is
t["web/ausboss/shared/transform_editor.mjs#1126:61072"] = "ausboss-transform-aspect ausboss-transform-aspect-flip"
t["web/ausboss/shared/transform_editor.mjs#1148:62037"] = "ausboss-transform-aspect ausboss-transform-aspect-hold"

t["web/ausboss/shared/transform_editor.mjs#1169:63030"] = "旋转此形状"
t["web/ausboss/shared/transform_editor.mjs#1170:63071"] = "显示 "
t["web/ausboss/shared/transform_editor.mjs#1177:63414"] = "锁保持此形状（"
t["web/ausboss/shared/transform_editor.mjs#1177:63497"] = "），拖拽手柄时保持。"
t["web/ausboss/shared/transform_editor.mjs#1180:63623"] = "点击比例将图片填充到该比例（或裁剪，适配模式为裁剪时）。点击高亮的比例返回整张图片。"
t["web/ausboss/shared/transform_editor.mjs#1183:63855"] = "图片自身形状"
t["web/ausboss/shared/transform_editor.mjs#1183:63883"] = "没有比例按钮是此形状"
t["web/ausboss/shared/transform_editor.mjs#1183:63994"] = "）。点击比例使用其中一个。"
t["web/ausboss/shared/transform_editor.mjs#1193:64451"] = " 已选中：你选择的图片会被 "
t["web/ausboss/shared/transform_editor.mjs#1193:64518"] = " 到该比例。再次点击取消。"
t["web/ausboss/shared/transform_editor.mjs#1195:64619"] = "。再次点击返回整张图片。"
t["web/ausboss/shared/transform_editor.mjs#1196:64684"] = "填充到 "
t["web/ausboss/shared/transform_editor.mjs#1196:64699"] = "：保留每个像素，周围添加填充。"
t["web/ausboss/shared/transform_editor.mjs#1196:64746"] = "裁剪到 "
t["web/ausboss/shared/transform_editor.mjs#1196:64762"] = "：将图片裁剪到该形状。"
t["web/ausboss/shared/transform_editor.mjs#1206:65168"] = "形状已锁定"
t["web/ausboss/shared/transform_editor.mjs#1206:65212"] = "：拖拽手柄保持此形状，另一侧的填充跟随并均分。点击自由拖拽。"
t["web/ausboss/shared/transform_editor.mjs#1208:65351"] = "暂无可锁定：选择比例或改变形状，然后在此锁定。"
t["web/ausboss/shared/transform_editor.mjs#1209:65438"] = "菱形和裁剪方块自由拖拽；橙色角始终保持形状。点击锁定此形状，无论你如何拖拽。"
t["web/ausboss/shared/transform_editor.mjs#1210:65611"] = "形状已锁定"
t["web/ausboss/shared/transform_editor.mjs#1210:65626"] = "锁定形状"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#1242:66716"] = "ausboss-transform-row ausboss-transform-aspect-modes"

t["web/ausboss/shared/transform_editor.mjs#1245:66899"] = "适配到比例"
t["web/ausboss/shared/transform_editor.mjs#1247:66975"] = "将图片裁剪到所选比例。"
t["web/ausboss/shared/transform_editor.mjs#1248:67063"] = "保留整张图片并添加填充以达到所选比例。"
t["web/ausboss/shared/transform_editor.mjs#1261:67638"] = "作用于下一个比例"
t["web/ausboss/shared/transform_editor.mjs#1263:67766"] = "宽高比"
t["web/ausboss/shared/transform_editor.mjs#1267:67884"] = "适配到比例"
t["web/ausboss/shared/transform_editor.mjs#1274:68113"] = "选择如何达到下一个比例。裁剪修剪图片，填充添加填充。"
t["web/ausboss/shared/transform_editor.mjs#1275:68201"] = "高亮比例如何成型：裁剪修剪图片，填充在周围添加填充并保留每个像素。"
t["web/ausboss/shared/transform_editor.mjs#1284:68538"] = "左右居中"
t["web/ausboss/shared/transform_editor.mjs#1285:68570"] = "上下居中"
t["web/ausboss/shared/transform_editor.mjs#1298:69110"] = "选择要居中的图片或视频。"
t["web/ausboss/shared/transform_editor.mjs#1305:69475"] = "将裁剪移到中间并平衡填充。"
t["web/ausboss/shared/transform_editor.mjs#1306:69550"] = "将裁剪移到源的中间。"
t["web/ausboss/shared/transform_editor.mjs#1306:69597"] = "平衡图片周围的填充。"
t["web/ausboss/shared/transform_editor.mjs#1311:69861"] = "。此轴已居中。"
t["web/ausboss/shared/transform_editor.mjs#1312:69911"] = "。裁剪已居中。对齐限制填充的均分程度。"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#1318:70194"] = "ausboss-transform-aspect ausboss-transform-centre-button"
t["web/ausboss/shared/transform_editor.mjs#1496:78584"] = "ausboss-transform-row ausboss-transform-canvas-row"

t["web/ausboss/shared/transform_editor.mjs#1500:78815"] = "填充和旋转角的填充色。视频外绘模型以它为键：LTX IC-LoRA 绘制纯黑（#000000）并保留其他颜色。"
t["web/ausboss/shared/transform_editor.mjs#1501:78981"] = "填充和旋转角的填充色。"
t["web/ausboss/shared/transform_editor.mjs#1508:79463"] = "mask 到保留帧的羽化，单位像素。无论羽化多少，帧对填充保持硬边，因此黑边外绘仍能看到其边带。"
t["web/ausboss/shared/transform_editor.mjs#1509:79639"] = "mask 到保留像素的羽化；图片对填充保持硬边。"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#1516:80259"] = "ausboss-transform-row ausboss-transform-canvas-row ausboss-transform-align-row"

t["web/ausboss/shared/transform_editor.mjs#1520:80568"] = "缩放前将画布宽高设为此数的倍数。填充增长或未填充边被修剪。设为 1 关闭对齐。"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#1527:81114"] = "ausboss-transform-row ausboss-transform-canvas-row ausboss-transform-resize-row"

t["web/ausboss/shared/transform_editor.mjs#1530:81304"] = "将输出缩放到百万像素预算，每边对齐到步进（LTX 和 Wan 为 32）。"
t["web/ausboss/shared/transform_editor.mjs#1534:81684"] = "输出预算（百万像素，以 1024x1024 为 1）。图片下方的尺寸读数显示落点。"
t["web/ausboss/shared/transform_editor.mjs#1539:82181"] = "将每条缩放边对齐到此数的倍数（LTX 和 Wan 为 32，图片模型为 8 或 64）。各边独立对齐，大步进可能轻微拉伸图片；超过 1% 时读数警告。"
t["web/ausboss/shared/transform_editor.mjs#1580:84599"] = "由连线设置到此输入。移除连线可在此输入数值。"
t["web/ausboss/shared/transform_editor.mjs#1587:84996"] = "来自连线"
t["web/ausboss/shared/transform_editor.mjs#1587:85014"] = "来自连线"
t["web/ausboss/shared/transform_editor.mjs#1597:85313"] = "保持画布尺寸。"
t["web/ausboss/shared/transform_editor.mjs#1598:85381"] = "缩放到百万像素预算并将每边对齐到步进。"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#1649:87895"] = "note ausboss-transform-ellipsis"

t["web/ausboss/shared/transform_editor.mjs#1701:90400"] = "填充保持形状"
t["web/ausboss/shared/transform_editor.mjs#1752:92369"] = "：选择其他比例或切换它"
t["web/ausboss/shared/transform_editor.mjs#1752:92409"] = "图片已是 "
t["web/ausboss/shared/transform_editor.mjs#1752:92442"] = "，无内容可 "
t["web/ausboss/shared/transform_editor.mjs#1752:92490"] = "，渲染不会绘制新内容。选择其他比例，或用行首按钮切换此比例。"
t["web/ausboss/shared/transform_editor.mjs#1768:93384"] = " px 在 "
t["web/ausboss/shared/transform_editor.mjs#1770:93432"] = "缩放将宽高分别对齐到步进（"
t["web/ausboss/shared/transform_editor.mjs#1770:93523"] = " px）的倍数，因此图片比原来 "
t["web/ausboss/shared/transform_editor.mjs#1770:93616"] = "。"
t["web/ausboss/shared/transform_editor.mjs#1771:93655"] = " 步进保持在 1% 以下。"
t["web/ausboss/shared/transform_editor.mjs#1772:93706"] = "填充保持形状在缩放前添加 "
t["web/ausboss/shared/transform_editor.mjs#1772:93755"] = "。"
t["web/ausboss/shared/transform_editor.mjs#1844:97226"] = "选择一个源开始"
t["web/ausboss/shared/transform_editor.mjs#1848:97422"] = "无法加载图片预览。"
t["web/ausboss/shared/transform_editor.mjs#1866:98589"] = "选择一个源开始"
t["web/ausboss/shared/transform_editor.mjs#1873:98995"] = "无法读取视频元数据。"
t["web/ausboss/shared/transform_editor.mjs#1995:104520"] = "无法解码视频预览帧。"
t["web/ausboss/shared/transform_editor.mjs#2002:104802"] = "无法显示视频帧。"
t["web/ausboss/shared/transform_editor.mjs#2032:106322"] = " 裁剪 + 旋转 + 填充"
t["web/ausboss/shared/transform_editor.mjs#2035:106531"] = "不保存关闭：恢复编辑器打开时的状态（Esc）"
t["web/ausboss/shared/transform_editor.mjs#2036:106683"] = "保存并关闭"

# CSS class - keep as-is
t["web/ausboss/shared/transform_editor.mjs#2041:107058"] = "ausboss-transform-sidebar right"

t["web/ausboss/shared/transform_editor.mjs#2046:107468"] = "拖拽青色方块裁剪。在裁剪区内拖拽移动。橙色菱形在单侧添加填充。橙色角使画布变大变小并保持形状；按住 Alt（Mac 上 Option）同时改变四边。右上角附近的绿色旋钮旋转；按住 Shift 吸附到 15 度。滚轮缩放。中键或在空白处 Alt-拖拽平移。"
t["web/ausboss/shared/transform_editor.mjs#2147:112993"] = "内绘与拼接"
t["web/ausboss/shared/transform_editor.mjs#2148:113079"] = "粘贴 mask 之外，拼接器逐位还原源。mask 之内——填充和旋转入的区域加上混合渐变——由生成接管。"
t["web/ausboss/shared/transform_editor.mjs#2150:113370"] = "生成像素叠加到源的渐变范围，单位输出像素。与填充羽化分开。"
t["web/ausboss/shared/transform_editor.mjs#2155:113925"] = "着色拼接器将使用的粘贴 mask——与后端相同的 mask 运算，预览分辨率。"
t["web/ausboss/shared/transform_editor.mjs#2156:114059"] = "显示混合"
t["web/ausboss/shared/transform_editor.mjs#2162:114344"] = "绘制的部分作为纯色填充传递。模型永远看不到原来的内容。"

# Dropdown value - keep as-is
t["web/ausboss/shared/transform_editor.mjs#2163:114436"] = "keep picture"

t["web/ausboss/shared/transform_editor.mjs#2163:114460"] = "你的图片保留在绘制下方，只有 mask 标记它。对于需要原内容的步骤，比如 denoise 低于 1。"
t["web/ausboss/shared/transform_editor.mjs#2170:114933"] = "绘制区域"
t["web/ausboss/shared/transform_editor.mjs#2174:115196"] = "在渐变前移动粘贴边界。正值让生成替换接缝旁的一条源；负值保留更多源。"
t["web/ausboss/shared/transform_editor.mjs#2176:115517"] = "扩大粘贴"
t["web/ausboss/shared/transform_editor.mjs#2177:115614"] = "接缝仍可见时用几像素扩大：生成会同时重绘源边缘。"

# CSS template - keep as-is
t["web/ausboss/shared/transform_editor.mjs#2254:120368"] = "ausboss-legend ausboss-legend-"

t["web/ausboss/shared/transform_editor.mjs#2279:121400"] = "裁剪与形状"
t["web/ausboss/shared/transform_editor.mjs#2294:122253"] = "更多比例"
t["web/ausboss/shared/transform_editor.mjs#2295:122315"] = "更多比例…"
t["web/ausboss/shared/transform_editor.mjs#2297:122513"] = "你在 ausboss_presets.json 中的自定义比例。选择一个与比例按钮相同。"
t["web/ausboss/shared/transform_editor.mjs#2301:122850"] = "点击比例将图片填充到该比例（或裁剪，适配模式为裁剪时）；点击高亮的比例返回整张图片。锁在拖拽时保持形状。拖拽图片本身在填充内移动。"
t["web/ausboss/shared/transform_editor.mjs#2305:123403"] = "旋转角度：每步 1°，Shift 为 0.1°。裁剪保持在图片同一部分。"
t["web/ausboss/shared/transform_editor.mjs#2308:123747"] = "重置旋转"
t["web/ausboss/shared/transform_editor.mjs#2312:124036"] = "填充与 mask"
t["web/ausboss/shared/transform_editor.mjs#2319:124611"] = "mask 羽化，单位像素。"
t["web/ausboss/shared/transform_editor.mjs#2322:124989"] = "缩放前将画布宽高设为此数的倍数。填充增长或未填充边被修剪。设为 1 关闭对齐。"
t["web/ausboss/shared/transform_editor.mjs#2331:125730"] = "重置填充"
t["web/ausboss/shared/transform_editor.mjs#2331:125765"] = "移除所有填充。"
t["web/ausboss/shared/transform_editor.mjs#2344:126527"] = "缩放输出"
t["web/ausboss/shared/transform_editor.mjs#2350:126821"] = "输出预算（百万像素，以 1024x1024 为 1）。"
t["web/ausboss/shared/transform_editor.mjs#2366:127773"] = "将每条缩放边对齐到此数的倍数（LTX 和 Wan 为 32）。"
t["web/ausboss/shared/transform_editor.mjs#2373:128162"] = "视图与重置"
t["web/ausboss/shared/transform_editor.mjs#2374:128234"] = "重置视图"
t["web/ausboss/shared/transform_editor.mjs#2375:128405"] = "重置变换"
t["web/ausboss/shared/transform_editor.mjs#2376:128444"] = "重置旋转、裁剪、填充、填充色、羽化与对齐。保留源、当前帧、修剪窗口、固定长度、缩放与拼接设置。"
t["web/ausboss/shared/transform_editor.mjs#2447:132500"] = "播放头帧 / 最后帧"
t["web/ausboss/shared/transform_editor.mjs#2452:132946"] = " 帧（方向键步进 1，Shift 为 10）"
t["web/ausboss/shared/transform_editor.mjs#2452:133009"] = "第一帧（Home）"
t["web/ausboss/shared/transform_editor.mjs#2452:133032"] = "最后帧（End）"
t["web/ausboss/shared/transform_editor.mjs#2458:133319"] = "设入点"
t["web/ausboss/shared/transform_editor.mjs#2458:133338"] = "在播放头设入点（I）"
t["web/ausboss/shared/transform_editor.mjs#2458:133370"] = "设出点"
t["web/ausboss/shared/transform_editor.mjs#2458:133391"] = "在播放头设出点（O）"
t["web/ausboss/shared/transform_editor.mjs#2533:136765"] = "片段窗口"

# Dropdown value - keep as-is
t["web/ausboss/shared/transform_editor.mjs#2540:136964"] = "frame index"

t["web/ausboss/shared/transform_editor.mjs#2819:151383"] = "选择一个源开始"
t["web/ausboss/shared/transform_editor.mjs#2967:159899"] = "来自连线"

# Font strings - keep as-is
t["web/ausboss/shared/transform_editor.mjs#2987:160956"] = "11px system-ui"
t["web/ausboss/shared/transform_editor.mjs#2988:160991"] = "600 12px system-ui"

t["web/ausboss/shared/transform_editor.mjs#3009:162063"] = "：无内容可 "
t["web/ausboss/shared/transform_editor.mjs#3009:162123"] = "。选择其他比例或切换它。"
t["web/ausboss/shared/transform_editor.mjs#3083:166353"] = "像素读取已被阻止"

# Font string - keep as-is
t["web/ausboss/shared/transform_editor.mjs#3301:176833"] = "12px system-ui"

# Dropdown value - keep as-is
t["web/ausboss/shared/transform_editor.mjs#3355:179490"] = "keep picture"

t["web/ausboss/shared/transform_editor.mjs#3381:180954"] = "复制图片"
t["web/ausboss/shared/transform_editor.mjs#3383:181076"] = "复制图片"
t["web/ausboss/shared/transform_editor.mjs#3386:181221"] = "复制图片"
t["web/ausboss/shared/transform_editor.mjs#3386:181264"] = "图片已在剪贴板。"
t["web/ausboss/shared/transform_editor.mjs#3390:181403"] = "打开图片"
t["web/ausboss/shared/transform_editor.mjs#3395:181715"] = "允许弹出窗口以打开图片。"
t["web/ausboss/shared/transform_editor.mjs#3400:181988"] = "裁剪图片 — 右键复制"
t["web/ausboss/shared/transform_editor.mjs#3603:194065"] = "\n拼接混合 "
t["web/ausboss/shared/transform_editor.mjs#3633:195999"] = " MP，步进 "
t["web/ausboss/shared/transform_editor.mjs#3639:196321"] = "缩放开启时，步进已对齐尺寸：对齐 1 不添加填充也不修剪。"

# Font string - keep as-is
t["web/ausboss/shared/transform_editor.mjs#3644:196905"] = "13px system-ui"

# Template prefix - keep as-is
t["web/ausboss/shared/transform_editor.mjs#3670:198279"] = "ausboss.transform."

# Verify count
src = json.load(open("/workspace/github/ComfyUI-Feng/tools/_js_tasks/part-02.json"))
ids = {it["id"] for f in src["files"] for it in f["items"]}
missing = ids - set(t.keys())
extra = set(t.keys()) - ids
print(f"part-02: {len(t)} translated, {len(ids)} source, missing={len(missing)}, extra={len(extra)}")
if missing: print("MISSING:", list(missing)[:10])
if extra: print("EXTRA:", list(extra)[:10])

json.dump(t, open("/workspace/github/ComfyUI-Feng/tools/_js_zh/part-02.json", "w"), ensure_ascii=False, indent=1)
