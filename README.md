<div align="center">

# 潮韵风华 · 潮汕文化数字展馆

**传承潮汕文脉，讲好家乡故事。**

以「新中式展陈」为视觉语言，用图像与文字梳理潮汕的民俗节令、非遗技艺、民居风物与工夫茶事。

[![Vue](https://img.shields.io/badge/Vue-3.2-42b883?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-3.0-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Vue Router](https://img.shields.io/badge/Vue_Router-4.1-42b883?logo=vue.js&logoColor=white)](https://router.vuejs.org/)
[![Element Plus](https://img.shields.io/badge/Element_Plus-2.4-409eff?logo=element&logoColor=white)](https://element-plus.org/)
[![Style](https://img.shields.io/badge/Style-%E6%96%B0%E4%B8%AD%E5%BC%8F%E5%B1%95%E9%99%88-b5382e)](docs/前端优化与美化方案.md)

**纯前端 · 零后端依赖 · 响应式适配 · 可访问性友好**

</div>

---

![潮韵风华 · 首页首屏](docs/screenshots/home-hero.jpg)

## 项目简介

「潮韵风华」是一个面向公众的**潮汕文化数字展馆**。从正月里营老爷的锣鼓、英歌舞的棍阵，到潮绣的一针一线、木雕的一刀一凿、枫溪陶瓷的窑火与嵌瓷的屋脊——我们把散落在祠堂、戏台、茶桌与屋脊檐下的文化线索，重新整理成一座可以在浏览器里慢慢游赏的线上展馆。

页面取意**宣纸、朱砂、描金、瓷青与墨色**：暖白纸底上压一道朱砂主色，以描金细线、印章、编号与短横线作母题；标题用宋体，正文用黑体；卡片、按钮、标签与动效均来自同一套设计令牌，让四个页面像同一卷展陈长卷的不同章节。

项目为纯前端实现（Vue 3 + Vite + Vue Router + Element Plus），所有内容数据与图片随项目打包，**无需任何后端服务**，构建后即可静态部署。桌面端与移动端均做了完整适配：固定导航滚动变实底、胶囊筛选、活动详情弹窗、潮绣缩略图切换、岁时节令时间轴、移动端抽屉菜单与 404 兜底页一应俱全。

### 内容一览

| 页面 | 路由 | 呈现内容 |
| --- | --- | --- |
| 首页 | `/` | 编辑式 Hero、特色民俗、非遗技艺预览、文化溯源 |
| 民俗活动 | `/folk-activities` | 9 项活动与分类筛选、6 个岁时节令时间轴、英歌舞与营老爷详解、详情弹窗 |
| 非遗技艺 | `/heritage` | 潮绣、潮州木雕、枫溪陶瓷、嵌瓷四大技艺与 4 位传承人 |
| 关于我们 | `/about` | 缘起、数据带、我们呈现、内容说明与致谢、联系我们 |
| 404 | 未匹配路径 | 「四〇四 · 此路不通，且回巷口」兜底页 |

### 项目亮点

- **新中式展陈视觉**：以设计令牌统一色彩、字号、间距、圆角与阴影，通篇无硬编码色值；Hero 眉标、章节编号、印章与金色短线贯穿全站。
- **完整的内容与交互**：9 项民俗活动支持分类筛选与数量统计，活动卡片可打开详情弹窗；潮绣主图可随缩略图切换；英歌舞、营老爷配有信息卡与四步流程条。
- **细腻而克制的动效**：`v-reveal` 指令在元素进入视口时淡入上移，卡片错峰出现，并完整尊重 `prefers-reduced-motion`。
- **工程化与性能**：路由懒加载、Element Plus 按需引入并手动分包、图片懒加载与固定比例容器、失败兜底、页面独立标题与滚动策略。
- **可访问性**：语义化标签、跳转主内容链接、键盘可操作的卡片与筛选器、`aria-*` 状态、清晰焦点环、移动端抽屉支持 Esc 关闭与滚动锁定。
- **响应式适配**：在 390px / 768px / 1440px 三档视口下均无横向溢出，移动端提供汉堡抽屉导航。

---

## 页面展示

> 以下截图均由 Chrome 无头浏览器在真实生产构建（`npm run preview`）上渲染截取：桌面端视口 **1440 × 900**，移动端视口 **390 × 844**。

### 一、首页 · 一卷潮汕风物

| 首屏 · 传承千载 潮汕风情 | 特色民俗 · 四张图文卡 |
| :---: | :---: |
| ![首页首屏](docs/screenshots/home-hero.jpg) | ![首页 · 特色民俗](docs/screenshots/home-customs.jpg) |
| 全屏影像 Hero、编辑式大标题、主次按钮、四项数据条与竖排地域字 | 英歌舞、营老爷、工夫茶、潮州建筑四张全出血图文卡 |

| 非遗技艺预览 · 四宫格 | 文化溯源 · 错位拼贴与印章 |
| :---: | :---: |
| ![首页 · 非遗技艺预览](docs/screenshots/home-crafts.jpg) | ![首页 · 文化溯源](docs/screenshots/home-origin.jpg) |
| 四张悬停放大卡片，点击可带 `?craft=` 直达非遗页对应技艺 | 民居与粿品图片错位叠放，配潮韵印章、引语与文化标签 |

### 二、民俗活动 · 锣鼓与节令

| 页面 Hero | 特色活动 · 分类筛选 |
| :---: | :---: |
| ![民俗活动 · 页面 Hero](docs/screenshots/folk-hero.jpg) | ![民俗活动 · 分类筛选](docs/screenshots/folk-activities.jpg) |
| 深色影像叠加朱砂渐变，金色强调字点亮主题 | 胶囊筛选条吸顶显示，实时统计各分类数量 |

| 筛选「表演类」· 实时联动 | 岁时节令 · 左右交替时间轴 |
| :---: | :---: |
| ![民俗活动 · 筛选表演类](docs/screenshots/folk-filter-acting.jpg) | ![民俗活动 · 岁时节令时间轴](docs/screenshots/folk-timeline.jpg) |
| 选中「表演类」后仅保留 3 项活动，计数与卡片同步过渡 | 以中轴线串联正月至冬至的六个节令节点 |

| 重点活动 · 英歌舞详解 | 营老爷 · 四步流程条 |
| :---: | :---: |
| ![民俗活动 · 英歌舞详解](docs/screenshots/folk-highlight.jpg) | ![民俗活动 · 营老爷流程](docs/screenshots/folk-process.jpg) |
| 图文左右分栏，朝代、特点、地区、时间四项信息卡 | 请神、巡游、聚会、回銮四步流程，配「查看活动日程」按钮 |

### 三、非遗技艺 · 一雕一嵌，一针一线

| 回纹 Hero | 潮绣 · 主图与缩略图 |
| :---: | :---: |
| ![非遗技艺 · 页面 Hero](docs/screenshots/heritage-hero.jpg) | ![非遗技艺 · 潮绣](docs/screenshots/heritage-embroidery.jpg) |
| 朱砂底回纹装饰，四个分类标签吸顶随行 | 4:5 大幅主图配四张缩略图，点击即可切换 |

| 潮绣 · 切换至第二张作品 | 潮州木雕 · 刀凿生花 |
| :---: | :---: |
| ![非遗技艺 · 潮绣切换](docs/screenshots/heritage-embroidery-2.jpg) | ![非遗技艺 · 潮州木雕](docs/screenshots/heritage-woodcarving.jpg) |
| 切换主图的同时同步更新图注与 `aria-pressed` 状态 | 文字在左、大图在右，以印章式工具卡替代缺失图片：刻刀、凿子、锉刀 |

| 枫溪陶瓷 · 作品与工艺步骤 | 嵌瓷 · 主图与细节拼贴 |
| :---: | :---: |
| ![非遗技艺 · 枫溪陶瓷](docs/screenshots/heritage-ceramics.jpg) | ![非遗技艺 · 嵌瓷](docs/screenshots/heritage-qianci.jpg) |
| 通花瓷、瓷塑、釉上彩三件作品，附拉坯、修坯、彩绘、烧制工艺卡 | 广角全景配细节方图，应用部位以标签呈现 |

| 传承人物 · 四位守艺人 |
| :---: |
| ![非遗技艺 · 传承人物](docs/screenshots/heritage-inheritors.jpg) |
| 四位非遗代表性传承人的 3:4 肖像卡，标注级别、技艺与简介 |

### 四、关于我们 · 一方水土

| 页面 Hero | 缘起 · 一方水土 |
| :---: | :---: |
| ![关于我们 · 页面 Hero](docs/screenshots/about-hero.jpg) | ![关于我们 · 缘起](docs/screenshots/about-story.jpg) |
| 朱砂渐变覆盖木雕影像，点题「关于潮韵风华」 | 引语「前世不修，今生潮州」与 4:5 竖幅图片、潮韵印章 |

| 数据带 · 四项内容规模 | 我们呈现 · 三个入口 |
| :---: | :---: |
| ![关于我们 · 数据带](docs/screenshots/about-stats.jpg) | ![关于我们 · 我们呈现](docs/screenshots/about-entries.jpg) |
| 墨色底上的四项数字，呼应首页统计 | 三张带编号的入口卡片，直达民俗、非遗与联系 |

| 内容说明与致谢 | 联系我们 |
| :---: | :---: |
| ![关于我们 · 内容说明](docs/screenshots/about-credit.jpg) | ![关于我们 · 联系我们](docs/screenshots/about-contact.jpg) |
| 传承人信息来源说明与致谢名单 | 墨色联系卡与邮件按钮，下接金色描边页脚 |

### 五、细节与兜底

| 活动详情弹窗 | 404 · 此路不通，且回巷口 |
| :---: | :---: |
| ![活动详情弹窗](docs/screenshots/folk-dialog.jpg) | ![404 页面](docs/screenshots/not-found.jpg) |
| 点击任意活动卡后居中弹出，展示大图、分类、介绍与时间地点 | 朱砂大字「四〇四」、菱形暗纹与返回首页/民俗页按钮 |

---

## 移动端适配

在 390 × 844 视口下，导航收为汉堡按钮与全屏抽屉，筛选条横向滑动，卡片单列排布，时间轴改为纵向堆叠，所有页面均无横向滚动。

| 首页 | 特色民俗 | 民俗活动 · 筛选与卡片 | 岁时节令时间轴 |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/mobile-home.jpg" alt="移动端 · 首页" width="180" /> | <img src="docs/screenshots/mobile-home-customs.jpg" alt="移动端 · 特色民俗" width="180" /> | <img src="docs/screenshots/mobile-folk-cards.jpg" alt="移动端 · 民俗活动" width="180" /> | <img src="docs/screenshots/mobile-folk-timeline.jpg" alt="移动端 · 岁时节令" width="180" /> |

| 非遗技艺 | 关于我们 | 联系我们 | 抽屉导航 |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/mobile-heritage-crafts.jpg" alt="移动端 · 非遗技艺" width="180" /> | <img src="docs/screenshots/mobile-about.jpg" alt="移动端 · 关于我们" width="180" /> | <img src="docs/screenshots/mobile-about-contact.jpg" alt="移动端 · 联系我们" width="180" /> | <img src="docs/screenshots/mobile-drawer.jpg" alt="移动端 · 抽屉导航" width="180" /> |

---

## 整页长图

<details>
<summary><b>展开查看四个页面的完整长图（点击可查看原图）</b></summary>

<br />

| 首页 · 整页 | 民俗活动 · 整页 | 非遗技艺 · 整页 | 关于我们 · 整页 |
| :---: | :---: | :---: | :---: |
| [![首页整页长图](docs/screenshots/full-home.jpg)](docs/screenshots/full-home.jpg) | [![民俗活动整页长图](docs/screenshots/full-folk.jpg)](docs/screenshots/full-folk.jpg) | [![非遗技艺整页长图](docs/screenshots/full-heritage.jpg)](docs/screenshots/full-heritage.jpg) | [![关于我们整页长图](docs/screenshots/full-about.jpg)](docs/screenshots/full-about.jpg) |

</details>

---

## 设计系统

视觉遵循「新中式展陈」：**宣纸暖白为底，朱砂红为主色，描金为辅，瓷青点缀，墨色收束**。所有值集中定义在 `src/styles/tokens.css`，页面与组件只引用变量。

| 角色 | 色值 | 意象与用途 |
| --- | --- | --- |
| 宣纸 | `#FAF6EF` | 页面主底色，配内联 SVG 纸纹噪点 |
| 朱砂 | `#B5382E` | 主按钮、激活态、重点字、印章 |
| 描金 | `#C9A063` | 眉标、细线、页脚描边与装饰母题 |
| 瓷青 | `#2F5D62` | 冷色点缀，平衡暖调 |
| 墨色 | `#2A2420` / `#1F1A17` | 正文、页脚与联系卡深色底 |

- **字体**：标题 `Noto Serif SC / 思源宋体 / 宋体` 回退栈；正文 `PingFang SC / Noto Sans SC / 微软雅黑` 回退栈。
- **流式字号**：`clamp()` 定义 display / h1 / h2 等层级，移动端自动收缩。
- **形状与阴影**：8 / 14 / 22px 三档圆角，卡片阴影悬停时上浮并带朱砂投影。
- **动效**：统一 `cubic-bezier(0.22, 1, 0.36, 1)` 缓动，`prefers-reduced-motion` 下全部降级。

---

## 技术栈

| 类别 | 选型 | 说明 |
| --- | --- | --- |
| 框架 | Vue 3（`<script setup>`） | Composition API，单文件组件 |
| 构建工具 | Vite 3 | 开发热更新与生产构建，`manualChunks` 分包 |
| 路由 | Vue Router 4 | 懒加载、`meta.title`、`scrollBehavior`、别名兼容、404 |
| 组件库 | Element Plus 2 | 按需自动引入，主题变量覆盖为朱砂色 |
| 图标 | `@element-plus/icons-vue` | 随用随引 |
| 样式 | 原生 CSS + CSS 变量 | `tokens → reset → base → element` 四层 |
| 工程规范 | ESLint + Prettier | `npm run lint` / `npm run format` |

---

## 快速开始

环境要求：Node.js ≥ 16，npm ≥ 8。

```sh
npm install       # 安装依赖
npm run dev       # 启动开发服务器
npm run build     # 生产构建，产物输出到 dist/
npm run preview   # 本地预览构建产物（http://localhost:4173）
npm run lint      # ESLint 检查并自动修复
npm run format    # Prettier 格式化 src/
```

部署时将 `dist/` 作为静态站点根目录即可。由于路由使用 HTML5 History 模式，服务器需配置回退到 `index.html`，例如 Nginx：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## 目录结构

```text
.
├── docs/
│   ├── 前端优化与美化方案.md     # 项目扫描诊断、优化路线与验收清单
│   └── screenshots/              # README 展示截图（桌面端 / 移动端 / 整页长图）
├── public/                       # favicon 等静态资源
├── src/
│   ├── components/
│   │   ├── layout/               # AppHeader（固定导航 + 移动端抽屉）、AppFooter
│   │   ├── common/               # PageHero、SectionHeader、AppImage（懒加载 + 失败兜底）
│   │   └── cards/                # ActivityCard
│   ├── composables/              # useScrollHeader（导航滚动变实底）
│   ├── config/                   # nav.js（导航 / 页脚链接唯一数据源）
│   ├── data/                     # site / activities / timeline / inheritors / crafts
│   ├── directives/               # reveal.js（v-reveal 滚动入场）
│   ├── router/                   # 路由表：懒加载、标题、404、hash 滚动
│   ├── styles/                   # tokens → reset → base → element
│   ├── views/
│   │   ├── home/                 # 首页
│   │   ├── folk-activities/      # 民俗活动
│   │   ├── heritage/             # 非遗技艺
│   │   ├── about/                # 关于我们
│   │   └── not-found/            # 404
│   ├── App.vue                   # 统一提供导航、页脚与路由出口
│   └── main.js                   # 应用入口：样式、路由、v-reveal 指令
├── index.html                    # 中文页面元信息与内联 SVG favicon
├── vite.config.js                # 按需引入插件与手动分包
└── package.json
```

---

## 工程约定

- **设计令牌唯一来源**：颜色、字号、间距、圆角、阴影统一取自 `src/styles/tokens.css`，不在页面中硬编码色值。
- **图片统一 import**：素材通过 `import` 进入 `src/data/*` 或视图，禁止在数据中写 `'src/assets/...'` 字符串路径；统一使用 `AppImage` 组件，自带懒加载、固定比例占位与失败兜底。
- **导航数据唯一来源**：导航与页脚链接来自 `src/config/nav.js`，一律使用命名路由 `:to="{ name }"`。
- **Element Plus 按需引入**：组件与样式由 `unplugin-vue-components` / `unplugin-auto-import` 自动引入，无需在 `main.js` 全量注册。
- **页面不重复导航与页脚**：统一由 `App.vue` 提供，页面根元素只负责自身内容。
- **路由别名兼容**：`/heritage` 为规范路径，同时通过 alias 兼容旧的 `/Intangible-cultural-heritage-techniques` 与 `/intangible-heritage`。

---

## 文档

- [前端优化与美化方案](docs/前端优化与美化方案.md)：项目原始扫描诊断、P0–P3 优化路线图、逐页美化方案与验收清单（含完成状态标记）。

---

## 说明

- 本站图片与文字用于潮汕文化的公益展示与学习，图片版权归原作者所有；如有疏漏或表述不当，欢迎联系指正。
- 非遗技艺部分的传承人信息参考公开资料整理；活动时间与地点为一般性民俗介绍，实际以各地当年安排为准。
- 本项目用于学习与文化交流，未声明开源许可。

<div align="center">

**潮韵风华** · 广东 · 潮州 / 汕头 / 揭阳

</div>
