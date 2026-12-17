import json

# Part-01 translations: web/ausboss/lora_loader/index.js (269 strings)
# Untranslated code constants kept as-is: CSS classes, SVG attrs, selectors, font strings, aria-keyshortcuts, rel attribute

t = {}

# === Settings labels (short UI labels) ===
t["web/ausboss/lora_loader/index.js#135:4472"] = "默认强度"
t["web/ausboss/lora_loader/index.js#137:4607"] = "新增 LoRA 的初始强度。"
t["web/ausboss/lora_loader/index.js#140:4682"] = "强度步进"
t["web/ausboss/lora_loader/index.js#142:4817"] = "拖拽和方向键步进。Shift 始终按 0.01 步进。"
t["web/ausboss/lora_loader/index.js#149:5196"] = "分离 model / CLIP 强度"
t["web/ausboss/lora_loader/index.js#151:5292"] = "此节点每行显示两个强度框。新节点默认"
t["web/ausboss/lora_loader/index.js#152:5367"] = "统一。"
t["web/ausboss/lora_loader/index.js#155:5422"] = "联动强度连线"
t["web/ausboss/lora_loader/index.js#157:5516"] = "数字连线拖到行上即设置该行强度。显示："
t["web/ausboss/lora_loader/index.js#158:5591"] = "连线拉到该行。悬停时：指针停在"
t["web/ausboss/lora_loader/index.js#159:5671"] = "此节点或其来源上时显示。隐藏：永不绘制；行仍显示"
t["web/ausboss/lora_loader/index.js#160:5747"] = "由谁设置。"
t["web/ausboss/lora_loader/index.js#163:5806"] = "强度条"
t["web/ausboss/lora_loader/index.js#165:5868"] = "名称后方居中零值条：正值青色向右增长"
t["web/ausboss/lora_loader/index.js#166:5943"] = "负值红色向左增长，按堆叠中"
t["web/ausboss/lora_loader/index.js#167:6015"] = "最大幅值缩放（不小于 1.0）。"
t["web/ausboss/lora_loader/index.js#170:6113"] = "触发词分隔符"
t["web/ausboss/lora_loader/index.js#172:6203"] = "拼接 triggers 输出。仅作用于当前节点，后续新节点同样生效。"
t["web/ausboss/lora_loader/index.js#175:6308"] = "缺失 LoRA 时停止"
t["web/ausboss/lora_loader/index.js#177:6377"] = "开（默认）：采样前若启用行的"
t["web/ausboss/lora_loader/index.js#178:6457"] = "文件找不到则报错并命名该文件。关：跳过该行并"
t["web/ausboss/lora_loader/index.js#179:6539"] = "输出控制台警告并照常渲染。仅作用于当前节点，后续新节点同样生效。"
t["web/ausboss/lora_loader/index.js#182:6658"] = "隐藏文件扩展名"
t["web/ausboss/lora_loader/index.js#184:6726"] = "显示 LoRA 名称时去掉 .safetensors。"
t["web/ausboss/lora_loader/index.js#187:6808"] = "隐藏文件夹名"
t["web/ausboss/lora_loader/index.js#189:6874"] = "行只显示文件名；完整路径保留在"
t["web/ausboss/lora_loader/index.js#190:6942"] = "悬停提示中，选择器仍保留文件夹结构。"
t["web/ausboss/lora_loader/index.js#193:7030"] = "Civitai 查询按钮"
t["web/ausboss/lora_loader/index.js#195:7100"] = "信息卡片中提供「获取 Civitai 信息」按钮。点击后"
t["web/ausboss/lora_loader/index.js#196:7175"] = "从此浏览器向 civitai.com 查询该文件，并保存"
t["web/ausboss/lora_loader/index.js#197:7253"] = "结果到该 LoRA 旁。点击前不发送任何数据。"
t["web/ausboss/lora_loader/index.js#200:7362"] = "Civitai 图片"
t["web/ausboss/lora_loader/index.js#202:7463"] = "获取 Civitai 信息同时保存该 LoRA 的首张图片到"
t["web/ausboss/lora_loader/index.js#203:7537"] = "文件旁，悬停 LoRA 时显示。PG-13 跳过 Civitai "
t["web/ausboss/lora_loader/index.js#204:7618"] = "评级 R 及以上的图片。已有的图片不会被替换。"
t["web/ausboss/lora_loader/index.js#207:7722"] = "长名称"
t["web/ausboss/lora_loader/index.js#209:7810"] = "行如何缩短显示不下的名称。中间省略保留"
t["web/ausboss/lora_loader/index.js#210:7883"] = "末尾可见，checkpoint 编号如 _000004000 通常在末尾。"
t["web/ausboss/lora_loader/index.js#213:7992"] = "名称上拖拽调强度"
t["web/ausboss/lora_loader/index.js#215:8067"] = "在行名称上左右拖拽改变其 model 强度——"
t["web/ausboss/lora_loader/index.js#216:8141"] = "强度条跟随移动。普通点击仍打开选择器。"
t["web/ausboss/lora_loader/index.js#219:8242"] = "预览缩略图"
t["web/ausboss/lora_loader/index.js#221:8309"] = "悬停 LoRA 时在选择器旁显示海报图。"

# === Code constants - keep as-is (not translated) ===
t["web/ausboss/lora_loader/index.js#236:9134"] = "12px system-ui"  # font string
t["web/ausboss/lora_loader/index.js#302:13603"] = "px;\n    top: -"  # CSS template
t["web/ausboss/lora_loader/index.js#330:15655"] = "px; line-height: "  # CSS template
t["web/ausboss/lora_loader/index.js#364:18021"] = "px;\n    padding: "  # CSS template
t["web/ausboss/lora_loader/index.js#417:21791"] = "px; border: 1px solid "  # CSS template
t["web/ausboss/lora_loader/index.js#612:33154"] = 'stroke-width="1.3" stroke-linejoin="round" aria-hidden="true">'  # SVG attr
t["web/ausboss/lora_loader/index.js#619:33500"] = 'stroke-width="1.5" stroke-linecap="round" aria-hidden="true">'  # SVG attr

# === Error messages ===
t["web/ausboss/lora_loader/index.js#641:34566"] = "无法列出 LoRA。"
t["web/ausboss/lora_loader/index.js#644:34741"] = "无法列出 LoRA。"

# === Tooltips ===
t["web/ausboss/lora_loader/index.js#962:46376"] = "建议范围 "
t["web/ausboss/lora_loader/index.js#989:47523"] = "model 强度。左右拖拽调节，点击输入，方向键步进。Shift = 微调。"
t["web/ausboss/lora_loader/index.js#990:47618"] = "CLIP 强度。左右拖拽调节，点击输入，方向键步进。Shift = 微调。"
t["web/ausboss/lora_loader/index.js#994:47898"] = "model 强度"
t["web/ausboss/lora_loader/index.js#994:47917"] = "CLIP 强度"
t["web/ausboss/lora_loader/index.js#1079:51188"] = " 一个步进。Shift = 微调。"
t["web/ausboss/lora_loader/index.js#1111:52484"] = "由 \""
t["web/ausboss/lora_loader/index.js#1111:52513"] = "\" 设置。点击定位该行。右键点击行可断开联动。"

# === Menu items ===
t["web/ausboss/lora_loader/index.js#1137:53649"] = "起始折叠"
t["web/ausboss/lora_loader/index.js#1138:53688"] = "记住我的折叠状态"
t["web/ausboss/lora_loader/index.js#1146:54115"] = "打开文件夹"
t["web/ausboss/lora_loader/index.js#1147:54159"] = "添加其全部 LoRA"
t["web/ausboss/lora_loader/index.js#1183:55680"] = "搜索 LoRA…"
t["web/ausboss/lora_loader/index.js#1184:55735"] = "搜索 LoRA"
t["web/ausboss/lora_loader/index.js#1186:55861"] = "全部折叠"
t["web/ausboss/lora_loader/index.js#1192:56130"] = "加载中…"
t["web/ausboss/lora_loader/index.js#1195:56239"] = "点击文件添加。勾选框（或 Ctrl-点击）可一次添加多个。文件夹的「全部添加」添加其全部。已在堆叠中的文件会跳过。"
t["web/ausboss/lora_loader/index.js#1257:59483"] = "（Alt-点击：含其内部所有文件夹）"
t["web/ausboss/lora_loader/index.js#1276:60364"] = "此文件夹中的每个 LoRA 已在堆叠中，未添加任何内容。"
t["web/ausboss/lora_loader/index.js#1284:60755"] = " 已在堆叠中，已跳过。"
t["web/ausboss/lora_loader/index.js#1285:60854"] = " 可撤销移出。"
t["web/ausboss/lora_loader/index.js#1305:61693"] = "每个勾选的 LoRA 已在堆叠中，未添加任何内容。"
t["web/ausboss/lora_loader/index.js#1313:62047"] = " 已在堆叠中，已跳过。"
t["web/ausboss/lora_loader/index.js#1333:62693"] = "取消勾选所有文件"
t["web/ausboss/lora_loader/index.js#1408:65474"] = "添加全部 "
t["web/ausboss/lora_loader/index.js#1408:65490"] = " 个 LoRA，含嵌套文件夹。已在堆叠中的文件会跳过。"
t["web/ausboss/lora_loader/index.js#1409:65618"] = "全部添加 "
t["web/ausboss/lora_loader/index.js#1418:65987"] = " — 点击打开或折叠此文件夹。「全部添加」添加其 LoRA。"
t["web/ausboss/lora_loader/index.js#1426:66500"] = "已在堆叠"
t["web/ausboss/lora_loader/index.js#1432:66708"] = "勾选以批量添加"
t["web/ausboss/lora_loader/index.js#1509:70105"] = "全部折叠"
t["web/ausboss/lora_loader/index.js#1509:70118"] = "全部展开"
t["web/ausboss/lora_loader/index.js#1511:70202"] = "折叠列表中所有文件夹"
t["web/ausboss/lora_loader/index.js#1511:70237"] = "展开列表中所有文件夹"
t["web/ausboss/lora_loader/index.js#1517:70496"] = "无法列出 LoRA。关闭此选择器重试。"
t["web/ausboss/lora_loader/index.js#1518:70580"] = "无匹配项。"
t["web/ausboss/lora_loader/index.js#1518:70596"] = "将 LoRA 文件放入 models/loras。"

# === Civitai errors ===
t["web/ausboss/lora_loader/index.js#1626:75620"] = "无法计算此 LoRA 文件的哈希。"
t["web/ausboss/lora_loader/index.js#1632:75923"] = "Civitai 返回了 "
t["web/ausboss/lora_loader/index.js#1640:76311"] = "无法保存 Civitai 信息。"
t["web/ausboss/lora_loader/index.js#1646:76570"] = "Civitai 没有此 LoRA 的图片可保存。"
t["web/ausboss/lora_loader/index.js#1647:76627"] = "Civitai 没有此 LoRA 的 PG-13 或更温和的图片。"
t["web/ausboss/lora_loader/index.js#1651:76775"] = "已保存 Civitai 信息，但未保存其图片："
t["web/ausboss/lora_loader/index.js#1666:77511"] = "Civitai 图片服务器返回了 "
t["web/ausboss/lora_loader/index.js#1667:77623"] = "图片来源不是 Civitai。"
t["web/ausboss/lora_loader/index.js#1669:77775"] = "Civitai 未发送图片。"
t["web/ausboss/lora_loader/index.js#1672:77906"] = "图片太大。"
t["web/ausboss/lora_loader/index.js#1678:78216"] = "无法保存图片。"
t["web/ausboss/lora_loader/index.js#1693:78713"] = "另一个 LoRA 加载器正在获取 Civitai 信息。请等待完成，或在那里停止。"
t["web/ausboss/lora_loader/index.js#1705:79312"] = "无此 LoRA。"
t["web/ausboss/lora_loader/index.js#1733:80396"] = "正在为此堆叠中每个尚无信息的 LoRA 获取 Civitai 信息，"
t["web/ausboss/lora_loader/index.js#1734:80456"] = "逐个进行。点击可在当前完成后停止。"
t["web/ausboss/lora_loader/index.js#1749:80904"] = "停止中…"
t["web/ausboss/lora_loader/index.js#1761:81361"] = "加载中…"
t["web/ausboss/lora_loader/index.js#1772:81826"] = "基础模型："
t["web/ausboss/lora_loader/index.js#1781:82246"] = "在 Civitai 上查看 ↗"

# === Code constant - keep as-is ===
t["web/ausboss/lora_loader/index.js#1786:82523"] = "noopener noreferrer"  # HTML rel attribute

t["web/ausboss/lora_loader/index.js#1792:82826"] = "暂无预览图。点击「刷新 Civitai 信息」保存一张。"
t["web/ausboss/lora_loader/index.js#1805:83419"] = "切换此触发词到该行输出"
t["web/ausboss/lora_loader/index.js#1822:84060"] = "来自文件"
t["web/ausboss/lora_loader/index.js#1823:84114"] = "来自 Civitai"
t["web/ausboss/lora_loader/index.js#1824:84170"] = "你的词"

# CSS class - keep as-is
t["web/ausboss/lora_loader/index.js#1828:84308"] = "ausboss-lora-add ausboss-lora-fetch"

t["web/ausboss/lora_loader/index.js#1831:84454"] = "从此浏览器向 civitai.com 查询此文件。"
t["web/ausboss/lora_loader/index.js#1834:84643"] = "获取中…"
t["web/ausboss/lora_loader/index.js#1838:84872"] = "Civitai 上未找到"
t["web/ausboss/lora_loader/index.js#1843:85008"] = "Civitai 查询失败"
t["web/ausboss/lora_loader/index.js#1848:85187"] = "获取全部 LoRA"
t["web/ausboss/lora_loader/index.js#1849:85214"] = "为此堆叠中每个尚无 Civitai 信息的 LoRA 获取信息，逐个进行。"
t["web/ausboss/lora_loader/index.js#1862:85761"] = "建议强度"
t["web/ausboss/lora_loader/index.js#1887:86753"] = " 强度；清除则不限制。"
t["web/ausboss/lora_loader/index.js#1892:86938"] = "此 LoRA 的建议范围；超出范围的强度在行上显示橙色。"
t["web/ausboss/lora_loader/index.js#1897:87159"] = "添加你自己的触发词…"
t["web/ausboss/lora_loader/index.js#1935:88538"] = "无法读取 LoRA 信息。"

# CSS class - keep as-is
t["web/ausboss/lora_loader/index.js#1960:89029"] = "ausboss-lora-menu ausboss-lora-templates"

t["web/ausboss/lora_loader/index.js#1965:89244"] = "将当前保存为…"
t["web/ausboss/lora_loader/index.js#1966:89288"] = "命名此堆叠；覆盖同名会替换原有"
t["web/ausboss/lora_loader/index.js#1986:90080"] = "暂无已保存的模板。"
t["web/ausboss/lora_loader/index.js#1993:90330"] = "用 \""
t["web/ausboss/lora_loader/index.js#2037:91836"] = "🗑 删除全部 LoRA…"
t["web/ausboss/lora_loader/index.js#2040:91984"] = "从此节点移除全部 "
t["web/ausboss/lora_loader/index.js#2040:92015"] = " 行 LoRA？磁盘上的文件会保留。"
t["web/ausboss/lora_loader/index.js#2041:92105"] = "取消 — 保留 LoRA"
t["web/ausboss/lora_loader/index.js#2042:92184"] = "🗑 是，删除全部行"
t["web/ausboss/lora_loader/index.js#2067:93211"] = "将这 "
t["web/ausboss/lora_loader/index.js#2067:93241"] = "分组此 LoRA"
t["web/ausboss/lora_loader/index.js#2074:93592"] = " 分组"
t["web/ausboss/lora_loader/index.js#2074:93605"] = "移到分组"
t["web/ausboss/lora_loader/index.js#2080:93830"] = " 移出 "
t["web/ausboss/lora_loader/index.js#2080:93855"] = "移出 "
t["web/ausboss/lora_loader/index.js#2095:94490"] = "断开强度联动"
t["web/ausboss/lora_loader/index.js#2103:94754"] = "跟随强度曲线"
t["web/ausboss/lora_loader/index.js#2103:94784"] = "保持恒定强度"
t["web/ausboss/lora_loader/index.js#2106:94919"] = "在上方插入空 LoRA"
t["web/ausboss/lora_loader/index.js#2107:94980"] = "在下方插入空 LoRA"
t["web/ausboss/lora_loader/index.js#2108:95045"] = "上移"
t["web/ausboss/lora_loader/index.js#2110:95161"] = "下移"
t["web/ausboss/lora_loader/index.js#2119:95550"] = "移除这 "
t["web/ausboss/lora_loader/index.js#2119:95581"] = "移除此 LoRA"

# CSS selector - keep as-is
t["web/ausboss/lora_loader/index.js#2130:96165"] = ".ausboss-lora-add, .ausboss-lora-blank"

t["web/ausboss/lora_loader/index.js#2131:96215"] = "+ 添加 LoRA…"
t["web/ausboss/lora_loader/index.js#2134:96416"] = "分组选中的 "
t["web/ausboss/lora_loader/index.js#2134:96439"] = " 个 LoRA"
t["web/ausboss/lora_loader/index.js#2134:96458"] = "分组选中的 LoRA"
t["web/ausboss/lora_loader/index.js#2140:96690"] = "分组 LoRA：先 Ctrl-点击选择行"
t["web/ausboss/lora_loader/index.js#2146:96938"] = "展开所有分组"
t["web/ausboss/lora_loader/index.js#2146:96958"] = "折叠所有分组"
t["web/ausboss/lora_loader/index.js#2168:97846"] = "重命名分组"
t["web/ausboss/lora_loader/index.js#2169:97917"] = "展开分组"
t["web/ausboss/lora_loader/index.js#2169:97932"] = "折叠分组"
t["web/ausboss/lora_loader/index.js#2170:97999"] = "开启其中全部 LoRA"
t["web/ausboss/lora_loader/index.js#2171:98090"] = "关闭其中全部 LoRA"
t["web/ausboss/lora_loader/index.js#2172:98184"] = "分组上移"
t["web/ausboss/lora_loader/index.js#2174:98306"] = "分组下移"
t["web/ausboss/lora_loader/index.js#2176:98433"] = "取消分组（保留 LoRA）"
t["web/ausboss/lora_loader/index.js#2177:98532"] = "移除分组及其 "
t["web/ausboss/lora_loader/index.js#2224:100327"] = "分组名称"
t["web/ausboss/lora_loader/index.js#2238:100679"] = "已存在名为 \""
t["web/ausboss/lora_loader/index.js#2238:100717"] = "\" 的分组。请换个名称。"
t["web/ausboss/lora_loader/index.js#2271:101740"] = "拖拽移动整个分组"
t["web/ausboss/lora_loader/index.js#2295:102787"] = "开启或关闭此分组。其中每个 LoRA 保留独立开关。"

# CSS selector - keep as-is
t["web/ausboss/lora_loader/index.js#2315:103678"] = "。双击重命名；右键更多操作。"
t["web/ausboss/lora_loader/index.js#2317:103806"] = "button, input"  # CSS selector

t["web/ausboss/lora_loader/index.js#2327:104148"] = "分组已关"

# CSS selectors - keep as-is
t["web/ausboss/lora_loader/index.js#2335:104506"] = ".ausboss-lora-row, .ausboss-lora-ghead"
t["web/ausboss/lora_loader/index.js#2373:106435"] = ".ausboss-lora-row, .ausboss-lora-ghead"

t["web/ausboss/lora_loader/index.js#2562:114274"] = "此分组由 "
t["web/ausboss/lora_loader/index.js#2562:114317"] = " 控制开关。其中的 LoRA 仍归你所有。点击锁接管此分组：开关将不再影响它。拖拽移动整个分组。"
t["web/ausboss/lora_loader/index.js#2563:114458"] = "拖拽移动整个分组"
t["web/ausboss/lora_loader/index.js#2574:114944"] = "由 "
t["web/ausboss/lora_loader/index.js#2574:114959"] = " 设置。点击锁接管此行：开关将不再影响它。拖拽排序。"
t["web/ausboss/lora_loader/index.js#2575:115058"] = "拖拽排序"
t["web/ausboss/lora_loader/index.js#2594:115743"] = " 现在归你所有："
t["web/ausboss/lora_loader/index.js#2594:115779"] = " 不再设置它。"
t["web/ausboss/lora_loader/index.js#2610:116328"] = "分组 "
t["web/ausboss/lora_loader/index.js#2610:116346"] = " 现在归你所有："
t["web/ausboss/lora_loader/index.js#2610:116382"] = " 不再控制其开关。"
t["web/ausboss/lora_loader/index.js#2649:118083"] = "model 强度 "
t["web/ausboss/lora_loader/index.js#2650:118148"] = "条范围 ±"
t["web/ausboss/lora_loader/index.js#2656:118356"] = "重复：另一行加载同一个 LoRA。"
t["web/ausboss/lora_loader/index.js#2664:118704"] = "不在保存路径；运行时将使用 \""
t["web/ausboss/lora_loader/index.js#2668:118890"] = "models/loras 中无匹配文件 — 运行时跳过此行"
t["web/ausboss/lora_loader/index.js#2669:118974"] = "（「缺失 LoRA 时停止」已关）。"
t["web/ausboss/lora_loader/index.js#2670:119019"] = "models/loras 中无匹配文件 — 采样前运行停止。修复"
t["web/ausboss/lora_loader/index.js#2671:119106"] = "此行，或在齿轮菜单关闭「缺失 LoRA 时停止」以跳过。"
t["web/ausboss/lora_loader/index.js#2674:119255"] = "多个文件匹配此名称 — 选择一个以确定。"

# SVG attr - keep as-is
t["web/ausboss/lora_loader/index.js#2705:120432"] = 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'

t["web/ausboss/lora_loader/index.js#2721:121170"] = "无法刷新 LoRA 列表。"
t["web/ausboss/lora_loader/index.js#2746:121911"] = " 个 LoRA 路径已重新连接"
t["web/ausboss/lora_loader/index.js#2747:121959"] = "LoRA 列表已刷新"
t["web/ausboss/lora_loader/index.js#2749:122077"] = " 行仍缺失。"
t["web/ausboss/lora_loader/index.js#2751:122157"] = "；每行都指向真实文件。"
t["web/ausboss/lora_loader/index.js#2760:122422"] = "LoRA 加载器 🆎"
t["web/ausboss/lora_loader/index.js#2778:123356"] = "来源加载器已联动 LoRA 设置。吸收前请断开这些设置；来源加载器保持激活。"
t["web/ausboss/lora_loader/index.js#2848:126293"] = " 导入的行分别 patch model 和 CLIP，因此此节点"
t["web/ausboss/lora_loader/index.js#2849:126370"] = "现在显示两个强度框。"
t["web/ausboss/lora_loader/index.js#2860:126705"] = "吸收链路 LoRA"
t["web/ausboss/lora_loader/index.js#2863:126785"] = "拉取接入此节点 model 链路的每个 LoRA 加载器——"
t["web/ausboss/lora_loader/index.js#2864:126858"] = "上游和下游——进此堆叠，并绕过那些节点；"
t["web/ausboss/lora_loader/index.js#2865:126930"] = "计算结果保持不变。"
t["web/ausboss/lora_loader/index.js#2873:127181"] = "为每个 LoRA 获取 Civitai 信息"
t["web/ausboss/lora_loader/index.js#2875:127248"] = "获取全部 LoRA"
t["web/ausboss/lora_loader/index.js#2876:127279"] = "查询此堆叠中每个尚无 Civitai 信息的 LoRA，"
t["web/ausboss/lora_loader/index.js#2877:127355"] = "逐个进行，与信息卡片的按钮相同。"
t["web/ausboss/lora_loader/index.js#2878:127429"] = "节点底部显示进度；点击停止。"
t["web/ausboss/lora_loader/index.js#2891:127926"] = "盒子上显示行"
t["web/ausboss/lora_loader/index.js#2893:127989"] = "取回"
t["web/ausboss/lora_loader/index.js#2895:128039"] = "行显示在此子图所在的盒子上。「取回」将它们"
t["web/ausboss/lora_loader/index.js#2896:128122"] = "放回此加载器内，进入时的盒子持有它们；"
t["web/ausboss/lora_loader/index.js#2897:128206"] = "盒子的每个副本都运行这些行。"
t["web/ausboss/lora_loader/index.js#2898:128262"] = "将这些行显示在此子图所在的盒子表面，"
t["web/ausboss/lora_loader/index.js#2899:128345"] = "可在那里开关，并由工作流开关设置。"
t["web/ausboss/lora_loader/index.js#2900:128427"] = "盒子的每个副本保留自己的行。"
t["web/ausboss/lora_loader/index.js#2912:128744"] = "LoRA 加载器设置"

# CSS selectors - keep as-is
t["web/ausboss/lora_loader/index.js#2986:131782"] = ".ausboss-lora-add, .ausboss-lora-blank"
t["web/ausboss/lora_loader/index.js#2988:131900"] = "input, textarea, select, [contenteditable]"
t["web/ausboss/lora_loader/index.js#3045:135216"] = ".ausboss-lora-add, .ausboss-lora-blank"
t["web/ausboss/lora_loader/index.js#3059:135671"] = "ausboss-lora-toggle ausboss-lora-master"

t["web/ausboss/lora_loader/index.js#3062:135825"] = "切换全部 LoRA：混合保存你的设置并全部开启；"
t["web/ausboss/lora_loader/index.js#3063:135894"] = "开全部关闭；关恢复你保存的设置"
t["web/ausboss/lora_loader/index.js#3073:136404"] = "LoRA 模板：保存此堆叠，或应用已保存的模板"
t["web/ausboss/lora_loader/index.js#3077:136637"] = "重新检查 LoRA 文件：刷新列表并重新连接"
t["web/ausboss/lora_loader/index.js#3078:136703"] = "文件已移动或已恢复的行"
t["web/ausboss/lora_loader/index.js#3083:136929"] = "LoRA 加载器设置"
t["web/ausboss/lora_loader/index.js#3109:138091"] = "暂无 LoRA"
t["web/ausboss/lora_loader/index.js#3111:138153"] = "添加一个 LoRA"
t["web/ausboss/lora_loader/index.js#3132:139149"] = "空 LoRA 行"

# aria-keyshortcuts - keep as-is
t["web/ausboss/lora_loader/index.js#3133:139217"] = "ArrowUp ArrowDown ArrowLeft ArrowRight Shift+ArrowLeft Shift+ArrowRight Space Enter Escape"

t["web/ausboss/lora_loader/index.js#3134:139335"] = "上/下选择行，空格切换，左/右改变强度。"
t["web/ausboss/lora_loader/index.js#3135:139420"] = "按住 Shift 微调步进；Enter 选择文件。"
t["web/ausboss/lora_loader/index.js#3141:139685"] = "拖拽排序"
t["web/ausboss/lora_loader/index.js#3149:140129"] = "空 LoRA 行"
t["web/ausboss/lora_loader/index.js#3163:140599"] = "启用或禁用此 LoRA"
t["web/ausboss/lora_loader/index.js#3179:141311"] = "选择 LoRA…"
t["web/ausboss/lora_loader/index.js#3183:141545"] = "从 models/loras 选择 LoRA"
t["web/ausboss/lora_loader/index.js#3244:143968"] = "此 LoRA 跟随强度曲线。点击保持恒定。"
t["web/ausboss/lora_loader/index.js#3245:144043"] = "此 LoRA 保持恒定强度。点击使其跟随强度曲线。"
t["web/ausboss/lora_loader/index.js#3257:144840"] = "预览、基础模型和触发词"
t["web/ausboss/lora_loader/index.js#3292:146615"] = "选择一个 LoRA，或用文件夹的「全部添加」添加其全部 LoRA。"

# CSS selector - keep as-is
t["web/ausboss/lora_loader/index.js#3320:147913"] = ".ausboss-lora-name > [data-ausboss-full]"

t["web/ausboss/lora_loader/index.js#3354:148969"] = "此盒子"
t["web/ausboss/lora_loader/index.js#3377:150106"] = "持有此子图的每个盒子在其表面设置这些行。"
t["web/ausboss/lora_loader/index.js#3380:150242"] = "这些行设置在盒子 \""
t["web/ausboss/lora_loader/index.js#3445:152824"] = "此 ComfyUI 版本无法在盒子上显示行。"
t["web/ausboss/lora_loader/index.js#3455:153341"] = "无法在盒子上显示这些行。"
t["web/ausboss/lora_loader/index.js#3462:153581"] = "这些行现在显示在盒子上。盒子的每个副本保留自己的行。"
t["web/ausboss/lora_loader/index.js#3488:154756"] = "这些行已放回加载器内。"
t["web/ausboss/lora_loader/index.js#3700:163855"] = "+ LoRA 列表文件夹"
t["web/ausboss/lora_loader/index.js#3704:164011"] = "LoRA 加载器"
t["web/ausboss/lora_loader/index.js#3704:164026"] = "选择器文件夹"
t["web/ausboss/lora_loader/index.js#3705:164060"] = "「起始折叠」打开 + LoRA 列表时所有文件夹折叠。"
t["web/ausboss/lora_loader/index.js#3706:164134"] = "「记住我的折叠状态」按你在此浏览器中离开时的方式打开。"
t["web/ausboss/lora_loader/index.js#3710:164258"] = "+ LoRA 列表：点击文件夹名称"
t["web/ausboss/lora_loader/index.js#3714:164444"] = "LoRA 加载器"
t["web/ausboss/lora_loader/index.js#3714:164459"] = "文件夹名称点击"
t["web/ausboss/lora_loader/index.js#3715:164496"] = "打开文件夹：名称打开或折叠它，其「全部添加」按钮添加其 LoRA。"
t["web/ausboss/lora_loader/index.js#3716:164593"] = "添加其全部 LoRA：点击名称添加全部，与之前一致。"

# Verify count
src = json.load(open("/workspace/github/ComfyUI-Feng/tools/_js_tasks/part-01.json"))
ids = {it["id"] for f in src["files"] for it in f["items"]}
missing = ids - set(t.keys())
extra = set(t.keys()) - ids
print(f"part-01: {len(t)} translated, {len(ids)} source, missing={len(missing)}, extra={len(extra)}")
if missing: print("MISSING:", list(missing)[:5])
if extra: print("EXTRA:", list(extra)[:5])

json.dump(t, open("/workspace/github/ComfyUI-Feng/tools/_js_zh/part-01.json", "w"), ensure_ascii=False, indent=1)
