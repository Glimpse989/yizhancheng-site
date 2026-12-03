# ASSETS.md · 图片资源清单

生成数量：8 张（符合单次构建 8 张上限，无追加申请）。

所有作品图均为 **AI 生成的示意作品**，用于占位与版式验证；站主替换为自己的真实作品后，直接影响 SEO 的 `alt`、`og:image` 与结构化数据。真实替换方式见 `README-DEPLOY.md` 的「换图」一节。

| 运行时路径 | 比例 | 用途 | 来源 | 状态 |
| --- | --- | --- | --- | --- |
| `/assets/images/work-oranges.jpg` | 4:5 | 作品《窗台上的两个橙子》：首页主视觉、作品集、详情页 | imageGenerate | 已生成 1000×1250 |
| `/assets/images/work-apple-studies.jpg` | 3:4 | 作品《一个苹果的三种光》：作品集、详情页、日志配图 | imageGenerate | 已生成 1000×1333 |
| `/assets/images/work-rainy-alley.jpg` | 4:5 | 作品《雨天的巷口》：作品集、详情页、关于页时间线 | imageGenerate | 已生成 1000×1250 |
| `/assets/images/work-vase-study.jpg` | 4:5 | 作品《家里的旧花瓶》：作品集、详情页 | imageGenerate | 已生成 1000×1250 |
| `/assets/images/work-morandi-copy.jpg` | 4:5 | 作品《临摹：莫兰迪的灰》：作品集、详情页 | imageGenerate | 已生成 1000×1250 |
| `/assets/images/work-glass-of-water.jpg` | 3:4 | 作品《夏天的一杯水》：作品集、详情页 | imageGenerate | 已生成 1000×1333 |
| `/assets/images/work-desk-lamp.jpg` | 4:5 | 作品《十一点的台灯》：作品集、详情页、首页精选 | imageGenerate | 已生成 1000×1250 |
| `/assets/images/work-unfinished-hand.jpg` | 3:4 | 作品《还没画完的手》：作品集、详情页、日志配图 | imageGenerate | 已生成 1000×1333 |

## 生成提示词（记录用）

统一风格约束：宣纸米白底、暖赭与淡墨、纸纹可见、笔触诚实、允许不完美；禁止文字、签名、水印、画框。

1. **窗台上的两个橙子**：湿画法水彩，两个橙子放在浅色木窗台上，左侧晨光与长影，边缘略超出铅笔轮廓，留白充分。
2. **一个苹果的三种光**：铅笔素描页，同一个苹果画三次，三种光向、三种排线，保留起稿线与橡皮痕，三张松散排布。
3. **雨天的巷口**：水彩，窄巷、赭石与灰墙、湿地面反光、门口一点绿植，水痕与水渍明显，部分留白。
4. **家里的旧花瓶**：水粉色彩练习，青瓷花瓶配干花，平涂块面、笔触可见、一处颜料滴落。
5. **临摹：莫兰迪的灰**：莫兰迪式静物瓶罐，尘灰、米白、褪色橄榄绿，低对比、边缘模糊。
6. **夏天的一杯水**：针管笔快速速写，一杯水，线条略抖，一次改线，70% 页面留白。
7. **十一点的台灯**：水彩，夜里的台灯、暖光锥、速写本与杯子，深褐与靛青阴影。
8. **还没画完的手**：铅笔，左手三根手指画完、无名指只剩辅助线、小指未动笔。

头像：未使用图片，按 `DESIGN.md` 用「首字母色块」实现（`canvas-deep` 底 + `headline-sm` 字号）。

## 未使用的本地资源

无。8 张全部在页面中被引用（部分在多处复用）。


## 复用说明（小说集栏目）

/writing 与 /writing/:slug 不新增图片：小说封面区直接复用现有作品图（《一盏橙的夜晚》用 work-desk-lamp.jpg，《画到一半的夏天》用 work-unfinished-hand.jpg），/novel-commission 的示例图复用 work-oranges.jpg（封面比例）与 work-rainy-alley.jpg（内页）。换成你自己的小说后，把 src/content/novels.js 里每部的 rt 换成对应配图即可。
