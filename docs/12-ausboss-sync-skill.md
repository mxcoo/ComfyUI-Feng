<!-- 这份是 DSH skill 的原样备份：装到别的机器上时，把它复制成 ~/.dsh/skills/ausboss-sync-zh/SKILL.md 即可；本文件只作为仓库内的可读副本。 -->
---
name: ausboss-sync-zh
description: "把 vendor 进 ComfyUI 插件里的上游节点包（现在这套流程跑的是 ComfyUI-AusBoss → ComfyUI-Feng）升级到上游新版，并保持节点数据、后端报错、前端文案、帮助文档全中文。用在上游发了新 tag、用户说「同步上游 / 看看有什么更新的然后同步翻译 / 升级 AusBoss 并汉化」这类请求时。"
---

# 上游节点包同步 + 全量汉化（AusBoss → Feng）

目标：跟着上游 **tag**（不跟 HEAD）把代码搬进来，把新增/变动的文案全部译成中文，跑通自检后提交。
这条流程已经跑过三轮（2.23.0 → 2.24.0 → 2.26.4 → 2.29.0），每一步的坑都是真踩过的。

## 0. 坐标（先确认，别猜）

| 东西 | 位置 |
| --- | --- |
| 本仓库 | `custom_nodes/Feng`（下文用 `$FENG`；Windows 上是 `H:\~~~aki-v3.2\ComfyUI\custom_nodes\Feng`） |
| Python | Windows：`H:\~~~aki-v3.2\python\python.exe`（**系统没有 `python` 命令**）；Linux 沙箱：`python3` |
| 移植包 | `$FENG/ausboss/`（后端，97→121 个 py）、`$FENG/web/ausboss/`（前端，143→175 个模块） |
| 版本 | `ausboss/_version.py` 的 `PACK_VERSION` / `UPSTREAM_COMMIT`、`web/ausboss/shared/index.mjs` 的 `AUSBOSS_JS_VERSION`、`ausboss/zh/nodes.json` 的 `pack_version`（三处必须一致） |
| 汉化数据 | `ausboss/zh/nodes.json`（节点名/分类/描述/标签/提示/选项/输出名）+ `web/ausboss/zh_labels/labels.mjs`（输入标签） |
| 汉化层 | `ausboss/zh/localize.py`：**只改展示字段**，输入名与下拉取值一律不动 |
| 工具 | `tools/ausboss_zh_extract.py`、`tools/_ausboss_zh_batches.py`、`tools/_ausboss_zh_build.py`、`tools/_ausboss_js_zh.mjs`、`tools/_ausboss_py_zh.py`、`tools/_ausboss_stub.py`、`tools/check_ausboss.py`、`tools/check_ausboss_upstream.py`、`tools/check_all.py` |
| 上游检出 | 放仓库外（如 `/tmp/up2` 或 `D:\src\ComfyUI-AusBoss`），`git fetch --tags` |

## 1. 侦察：上游走到哪了

```bash
git -C $UPSTREAM fetch --tags origin
git -C $UPSTREAM tag --sort=-v:refname | head -5
git -C $UPSTREAM log --oneline -1 origin/main
# 与我们 vendor 的 UPSTREAM_COMMIT 比
git -C $UPSTREAM diff --stat <上次UPSTREAM_COMMIT>..<新tag>
git -C $UPSTREAM diff --name-only <上次>..<新tag> | sed 's|/.*||' | sort | uniq -c
```

**决策铁律：跟最新 tag，不跟 HEAD**（HEAD 上的未发版提交等下一个 tag）。
只有 `pyproject.toml` / `js/shared/index.mjs` / `CHANGELOG.md` / `assets/` 变了，就只是版本号，跳到第 9 步。

把这几组数字记下来，后面文档要用：提交数 / 文件数 / 节点数 / py 数 / 文档篇数 / 前端模块数 / locale 条数 / 示例工作流组数。

## 2. 备份（跳过这步会真丢东西）

```bash
cp -a $FENG/ausboss   /tmp/ausboss_bak_$(date +%m%d)
cp -a $FENG/web/ausboss /tmp/webausboss_bak_$(date +%m%d)
```

> 事故记录：一次 `git checkout -- ausboss/nodes` 把「还没提交的三方合并」整个打回 HEAD，
> 30 个已合并文件退回旧版。未提交的合并**不受 git 保护**。

## 3. 三方合并（不是整目录覆盖）

```bash
BASE=<上次 UPSTREAM_COMMIT>; NEW=<新 tag>
rm -rf /tmp/m/base /tmp/m/theirs && mkdir -p /tmp/m
git -C $UPSTREAM archive $BASE nodes js | tar -x -C /tmp/m/base   # 需要目录已存在
git -C $UPSTREAM archive $NEW  nodes js | tar -x -C /tmp/m/theirs
# 逐个文件：
git merge-file -p --marker-size=7  <工作区文件>  /tmp/m/base/<相对路径>  /tmp/m/theirs/<相对路径> > /tmp/out
```

**冲突固定解法**

| 文件 | 取哪边 |
| --- | --- |
| `nodes/*.py` 普通业务文件 | 取上游逻辑 + 保留我们的中文措辞（中文之后可整体重译） |
| `nodes/_single_copy.py` | **取我们这侧**（共存判定是自研的，不读 pyproject） |
| `nodes/_frontend_cache.py` | 取上游后**重打我们的 4 处**：`PLUGIN_DIR = Path(__file__).resolve().parents[2]`、`JS_DIR = PLUGIN_DIR / "web" / "ausboss"`、`EXTENSION_KEY = PLUGIN_DIR.name`、`list_pack_modules(pack_dir=JS_DIR)`；上游新加的 `list_served_scripts()` 白名单要保 |
| `nodes/_media_helpers.py` | 取上游 + 保我们的 `_pack_version()`（读 `.._version.PACK_VERSION`）；上游重新用了 `re` 就把 `import re` 补回来（缺了会在 `_media_helpers.py` 的 `re.match` 处 NameError） |
| `js/**` 冲突 | **取上游代码块**（英文串留给翻译管线），但 **import 冲突必须手工合成单条**——两边都留会 `Identifier 'x' has already been declared` |
| `js/docs/*.md` 冲突 | 整篇取上游英文，进第 7 步的文档批次 |
| 新增文件 | 直接 `cp`；别忘 `ausboss/__init__.py` 的 `NODE_MODULES` 加模块名（字母序） |

## 4. import 深度归一

我们比上游多一层 URL（`/extensions/<扩展名>/ausboss/...`），所以出根 import 一律 **四级**：

```bash
grep -rlE '(\.\./){3}scripts/' $FENG/web/ausboss | xargs sed -i -E 's|(\.\./)+scripts/|../../../../scripts/|g'
grep -rn '[^./]\.\./\.\./\.\./scripts/' $FENG/web/ausboss | wc -l   # 必须 0
```

## 5. 加载验证（桩环境，不用 ComfyUI）

```bash
$PY -m compileall -q $FENG/ausboss/nodes
$PY - <<'PY'
import sys, pathlib
sys.path.insert(0, "tools")
import _ausboss_stub as S; S.install()
pkg = S.load_package(str(pathlib.Path(".").resolve()), "Feng")
m = pkg.NODE_CLASS_MAPPINGS
print("节点", len(m), "failed", getattr(pkg, "failed_modules", None))
PY
```

要点：
- `PromptServer.instance` 必须是 `types.SimpleNamespace(routes=MagicMock(), app=MagicMock())`，**上游新版本常给它加属性**——本轮 `node_pause_shot.py` 在 import 期就要 `server.send_sync`，缺了直接 `AttributeError`；补 `send_sync=MagicMock(...)` 与 `client_id="ausboss-stub"`。
- 先手造 `sys.modules["Feng"]` 是允许的，但**不能预先塞 `Feng.ausboss`**，否则 `__init__.py` 不执行、属性全无（会得到 0 节点）。
- 节点数对不上就去 `ausboss/__init__.py` 的 `NODE_MODULES` 查漏。

## 6. 节点数据汉化

```bash
$PY tools/ausboss_zh_extract.py          # → tools/_ausboss_extracted.json（节点/输入/选项/提示计数）
$PY tools/_ausboss_zh_batches.py         # → tools/_zh_tasks/batch-NN.json（按节点分片）
#   翻译 → tools/_zh_out/batch-NN.json（{"NODES": {id: {name, description, outputs[], tooltips{}}}}）
$PY tools/_ausboss_zh_build.py           # → ausboss/zh/nodes.json + web/ausboss/zh_labels/labels.mjs
```

- `extracted` 里 **`inputs` 是 dict**（name → `{kind,type/options,tooltip}`），不是 list。
- 只补**新增/变动**节点时：写一个 `batch-1N.json` 只覆盖受影响的节点；做法是从现有 `nodes.json` 取该节点 name/description/tooltips 再并进新 tooltip，避免整节点重写把旧中文冲掉（后写的同名节点覆盖前批，这是特性）。
- 标签表 `tools/_ausboss_labels.json` 与选项表 `tools/_ausboss_options.json` 是 **`{"_note":…, "labels"/"options":{…}}` 两层结构**；合并写 `{"labels": {**d["labels"], **add}}`，`d.update()` 会写到顶层、构建脚本读不到。
- 构建脚本会挡：缺译文 / name 或 description 为空 / outputs 数量≠return_names / 输入名缺标签 / 选项缺标签 / 同节点两取值译成同一中文。**报错就修，不要绕过**。

翻译口径见 `tools/_zh_tasks/BRIEF.md`；术语用 ComfyUI 官方中文：**遮罩**（不是蒙版）、**局部重绘**（不是修补）、局部重绘拼接、放大、分块、批次、种子、提示词、工作流、帧、片段、裁剪、扩边、缩放。

## 7. 帮助文档

1. `web/ausboss/docs/*.md`（每节点一篇，文件名 = 节点 id）+ `docs/agents/*.md`。
2. 先 `grep -L` 或跑一次 check 找出「没有中文」的篇目，按行数切 4–5 批派给 subagent，产出目录 `tools/_doc_outN/`（**不回写 docs**），最后统一 `cp`。
3. 合规：H1/H2/H3 数量与顺序、表格列/行数、列表条数、代码围栏数全部与原稿相等；反引号标识符、URL、取值逐字保留；中文整段排一行，不按 72 列硬换行。
4. 节点名必须查 `ausboss/zh/nodes.json`，不要自己造。
5. 介面控件名用**代码里真实的中文**（先 `grep` 一下 JS），别照英文原稿直译——文档与界面漂移要一起修。

## 8. 前端文案

```bash
node tools/_ausboss_js_zh.mjs extract    # 纯英文候选（含 id = 文件#行:偏移）
node tools/_ausboss_js_zh.mjs apply      # 回填（读 tools/_js_out/*.json）
node tools/_ausboss_js_zh.mjs check --list
```

**铁律**

- **`apply` 只能跑一次**：偏移来自同一次 extract，重复跑会写坏源码。重来必须先 `cp` 回上游 js、重打 import 深度、重新 extract。
- 改源码前先把译文准备好；`extract` → 翻译 → `apply` 之间不要改 JS。
- 逐字保留：CSS 类名、字体栈、SVG 属性、`data-*`、事件名、`noopener noreferrer`、mime 格式、节点 id、模型名，**以及参与 `===` / `.includes(` / `switch` / `setValue(` 比对的枚举值**（`input folder`、`local path`、`one per run`、`crop to fill`…）。
- 走 `t("…")` 的上游字符串（v2.29 起有 `shared/i18n.mjs` + `i18n_zh.mjs`）不用动：键是英文，我们源码已中文 → 查不到就原样返回，行为正确；**但不要删那两个文件**，删了 `import { t }` 会崩。
- 管线按「≥2 个英文词」筛，**单词类标签会漏**：另扫 `label: "…"` / `item("…")` / `textContent = "…"` / `title: "…"` / `setLabel("…")` / `sectionHeading("…")` / `placeholder: "…"`；改前先 `grep -rn '=== "Size"'` 确认不参与比较（多数是纯展示）。
- 设置页分类路径 `category: ["🆎 AusBoss", "…", "…"]` 的中间段也要中文化（`Chrome→界面`、`Memory→显存`、`Canvas→画布`、`Appearance→外观`、`Models→模型`、`Notifications→通知`、`LoRA Loader→LoRA 加载器`）。
- 全部改完：`for f in $(find web/ausboss -name '*.js' -o -name '*.mjs'); do node --input-type=module --check < "$f"; done` 必须 0 失败。
- 合并会**掉 import**（本轮 4 个文件丢了 `api`/`app` 的 import，界面显示 `api is not defined`）。`check_ausboss.py` 的 `check_frontend` 已能拦；也可以 `grep -rl '\bapi\.' web/ausboss` 后逐文件确认有 `scripts/api.js` 的 import。

## 9. 后端文案

```bash
$PY tools/_ausboss_py_zh.py extract     # raise/print/logging 字面量 → tools/_py_zh/messages.json
$PY tools/_ausboss_py_zh.py apply       # 读 tools/_py_zh/zh.json 回写
$PY tools/_ausboss_py_zh.py extract-f   # 单行 f-string 模板（插值写成 ⟦0⟧）
$PY tools/_ausboss_py_zh.py apply-f     # 读 tools/_py_zh/zh-f.json 重建
```

- **f-string 不能出现双花括号**：`{detail}` 写成 `{{detail}}` 会原样打印花括号。根因是 `_template()` 对 `ast.FormattedValue` 整体 `unparse`；已改成 `_format_expr()`（`ast.unparse(value.value)` + `conversion` + `format_spec`），并在 `apply-f` 里加「重建后出现 `{{`/`}}` 就跳过」的护栏。唯一合法双括号是 `_image_save_helpers.py` 里 `\d{{{COUNTER_WIDTH},}}` 那条正则。
- 用 AST 定位时记住：`col_offset` 是 **UTF-8 字节偏移**；隐式拼接的 f-string 里 `JoinedStr` 的坐标指向后一段。可靠做法是 `deepcopy` 整个 `Call` 节点、改完 `ast.unparse` 再替换 **Call 自己**的区间。
- 体感检查：`grep -rn 'raise\|print(' ausboss/nodes` 里「不含中文且像英文句子」应为 0；`python3 -m compileall -q ausboss/nodes` 必须过。

## 10. 版本号与非代码目录

- 三处版本号一起改（见第 0 节），`UPSTREAM_COMMIT` 记新 tag 的 hash；改完重跑第 6 步让 `nodes.json` 的 `pack_version` 跟上。
- `ausboss/CHANGELOG.md` ← `git show <tag>:CHANGELOG.md`；`ausboss/locales/zh/nodeDefs.json` ← 上游同名文件（我们自己的翻译更全，这份只是随包参考）；`ausboss/example_workflows/` 与 `ausboss/assets/` 同步；上游新加的 `ausboss/skills/**` 也要搬，正文译中、frontmatter 逐字英文。

## 11. 校验（缺一不可）

```bash
$PY tools/check_ausboss.py                      # 编译 / 加载 / 汉化覆盖 / 汉化层行为 / 前端 / 文档 / 版本 / f-string
$PY tools/check_all.py                          # 三项全绿（沙箱没 ComfyUI 时 check_load 会打印「跳过」并返回 0）
$PY tools/check_ausboss_upstream.py <上游检出> <tag>
   # → 「节点文件集一致 N 个 py」「结构差异只在预期文件」「f-string 插值一致」
```

## 12. 文档与提交

- `docs/11-ausboss-maintenance-log.md`：版本对照表加一行；新增「§2.N 第 N 轮」记录（合并策略、冲突数、新文件、根因修复、文案条数、文档批次、踩到的坑）；抬头「一句话现状」与 §1.1 数字同步。
- `docs/10-ausboss-port.md`、`README.md`、`AGENTS.md` 里的节点数/模块数/文档数/版本号全部对齐；README 的分类表按 `nodes.json` 重算（图像 19、实用工具 25、视频 8…）。
- `.gitignore` 加中间目录（`tools/_js_syncN/`、`tools/_doc_outN/`），译文源（`tools/_zh_out/`、`tools/_py_zh/`）仍入库。
- 提交信息写清「同步上游 X：新增节点 / 汉化范围」，推送：`git push origin main`（仓库已固化 `core.sshCommand "ssh -F …/.ssh/config"`，SSH 走 443）。
- 告知用户：动了 Python 要**重启 ComfyUI**，前端缓存头带版本号，`Ctrl+F5` 刷新。

## 13. 交给 subagent 时

- 任务要自包含：文件清单、输出目录、版式与术语规则、自检命令（行数/围栏/标题/表格/反引号差异）、"不要改 `web/ausboss/docs/`"。
- 一批别超过 6–8 个文件；每批产出到**独立目录**，统一 `cp`。
- 并行 subagent **会成批失败**（`failed before it finished`）：重派通常能成，但「补 8 个节点的文案」「判定哪些文档还缺中文」这种小活自己动手更快更稳。

## 14. 十五条不能碰的

1. 下拉**取值**不翻中文（进 prompt JSON、前端 95 处 `===`、`/ausboss/*` 路由入参）。
2. 输入名（`INPUT_TYPES` 的键）不动，只动 label/tooltip。
3. 不整目录覆盖上游目录，一律三方合并。
4. 别信「没提交也能 `git checkout` 撤销」——先备份。
5. `apply`/`apply-f` 一次成，反复跑必坏。
6. `extract` 与 `apply` 之间不改源码。
7. f-string 不写 `{{x}}`。
8. 合并后逐文件查 import 是否被吃掉。
9. import 深度四级，出根即错。
10. `labels.js` 必须叫 `labels.mjs`（`.js` 会被前端当扩展加载）。
11. `web/**` 里所有 `.js` 都会被当扩展加载，别放工具脚本。
12. 前端文案只能 `textContent`，禁 `innerHTML`。
13. 用户可见文案用中文，标识符/注释术语用英文。
14. 不新增第三方依赖（构建期的 acorn/webcrack 只装在临时目录）。
15. 文档里的控件名必须与 JS 实际字面一致，发现漂移就连文档一起改。
