# 一盏橙 · 部署指南（GitHub + Cloudflare）

这份指南按「你现在拿到的部署包」写，一路点到底。两条路选一条走完即可：

| 路线 | 适合谁 | 以后怎么更新 |
| --- | --- | --- |
| **路线一：GitHub 连 Cloudflare**（推荐） | 想改内容就上线，全程网页操作 | 在 GitHub 网页改文件 → 自动重新部署 |
| **路线二：命令行直传** | 不想建仓库，本机敲命令 | 本机 `npm run build` + 一条 deploy 命令 |

两条路的共同前提：站里有两块「服务端」东西必须建好，否则页面能开但留言和发布台不能用。

- **D1**（数据库）→ 存作品和留言
- **R2**（对象存储）→ 存上传的作品图

只想先看静态作品集、小说、日志，可以先跳过 D1 / R2，之后再回来补。

---

## 零、先认清：三种 Cloudflare 项目，只有一种能用

过去你踩的坑都在这里，先看信号再动手。

| 你在控制台看到什么 | 你建成了什么 | 能不能用 |
| --- | --- | --- |
| 有 **Build command** + **Build output directory** | Pages 项目（连 Git） | ✅ 正是要的 |
| 有 **Build command** + **Deploy command**（`npx wrangler deploy`），没有 output directory | Workers 项目 | ❌ 走错了，删掉重来 |
| 只有上传框，没有任何构建字段 | Pages Direct Upload（拖拽） | ⚠️ 能用，但**不编译 `functions/`**，`/api/*` 全废 |

判断依据：**只有「连了 Git 的 Pages 项目」才会问你 Build output directory**。看不到这一项，说明当前不是这条路线。

另外三条硬事实：

1. **部署包是源码，不是上线包。** zip 要解压，不能直接拖给 Cloudflare 当站点。
2. **`dist/` 不要传上 GitHub。** Cloudflare 自己会构建出来，仓库里放它只会添乱。
3. **`functions/` 必须在仓库根目录。** 它是 `/api/*` 的全部实现，被套在一层子文件夹里就找不到。

---

## 一、准备

命令行检查（路线二需要，路线一可跳过）：

```powershell
node -v      # 需要 18 以上
npm -v
git --version
```

解压部署包，得到 `manman-art` 文件夹。**下面所有命令都在这个文件夹里执行**，不是它的上一层。

```powershell
cd "你的路径\manman-art"
npm install
npm run build      # 产出 dist/，顺带生成 sitemap.xml、robots.txt、_redirects
```

`npm run build` 末尾应该看到 `[gen-seo] 生成 21 个路由页面 + sitemap.xml + robots.txt`。看到这行说明构建正常。

---

## 二、GitHub（路线一必做，路线二跳过）

### 方式 A：全程网页，不装 git

1. 打开解压出来的 `manman-art` 文件夹，**先把里面的 `dist` 文件夹删掉**（构建产物，网页上传不读 `.gitignore`，拖进去会白占仓库）。
2. github.com → 右上角 **+** → **New repository** → 名称填 `yizhancheng-site` → 选 **Private** → **不要**勾 Add README / .gitignore / license → **Create repository**。
3. 新仓库页面点 **uploading an existing file**（或 **Add file → Upload files**）。
4. 进到 `manman-art` 文件夹**里面**，全选内容（`index.html`、`package.json`、`src`、`public`、`functions`、`worker`、`migrations`、`scripts`、`wrangler.toml.example` …）一起拖进上传框。用 **Chrome / Edge**，Safari 拖文件夹经常失败。
   > 拖的是**里面的内容**，不是 `manman-art` 这层文件夹本身。多套一层，Cloudflare 就找不到根目录的 `package.json`，构建必然失败。
5. 文件列表全部出现后，底部写一句 commit message → **Commit changes**。

两条硬限制：**单文件 ≤ 25 MiB**、**一次最多 100 个文件**。这个包去掉 `dist` 后是 59 个文件、最大 287 KB，一次拖完没问题。

点开头的文件（`.gitignore`、`.env.example`）拖拽时常被浏览器跳过。传完看一眼仓库根目录有没有 `.gitignore`；没有就 **Add file → Create new file**，文件名 `.gitignore`，内容：

```
node_modules
dist
.accio
.env
.env.local
.env.*.local
.DS_Store
```

### 方式 B：命令行

```powershell
cd "你的路径\manman-art"

git init
git add -A
git commit -m "一盏橙：画与字的个人站"
git branch -M main

# 先在网页建一个空仓库 yizhancheng-site，然后：
git remote add origin https://github.com/<你的用户名>/yizhancheng-site.git
git push -u origin main
```

HTTPS 推送提示要密码时，**不能填 GitHub 登录密码**。用 Personal access token：GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens，权限给 `Contents: Read and write`，把它当密码填。

### 哪些东西不要进仓库

`.gitignore` 已经挡住 `node_modules`、`dist`、`.accio`、`.env`。

- `wrangler.toml` **可以提交**：里面的 `database_id` 不是密钥，官方推荐放版本库当配置源。
- 真正不能进仓库的只有 `STUDIO_PASSWORD` 和 `SESSION_SECRET`——它们走 Secret，见第六节。

---

## 三、建 D1 和 R2

### 方式 A：控制台

1. **D1**：控制台 → **Workers & Pages**（或 **Storage**）→ **D1 SQL Database** → **Create database**，名称 `yizhancheng-db`。建好后页面顶部显示 `database_id`，抄下来。
2. **R2**：控制台 → **R2** → **Create bucket**，名称 `yizhancheng-images`。首次使用会要求绑一张卡，免费额度内不收费。

### 方式 B：命令行

```powershell
npx wrangler login
npx wrangler d1 create yizhancheng-db        # 记下返回的 database_id
npx wrangler r2 bucket create yizhancheng-images
```

### 配置文件（可选，但推荐）

把 `wrangler.toml.example` 复制成 `wrangler.toml`，填进真实的 `database_id`：

```toml
name = "yizhancheng"
pages_build_output_dir = "dist"
compatibility_date = "2024-11-01"

[[d1_databases]]
binding = "DB"
database_name = "yizhancheng-db"
database_id = "刚才返回的 id"

[[r2_buckets]]
binding = "IMAGES"
bucket_name = "yizhancheng-images"
```

两个名字**必须一模一样**：代码里读的是 `env.DB` 和 `env.IMAGES`，写成 `D1` / `BUCKET` 一律拿不到。

> **绑定只能有一个来源。** 仓库里有 `wrangler.toml` 时，控制台的绑定字段会变成只读并以文件为准；两处同时配会报配置冲突。走网页路线（不建 `wrangler.toml`）则只在控制台配。

---

## 四、建 Pages 项目并连上 GitHub

这一步是过去最容易走丢的地方，按顺序点：

1. 控制台 → **Workers & Pages** → **Create application**。
2. **页面拉到最底部**，点小字链接 **Get started** 或 **Continue to Pages**（不在顶部 Tab 里，所以要往下滚）。
3. 选 **Import an existing Git repository**（= 连 Git）。
4. 授权 GitHub，选中 `yizhancheng-site` → **Begin setup**。
5. 构建设置填：

   | 字段 | 值 |
   | --- | --- |
   | Project name | `yizhancheng` |
   | Production branch | `main` |
   | Framework preset | `Vite`（或 None） |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | 留空（仓库根就是项目根） |

6. **Save and Deploy**。首次构建即使没有 D1 / R2 也能成功，地址是 `https://yizhancheng.pages.dev`。
7. 若报「需要 V2 build system」：项目 → **Settings → Build** → Build system version 选 **V2**，再部署一次。

> 官方现在对新项目会把 Git 连接引导到 **Workers Builds**。如果你在设置页看到的是 **Deploy command**（`npx wrangler deploy`）而不是 Build output directory，说明建成了 Workers 项目——删掉它，回到第 2 步用小字链接进 Pages。本指南只覆盖 Pages 路线。

### 路线二：命令行直传（不建仓库）

```powershell
cd "你的路径\manman-art"

npx wrangler login
npx wrangler pages project create yizhancheng --production-branch main

npm run build
npx wrangler pages deploy dist --project-name yizhancheng
```

**必须在解压出来的项目根目录执行**，`functions/` 在同一层才能被一起上传。以后每次更新，重复最后两行。

---

## 五、建表 + 绑定 + Retry

1. **建表**（三选一）：
   - 命令行：`npx wrangler d1 execute yizhancheng-db --remote --file migrations/0001_schema.sql`
   - 控制台：D1 页面 → **Console** 标签 → 把 `migrations/0001_schema.sql` 全文粘进去 → Execute
   - 本地验证：`npx wrangler d1 execute yizhancheng-db --local --file migrations/0001_schema.sql`

   **不建表 = 接口必然 1101。** `/api/comments` 一查表就报 `no such table: comments`，Cloudflare 把 Worker 抛出的异常统一显示为 `error 1101`。

2. **绑定**（走 `wrangler.toml` 的跳过这步，否则在控制台加）：
   项目 → **Settings → Bindings** → 加 **D1 database**，变量名 `DB`；加 **R2 bucket**，变量名 `IMAGES`。**Production 和 Preview 两栏都要加。**

3. **Retry 一次部署**：项目 → **Deployments** → 最近一次 → **Retry deployment**。绑定只在部署时注入，不加这一步不生效。

4. 验收表结构（应看到 `works` 和 `comments` 两张）：

   ```powershell
   npx wrangler d1 execute yizhancheng-db --remote --command "select name from sqlite_master where type='table'"
   ```

---

## 六、两个密码（Secret）

`/studio` 发布台要用。

```powershell
npx wrangler pages secret put STUDIO_PASSWORD --project-name yizhancheng
npx wrangler pages secret put SESSION_SECRET  --project-name yizhancheng
```

或控制台：项目 → **Settings → Variables and Secrets** → 各加一条，类型必须选 **Secret**（不是明文 variable）。

| 名称 | 要求 | 作用 |
| --- | --- | --- |
| `STUDIO_PASSWORD` | 自己定，12 位以上 | `/studio` 登录密码 |
| `SESSION_SECRET` | ≥ 16 字符随机串 | 给登录 Cookie 签名；换掉它所有会话立即失效 |

生成随机串：

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 七、上线后按这四条验收

| # | 检查 | 通过标准 |
| --- | --- | --- |
| 1 | 打开 `https://yizhancheng.pages.dev` | 首页正常，图注在画面下方两行 |
| 2 | 访问 `https://yizhancheng.pages.dev/api/health` | 返回 JSON，不是 HTML、不是 404 |
| 3 | 访问 `/api/comments` | 返回 `{"comments":[]}`，**不是 1101** |
| 4 | `/studio` 登录后传一张图 | 图片出现在页面上，作品集立刻多一件 |

第 2 条最省事：如果 `/api/health` 返回的是网页 HTML，说明 `functions/` 根本没部署上（典型是拖拽上传），后面几条都不用试了。

---

## 八、以后怎么更新

| 想做的事 | 在哪做 | 要不要重新部署 |
| --- | --- | --- |
| 发新作品、传图 | `/studio` 发布台 | 不用，立刻生效 |
| 改作品文字、日期、分类 | `src/content/works.js` | 要 |
| 改创作日志 | `src/content/journal.js` | 要 |
| 改小说 | `src/content/novels.js` | 要 |
| 改关于我、约稿价目、FAQ | `src/content/site.js` | 要 |

**改日期就是改顺序。** 作品集、首页首屏那张、首页「最新更新」、详情页上一篇/下一篇，全部按日期倒序，不用手动调位置。日期统一写 `YYYY-MM-DD`，同一个文件里只能用一种写法。发布台每行也有日期框，改完立刻重排。

路线一：在 GitHub 网页改文件 → Commit → Cloudflare 自动构建部署（约 1 分钟）。
路线二：`npm run build` + `npx wrangler pages deploy dist --project-name yizhancheng`。

---

## 九、报错对照表

| 现象 | 真正的原因 | 怎么修 |
| --- | --- | --- |
| 上传图片 504、发布台转圈失败 | `functions/` 没部署（拖拽 zip 或只传了 `dist`） | 改走连 Git 或命令行直传 |
| `/api/comments` 报 **error 1101** | D1 没建表（不是绑定不存在——绑定不在会返回 200 空数组） | 执行 `migrations/0001_schema.sql`，再 Retry |
| 页面提示「后台未链接」 | 接口返回 HTML 而不是 JSON，即 Functions 不存在 | 先测 `/api/health` |
| 上传图片 503「图片存储未绑定」 | R2 没绑成 `IMAGES` | Settings → Bindings 补上，Retry |
| 各接口都像没生效 | 加了绑定但没 Retry | Deployments → Retry deployment |
| 登录一直说密码不对 | `STUDIO_PASSWORD` 没设，或设成明文变量 | 用 Secret 重设 |
| 刷新子页面 404 | `dist/_redirects` 没上传 | `npm run build` 会生成，重新部署 |
| 每次刷新登录状态就掉 | `SESSION_SECRET` 在两次部署间变了 | 固定一个值，别每次改 |
| 页面打开但样式全无 | Build output directory 没填 `dist` | 改成 `dist` 重新部署 |
| 构建失败说找不到 `package.json` | 仓库里多套了一层文件夹 | 把文件移到仓库根 |
| 构建报 wrangler.toml 配置冲突 | 文件和控制台同时配了绑定 | 只留一个来源 |
| 部署成功但内容没变 | 看的是旧部署或浏览器缓存 | 看 Deployments 最新那条的 commit |

看服务端日志：项目 → **Deployments** → 某次部署 → **Functions → Real-time logs**。1101 的真实报错（比如 `no such table`）只在这里看得见。

---

## 十、换域名与 SEO 收尾

1. 项目 → **Custom domains** → 添加域名，按提示改 DNS。
2. `VITE_SITE_ORIGIN` 是**构建期**变量，必须在构建之前设好，否则 canonical 和 sitemap 里是占位域名：
   - 路线一：Settings → Variables and Secrets → 加 `VITE_SITE_ORIGIN = https://你的域名`（明文 variable，不是 Secret）→ Retry deployment。
   - 路线二：`$env:VITE_SITE_ORIGIN="https://你的域名"; npm run build; npx wrangler pages deploy dist --project-name yizhancheng`
3. 去 Google Search Console / Bing Webmaster 提交 `https://你的域名/sitemap.xml`。

已经做好的：21 个路由各有预渲染 HTML（title / description / canonical / og / JSON-LD），`robots.txt` 里 `/studio` 已 disallow + noindex。
还没做：站内搜索、标签页、RSS；发布台发的作品没有预渲染 HTML（靠 `_redirects` 回落，Google 能执行 JS 也能收录，只是首屏 meta 是站点默认值）。

---

## 十一、这套站没有做的事（避免误判）

- **没有在线支付**：约稿页只展示与询价，点提交打开你的邮件客户端。
- **留言没有审核后台**，直接上墙。要隐藏某条：
  `npx wrangler d1 execute yizhancheng-db --remote --command "update comments set status='hidden' where id='那条留言的 id'"`
- **上传的图不压缩**，建议自己先压到长边 1200px、200 KB 左右，单张上限 8 MB。
- **没有多管理员、没有找回密码**：忘记就重设 `STUDIO_PASSWORD`。
- **删除作品只能走 SQL**：`delete from works where id='...'`（发布台目前只能转草稿）。
