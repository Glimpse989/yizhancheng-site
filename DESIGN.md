---
version: alpha
name: 一盏橙
description: 一个绘画初学者的个人网站视觉规范：宣纸米白作底，暖赭作唯一重音，淡墨收住边角；整体像一本被认真排版过的手写练习本，允许错落，不允许读起来累。
colors:
  canvas: "#F8F3E9"
  canvas-deep: "#F1E8D9"
  canvas-glass: "#F8F3E9F2"
  paper: "#FDFAF3"
  paper-warm: "#FBF2E4"
  ink: "#2A2521"
  ink-soft: "#564B40"
  ink-muted: "#77695A"
  accent: "#9C542C"
  accent-hover: "#8A4723"
  accent-active: "#763C1D"
  accent-soft: "#F2E2D2"
  accent-ink: "#FFFDF8"
  ink-wash: "#4A5A52"
  ink-wash-soft: "#E3E8DF"
  border: "#E2D6C3"
  border-strong: "#CBBBA4"
  success: "#3F6B4A"
  success-soft: "#E4EDE3"
  warning: "#8A5A17"
  warning-soft: "#F6E8CE"
  error: "#9B332C"
  error-soft: "#F4DEDA"
  overlay: "#2A2521F2"
  focus: "#C98A5E"
typography:
  display:
    fontFamily: "'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', serif"
    fontSize: 46px
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: 0.01em
  headline-lg:
    fontFamily: "'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', serif"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.01em
  headline-md:
    fontFamily: "'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', serif"
    fontSize: 27px
    fontWeight: 600
    lineHeight: 1.32
    letterSpacing: 0.01em
  headline-sm:
    fontFamily: "'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', serif"
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em
  lead:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: 0.01em
  body-lg:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: 0.01em
  body:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: 0.01em
  body-sm:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0.01em
  caption:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0.01em
  label:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.12em
  meta:
    fontFamily: "'SF Mono', ui-monospace, 'Menlo', 'Consolas', monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.04em
  quote:
    fontFamily: "'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0.01em
  button:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em
rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 18px
  full: 9999px
spacing:
  micro: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 72px
  4xl: 104px
  section-phone: 56px
  section-tablet: 80px
  section-desktop: 112px
  gutter-phone: 20px
  gutter-tablet: 24px
  gutter-desktop: 40px
  grid-columns: 12
  grid-gutter: 24px
  container-max: 1120px
  measure: 680px
  card-image-ratio: 0.8
components:
  site-header:
    backgroundColor: "{colors.canvas-glass}"
    textColor: "{colors.ink}"
    height: 64px
    padding: 20px
  site-header-desktop:
    height: 76px
  nav-link:
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 12px
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 14px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.accent-ink}"
  button-primary-active:
    backgroundColor: "{colors.accent-active}"
    textColor: "{colors.accent-ink}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 14px
    height: 48px
  button-secondary-hover:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-hover}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
    height: 44px
    padding: 12px
  filter-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 12px
  filter-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
  section-label:
    textColor: "{colors.accent}"
    typography: "{typography.label}"
  artwork-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 12px
  artwork-card-hover:
    backgroundColor: "{colors.paper-warm}"
  journal-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 20px
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 48px
  textarea:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.sm}"
    padding: 16px
  input-invalid:
    backgroundColor: "{colors.error-soft}"
    textColor: "{colors.ink}"
  form-error:
    textColor: "{colors.error}"
    typography: "{typography.caption}"
  note-banner:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 20px
  comment-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 20px
  lightbox:
    backgroundColor: "{colors.overlay}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xs}"
    padding: 24px
  studio-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  studio-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 16px
  status-pill:
    backgroundColor: "{colors.ink-wash-soft}"
    textColor: "{colors.ink-wash}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 10px
    height: 28px
  subscribe-bar:
    backgroundColor: "{colors.canvas-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 28px
  empty-state:
    backgroundColor: "{colors.canvas-deep}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 40px
---

# 一盏橙 · 视觉设计规范

## Overview

「一盏橙」给一个刚起步的绘画初学者用。它同时是三件东西：一本摊开的学习记录、一面挂画的墙、一个还没开始接单的小工作台。视觉上要让人相信“这些画真的是一个人一张张画出来的”，而不是某个机构的作品集。

整体气质用三个词定住：**宣纸、暖赭、淡墨**。底色是偏黄的纸，不是白墙；纸面上有层次，卡片像贴上去的另一张纸；重音只有一处暖赭（烧赭石色），用来指路，不用来装饰；结构线用淡墨色的冷绿灰压住，免得整页只剩一片暖黄。

“手作感”来自三处，其他一律克制：

1. **纸面层叠**：画布、纸面、压深的纸面共三层，靠色差和 1px 发丝线区分，不靠重阴影。
2. **排版的不对称**：留白允许不均，图片可以不严格对齐中线，作品可以轻微倾斜 1°–1.5°；但文字永远左对齐、永远落在同一条阅读轴上。
3. **手写批注的痕迹**：日期、尺寸、材料名用等宽小字配细线，像在画旁写下的一行铅笔备注；不使用手写字体、不画胶带和贴纸。

明确不做的事：不做冷白极简展厅、不做可爱手帐拼贴、不做营销落地页。首页首屏必须一眼看到一句人话和两张按钮（「看看画」「开始交流」），右侧留给一件 4:5 的作品；文案短、口语、带一点犹豫，不喊口号。

按页面类型切换节奏：**陈列页**（作品集、作品详情）图片优先、文字退到边注；**阅读页**（日志、关于）以 17px 正文和 1.85 行高为主，一篇长文最多两次重音；**工具页**（发布台）降到最朴素的一层纸，圆角、阴影和暖色都减少，让人专注填表。三者共用同一套纸、同一套字、同一个暖赭，所以看起来仍是一个人的网站。

## Colors

底色是宣纸米白，不是纯白；文字是带暖调的墨，不是纯黑。全站前景/背景对比度：正文墨色 `ink` 对画布 `canvas` 约 13.7:1，次级文字 `ink-soft` 约 7.7:1，辅助文字 `ink-muted` 约 4.8:1，暖赭 `accent` 作链接文字约 5.1:1，暖赭底上的米白按钮字约 5.6:1，均达到 WCAG AA 对普通文字 4.5:1 的要求。

- **Canvas（#F8F3E9）** 全站页面底：久看不刺眼，滚动时不发灰。
- **Canvas Deep（#F1E8D9）** 分区底、订阅条、空状态：比画布深一档，表示“这张纸压在下面”。
- **Canvas Glass（#F8F3E9F2）** 固定页头滚动后的半透明纸感底，配合 12px 背景模糊；不透明部分保证导航文字可读。
- **Paper（#FDFAF3）** 卡片、输入框、后台面板：比画布亮，像另贴上去的一张纸。
- **Paper Warm（#FBF2E4）** 卡片 hover、选中行：只差一点点温度，用来代替发光。
- **Ink（#2A2521）** 标题与正文主色。带 3% 暖褐，避免屏幕上的死黑。
- **Ink Soft（#564B40）** 次级正文、说明、导航未选中态。
- **Ink Muted（#77695A）** 时间、字数、图片尺寸等边注。用于正文时也必须保持 ≥4.5:1，不再往下调浅。
- **Accent（#9C542C）** 暖赭主色：主按钮、当前筛选、关键词下划线、一处引文竖线。一屏最多两处可见使用。
- **Accent Hover / Active（#8A4723 / #763C1D）** 按下与悬停时向下压暗，不做提亮，模拟颜料叠一层。
- **Accent Soft（#F2E2D2）** 提示条、次级按钮悬停、标签底。永远配 `ink-soft` 文字，不配暖赭文字（对比度不足）。
- **Accent Ink（#FFFDF8）** 暖赭底上的字色，不用纯白。
- **Ink Wash（#4A5A52）** 淡墨冷绿灰：标签、状态点、分隔线的重版、后台表头。给暖色画面一个冷静的支点。
- **Ink Wash Soft（#E3E8DF）** 淡墨标签底。
- **Border（#E2D6C3）** 默认 1px 发丝线；**Border Strong（#CBBBA4）** 只用于输入框和需要明确边界的容器。
- **Success（#3F6B4A）/ Warning（#8A5A17）/ Error（#9B332C）** 表单与后台状态。都压过饱和度，不出现荧光绿和正红；配套的 `success-soft`、`warning-soft`、`error-soft` 作行内提示底。
- **Overlay（#2A2521F2）** 灯箱遮罩，接近墨色而非纯黑，避免照片边缘发脏。
- **Focus（#C98A5E）** 焦点环专用色，与暖赭同族但更亮，保证在纸面和暖赭按钮上都能看见。

以下数值是默认的「暖沙」配色；站点另有一套冷调的「淡紫」，只换变量不换版式，见下一节。

色彩纪律：暖赭是路标，不是墙纸。一个屏幕里出现第三处暖赭实底时，删掉一处。状态色只出现在表单、后台和提示条，不进入作品陈列区。


### 第二套配色：淡紫（`html[data-theme="lilac"]`）

站点提供两套配色，访客用页头右侧的开关自己切，选择存在 `localStorage["manman:theme"]`，默认「暖沙」。两套共用同一份版式、字号、间距与组件结构，**只替换 CSS 变量**——所以切色时版式不会跳动，也不会出现两套需要分别维护的样式。实现位置：`src/styles.css` 的 `[data-theme='lilac']` 块、`src/components/ThemeToggle.jsx`、`index.html` 里的首屏防闪脚本。

淡紫不是把暖沙"调成紫"，而是一套独立的冷调方案：底色是带一点灰的浅丁香紫（不是粉，也不是蓝），重音用低饱和的紫罗兰。选紫而不是蓝，是因为紫本身带着"暖过的冷"——它和画里的赭石、暖橙不打架，又比蓝色更能托住深色的墨。旧版的天青偏青绿，和暖橙放在一起是硬碰的冷热对比；淡紫则把对比压柔了一档。

| Token | 暖沙 | 淡紫 | 说明 |
| --- | --- | --- | --- |
| `--canvas` | #F8F3E9 | #F4F0F7 | 页面底；浅丁香紫，灰调为主，不偏粉 |
| `--canvas-deep` | #F1E8D9 | #EAE3F1 | 分区底、订阅条、空状态 |
| `--paper` | #FDFAF3 | #FBF9FD | 卡片与面板，比画布亮一档 |
| `--paper-warm` | #FBF2E4 | #EFE9F6 | 卡片 hover、选中行 |
| `--ink` | #2A2521 | #2A2430 | 标题与正文，对底色 13.4:1 |
| `--ink-soft` | #564B40 | #4C4356 | 次级正文，8.3:1 |
| `--ink-muted` | #77695A | #6B6076 | 边注；5.2:1，已是下限，不要再调浅 |
| `--accent` | #9C542C | #6B4E8E | 主按钮、当前筛选、引文竖线；作链接 6.0:1，作底配字 6.5:1 |
| `--accent-hover` | #8A4723 | #5D437D | 悬停压暗 |
| `--accent-active` | #763C1D | #51396D | 按下再压一档 |
| `--accent-soft` | #F2E2D2 | #EAE0F2 | 提示条、标签底，配 `ink-soft` 文字 |
| `--accent-ink` | #FFFDF8 | #FDFAFF | 重音色底上的字，不用纯白 |
| `--ink-wash` | #4A5A52 | #5F6B7A | 冷静的支点色（标签、状态点），紫底下走石板灰蓝 |
| `--border` / `--border-strong` | #E2D6C3 / #CBBBA4 | #E2D9EA / #C6B8D6 | 边框跟着底色走紫调，不混中性灰 |
| `--overlay` | #2A2521F2 | #241E2AF2 | 灯箱遮罩；淡紫版偏深紫墨，暗部不发灰 |
| `--focus` / `--focus-ring` | #C98A5E / rgba(156,84,44,.16) | #A78BC4 / rgba(107,78,142,.18) | 焦点环 |
| `--on-overlay` / `--on-overlay-soft` | #F4ECE1 / #E9DED0 | #F3EEF8 / #DED2EA | 遮罩上的文字，跟各自的主题同族 |
| `--shadow-1/2/3` | 暖褐 rgba(42,37,33,…) | 深紫 rgba(42,36,48,…) | 投影色跟随主题，不共用暖灰 |

对比度实测（淡紫）：正文 13.4:1、次级 8.3:1、辅助 5.2:1、紫罗兰作链接文字 6.0:1、紫罗兰底浅字 6.5:1，全部达到 WCAG AA。

维护纪律：

- 新增任何颜色，必须**两套都定义**，否则切换后会出现只在一套里成立的颜色。
- 组件里不写字面色值。遮罩上的文字、焦点环、投影这类容易写死的地方，一律走 `--on-overlay*` / `--focus*` / `--shadow*` 变量。
- 淡紫是"柔"不是"淡"：底色可以浅，但正文与重音必须保持上面的对比度，不允许为了好看牺牲可读性。
- 主题键是 `lilac`（旧版 `blue` 已在 `index.html` 的防闪脚本里做兼容映射，老访客不会掉回默认色）。
- 默认主题由 `ThemeToggle.jsx` 的初始值决定；如果哪天想锁死单一配色，去掉开关并把 `data-theme` 固定写进 `index.html` 即可，样式层不用改。

## Typography

中文优先，系统字体栈，不加载任何外链字体。标题用宋体系（`'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', serif`），正文用黑体系（`'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui`）。标题字重停在 500–600：宋体加粗到 700 会变成标语口气，而这里需要的是“写下来的”，不是“喊出来的”。

- **display（46px / 1.14 / 500）** 仅首页首屏大标题与作品集页首。移动端降到 32px，平板 38px，行高不变。字号大于 36px 时字距用 0.01em，中文不要负字距。
- **headline-lg（36px / 1.2 / 500）** 页面标题、日志详情标题。移动端 26px。
- **headline-md（27px / 1.32 / 600）** 区块标题，如「精选三件」「我的三个阶段」。
- **headline-sm（21px / 1.4 / 600）** 卡片标题、FAQ 问题、后台面板标题。
- **lead（19px / 1.75）** 首屏一句话自述、日志摘要、关于页开头。宽度不超过 30 字。
- **body-lg（17px / 1.85）** 日志正文、创作手记、关于页故事。这是全站最重要的阅读级，行高刻意放宽到 1.85，因为中文字面率高，1.8 以下会挤。
- **body（16px / 1.8）** 表单输入、留言内容、一般段落。
- **body-sm（14px / 1.7）** 导航、按钮旁注、卡片材料行、筛选 chip、后台表格。
- **caption（13px / 1.6）** 图片说明、表单帮助文字、评论时间。
- **label（12px / 600 / 0.12em）** 小标签与分区眉标，如「创作日志」「礼貌约定」。全中文不加字距会糊，0.12em 刚好形成呼吸；不使用全大写（中文无大小写）。
- **meta（12px 等宽 / 0.04em）** 日期、尺寸、耗时、编号，如 `2026.11.28 · 水彩 · 18 × 26 cm`。等宽数字让列表里的日期能对齐成一条竖线，这是“被认真排版过”的关键细节。
- **quote（24px 宋体 / 1.55）** 日志中的引文与页尾一句自述。不放大到 32px 以上，避免压过标题。
- **button（15px / 600 / 0.02em）** 按钮与提交态文字。

中文排版规则：正文不两端对齐，保持右边缘自然参差；中文段落之间用 1em 间距而非空行；中英混排时数字与英文两侧留 0.15em 空隙（可用 `text-spacing` 或手动空格）；正文行宽 640–680px，17px 下约 34–38 个汉字一行，超过 42 字就换行；标题与正文之间至少 16px，标题上方的空隙始终大于下方（上方 32px、下方 12px），让标题归属下面的内容。

数字与英文用 `meta` 等宽显示在作品信息里，目录和日期列右对齐；价格、尺寸这类需要被比较的数字也用等宽，避免“看起来差不多”。

## Layout

移动优先。375px 是设计基线，不是缩小版桌面。

**栅格与容器。** 手机 4 列、平板 8 列、桌面 12 列，列间距 24px。容器最大 1120px；桌面 1440px 视口下左右各留约 160px，形成画廊级的空。手机左右留白 20px，平板 24px，桌面 40px。正文阅读栏单独限制在 680px，居中但不与容器同宽；图片、卡片可以满容器，文字永远不进满宽。

**纵向节奏。** 手机区块间距 56px，平板 80px，桌面 112px。允许不均：首页首屏与「精选三件」之间用 104px 的大呼吸，三件作品与「我的三个阶段」之间收回到 72px，制造翻页感。相邻两个区块不要连续使用同一个间距值。

**断点。** 375 / 480 / 768 / 1024 / 1440。375 必须无横向滚动，任何元素宽度不超过 `100vw - 40px`；代码块、长英文串、用户留言使用 `overflow-wrap: anywhere`。768 起作品网格从 2 列变 3 列，1024 起变 4 列并启用 12 列栅格。

**图墙。** 手机 2 列、间距 12px；平板 3 列、间距 16px；桌面 4 列、间距 24px，并允许每第 3 列整体下移 24px 形成错落。瀑布流高度由图片比例自然决定，不裁剪成统一方块——这是“作品”和“商品”的区别。分类筛选切换时保持网格容器高度稳定，不整页跳动；只对卡片做 140ms 淡入。

**图片比例。** 作品主图 4:5（0.8），竖构图作品允许 3:4；同一行内不混用两种比例。日志配图 16:9。关于页时间线小图 1:1。头像用 1:1 圆形或 1:1 首字母色块。灯箱内图片最大高 88vh、最大宽 92vw，保持原始比例不裁切，图片下方留一行 `caption` 说明。

**页头与触控。** 固定顶栏手机 64px、桌面 76px；滚动超过 80px 后切换为半透明纸感（`canvas-glass` + 12px 模糊 + 1px 下边线）。移动端抽屉菜单从右侧滑出，宽 `min(320px, 86vw)`，菜单项高度不小于 52px。全站可点元素最小 44×44 CSS 像素，相邻可点元素间距不小于 8px；纯展示的状态标签不承担点击，可以更小。

**列表与分页。** 作品集与日志列表在手机用「加载更多」按钮（高 48px、全宽），桌面用页码；当前页用暖赭下划线而非填充块。加载更多后保留滚动位置，新内容追加在下方。

**三种页面骨架。** 陈列页：标题区（眉标 + 标题 + 一句说明）→ 筛选 → 网格；网格两侧留白大于上下。阅读页：窄栏 680px，标题、日期、正文、配图依次排布，配图可以越出阅读栏到 880px 形成一次“破格”，一篇只破一次。工具页：左侧或上方一个 240–280px 的说明/筛选栏，右侧内容区用 16px 栅格，桌面最大 1280px，比前台宽 160px，承认它是工作台。

## Elevation & Depth

深度只表达“这张纸离桌面多远”，不做发光，不做玻璃拟态。

- **第 0 层 · 画布**：页面底 `canvas`，无阴影。
- **第 1 层 · 纸面**：`paper` 卡片 + 1px `border` 发丝线，阴影 `0 1px 2px rgba(42, 37, 33, 0.04)`。这是全站默认层级。
- **第 2 层 · 抬起**：卡片 hover 时上移 2px，阴影 `0 10px 28px rgba(84, 60, 40, 0.08)`，底色转 `paper-warm`。阴影带暖褐而不是灰黑，避免脏边。
- **第 3 层 · 浮层**：灯箱、抽屉菜单、下拉。灯箱用 `overlay` 全屏遮罩，图片本身不加阴影；抽屉用 `0 24px 64px rgba(42, 37, 33, 0.18)`。
- **页头**：滚动后靠半透明底与 1px 下边线分层，不加阴影，避免遮挡下方作品。

不使用多层堆叠阴影、不用内阴影做“凹陷”、不给输入框加阴影。层级永远同时由底色、边框、阴影三者中至少两者共同表达，这样在低端手机屏幕上也不会塌。

**动效。** 两档时长：微交互 140ms（按钮、chip、链接下划线、焦点环），卡片与面板 240ms（hover 抬升、抽屉、提示条进出），灯箱开合 420ms。缓动统一 `cubic-bezier(0.22, 0.61, 0.36, 1)`——起步快、收尾慢，像笔落纸后停住。hover 时图片在容器内放大到 1.03，卡片文字不上移；筛选切换只做透明度过渡，不做位移动画。尊重 `prefers-reduced-motion: reduce`：关闭位移与缩放，仅保留 120ms 的透明度变化。

## Shapes

形状语言是**纸的直角 + 一点点手抖**。容器以 18px 大圆角（`lg`）为主，卡片内的小图 4px 直角感更强，按钮 12px，输入框 8px，chip 与标签用胶囊 `full`。不使用 24px 以上的大圆角，也不把卡片做成全圆角的手机 App 感。

- **图片**：作品图圆角 4px（`xs`），像一张裁好的画纸；日志配图同样 4px。图片不加描边框，靠 `paper` 卡的 12px 内边距形成白色卡纸边。
- **发丝线**：1px，颜色 `border`；分隔用线而不是阴影。列表项之间用 1px 线 + 20px 内边距，不用斑马纹。
- **手作痕迹**：作品卡允许整体旋转 -1.5° 到 1.5°（仅桌面，且仅限首页精选三件最多一张）；不允许在正文、表单、后台出现旋转。标签允许 2px 级别的错位，但同一行的基线必须齐。
- **重音形状**：暖赭 2px 下划线（悬停时从 40% 宽度展开到 100%）、3px 竖线用于引文左侧、8px 方点用于「礼貌约定」列表。全站不再增加其他装饰形状。
- **焦点环**：2px `focus` 实线 + 3px 偏移，或用 `0 0 0 4px` 的 32% 透明暖赭外环；两种方式全站统一一种。焦点环必须出现在纸面、暖赭按钮、深色灯箱三种底上都可见的位置。

## Components

**固定页头。** 高 64px（桌面 76px），左右内边距 20px（桌面 40px）。左侧站名用 `headline-sm` 宋体，右侧导航用 `body-sm`，间距 24px。滚动后底色切到 `canvas-glass` 并加 12px 模糊与 1px 下边线。当前页导航项下方 2px 暖赭短线，不用加粗。移动端只保留站名 + 48×48 的菜单按钮，抽屉内每项 52px 高、左对齐、底部一条发丝线，最后一项是「约稿与合作」。

**按钮。** 三种：主按钮 `button-primary`（暖赭底、米白字、48px 高、左右 24px、12px 圆角），一屏只出现一个；次按钮 `button-secondary`（纸面底、墨色字、1px `border-strong` 边），hover 转 `accent-soft` 底 + 暖赭字；文字按钮 `button-quiet`（透明底、`ink-soft` 字、44px 高、hover 出现暖赭下划线）。按下时统一 `translateY(1px)` 并切 `accent-active`，不改变尺寸。禁用态：底色转 `canvas-deep`、文字 `ink-muted`、`cursor: not-allowed`，不加透明度滤镜（纸面上半透明会显脏）。所有按钮 `:focus-visible` 显示焦点环，不用 `outline: none`。

**筛选 chip。** 高 44px、胶囊形、水平内边距 16px、`body-sm`。未选中：纸面底 + 发丝边 + `ink-soft` 字；选中：墨色底 + 画布色字（像盖了一方印），不额外加边框；hover：`paper-warm` 底。手机上可横向滚动，两端各留 20px 内边距，滚动条隐藏但保留键盘可达。切换后立即过滤，不出现加载遮罩；被过滤掉的卡片直接移除，剩余卡片 140ms 淡入。

**作品卡。** `paper` 底、18px 圆角、12px 内边距。图片 4:5，容器 `overflow: hidden`，hover 时图片 `scale(1.03)` 且卡片 `translateY(-2px)`。图片下方 12px 是标题（`headline-sm`），再 6px 是材料与日期行（`meta`，如 `水彩 · 2026.10.12`）。卡片整体是一个链接，标题即无障碍名称；不在卡片里再放按钮。悬停时标题下出现 2px 暖赭下划线。

**日志行。** 无卡片底，整行是一条 1px 分隔线 + 20px 上下内边距。左列 `meta` 日期（固定 96px 宽，桌面），右列标题（`headline-md`）+ 两行摘要（`body`，`ink-soft`）+ 标签行。整行 hover 底色转 `paper-warm` 并且左移 2px，暗示“翻开这一页”。手机上日期移到标题上方，摘要最多两行，超出用省略号。标签用 `#第一次调色` 这种带井号的原样文字，不加胶囊底，只在 hover 时加下划线。

**表单字段。** 标签在字段上方 8px，`body-sm`、`ink-soft`、字重 600；输入框高 48px、8px 圆角、`paper` 底、1px `border-strong` 边、水平内边距 14px、`body` 字号；文本域最小高 120px、内边距 16px、`body-lg` 字号、`resize: vertical`。占位文字用 `ink-muted`，且不作为唯一说明——每个字段都有可见标签。

字段状态：**聚焦**时边框转 `accent`，外环 `0 0 0 4px` 的 32% 暖赭，标签同步转 `accent`；**错误**时 1.5px `error` 边框 + `error-soft` 底 + 下方 6px 的错误文字（`form-error`，带 16px 的“!”圆圈图标），错误文字用 `role="alert"` 并在提交失败时把焦点移到第一个错误字段；**成功**时用 `success-soft` 行内条 + 一句具体的话（“留言已贴上墙，谢谢你”），不用绿色对勾大图标；**提交中**按钮文字换成“正在贴上…”，按钮宽度不变、禁用重复提交，字段保持可读但锁定，用户输入永不被清空。校验在失焦时触发，输入变合法后立即移除错误提示。

**图片灯箱。** 全屏 `overlay`，图片居中，四周至少 24px，关闭按钮 48×48 固定在右上（米白描边图标），左右切换按钮 48×48 垂直居中，桌面显示、手机改为图片下方一行「上一张 / 3 / 12 / 下一张」。支持 Esc 关闭与左右方向键，焦点进入灯箱后被限制在其中，关闭后回到触发图片。图片下方一行 `caption`：标题 + 材料 + 尺寸。

**留言卡。** `paper` 底、12px 圆角、20px 内边距。左上 40px 圆形首字母块（`canvas-deep` 底、`ink-soft` 字、`headline-sm` 字号），右侧昵称（`body-sm` 600）与时间（`meta`，`ink-muted`），正文 `body`，心情标签用 `ink-wash` 小字放在右下。卡片间距 12px；不做等高网格，允许内容长短自然参差。新留言插入时顶部出现一条 240ms 的 `success-soft` 提示，3 秒后淡出。

**降级提示条（/studio、/community）。** 不用红色，不用警报图标。`note-banner`：`accent-soft` 底、18px 圆角、20px 内边距、左侧 3px `accent` 竖线。文案先说明白发生了什么，再给下一步：「现在还没连上后台，留言先存在这台设备里，刷新前都能看到。想让我看到的话，也可以直接发邮件。」按钮为次按钮「重试连接」，并附一行 `caption` 显示上次尝试时间。表单在此状态下仍可填写，提交后进入“本地暂存”成功态，不丢内容。

**后台面板（/studio）。** 比前台少一层暖色：面板底用 `paper`，外边线用 `border`，圆角仍 18px，内边距 24px；面板标题 `headline-sm`，右侧状态用 `status-pill`（淡墨底、28px 高、`label` 字号，纯展示）。表格/列表行 `studio-row`：16px 内边距、发丝线分隔、行高不小于 56px，操作按钮用 `button-quiet` 并始终可见（不藏在 hover 里，触屏没有 hover）。编辑区为单列，字段间距 20px，主操作固定在面板底部右侧，高 44px。空列表用 `empty-state` 区块：一句说明 + 一个主按钮「写第一件作品」。

**空状态与加载。** 空状态必须有标题、一句解释、一个动作，例如「这个分类还没有画。换一个看看，或者等我这周更新。」背景 `canvas-deep`、40px 内边距、18px 圆角。加载超过 300ms 才显示骨架卡（`paper` 底 + `canvas-deep` 占位块，不加闪烁动画，只做 1.2s 的呼吸透明度）；超过 15 秒在列表顶部显示一行 `caption`「比平时慢一点，还在加载」。

**订阅条。** `subscribe-bar`：`canvas-deep` 底、18px 圆角、28px 内边距，左侧一句话（`headline-sm`）加一行说明（`body-sm`），右侧邮箱输入 + 主按钮；手机上下堆叠，输入框和按钮均全宽、间距 8px。社交入口以文字链接并列，用中点分隔，不做图标墙。

**FAQ 与引文。** FAQ 每条是按钮 + 展开区，按钮高不小于 56px、`headline-sm` 字号、右侧 +/− 用 1.5px 线条绘制（不用 emoji），展开区 `body`、上方 8px。引文用 `quote` 字号、左侧 3px `accent` 竖线、左侧缩进 24px，不加背景色和卡片。

## Do's and Don'ts

- 正文与背景的对比度必须 ≥4.5:1；`ink-muted` 是最浅的正文色，不要再往浅调，也不要用它写长段落。
- 所有可点元素至少 44×44 CSS 像素；导航、chip、关闭按钮、分页按钮尤其容易做小。
- 每个交互元素都要有可见的 `:focus-visible` 焦点环，颜色用 `focus`；不要因为“不好看”而删掉。
- 每屏只用一个暖赭实底的主按钮；第二个动作降级为次按钮或文字按钮。
- 用手作感只做三件事：纸面层叠、轻微错位、等宽批注；不要加手写字体、胶带、贴纸、纸张纹理底图或涂鸦箭头。
- 图片必须使用真实作品或真实照片；不要用渐变块、SVG 占位图或灰色方框假装图片。
- 不要出现紫色渐变、蓝紫发光、玻璃拟态、彩色左描边卡片、无意义的波浪背景。
- 不要用 emoji 当图标；图标统一 1.6px 描边、24px 网格、`currentColor`。
- 不要使用外部字体 CDN；中文只走系统字体栈，标题宋体、正文黑体，缺字时自然回退。
- 不要使用纯黑 `#000` 或纯白 `#fff`；画布是 `canvas`，纸面是 `paper`，最深的字是 `ink`。
- 不要给正文、表单、后台加旋转或错位；手作感只出现在陈列区，且全页不超过两处。
- 不要让卡片全部等高、全部对称排列；作品集允许自然高度，但同一行的基线和间距必须对齐。
- 不要用“立即拥有”“限时”“爆款”这类营销词；文案是短句、第一人称、允许不确定，例如「这张画得有点歪，但我挺喜欢」。
- 表单出错时保留用户已输入的内容，并在字段旁说明原因和怎么改；不要只说“提交失败”。
- 后台未连接时用 `note-banner` 的温和措辞，不用红色警告、不用“错误”大字。
- 不要把暖赭用成大面积背景或整段文字色；它只承担主操作、当前状态和一处强调。
- 移动端 375px 必须无横向滚动；任何新增组件先在 375px 下检查长标题、长昵称和空内容。
