# 瑞典冬季极光 7 天 · 手机友好版

一份可以发给朋友、在手机浏览器里直接看的旅行攻略。纯静态页面：无框架、无外部依赖、无追踪，可离线。

**线上地址**：https://pyguldan.github.io/sweden-aurora-guide/

| 页面 | 内容 |
|---|---|
| `index.html` | 冬季极光 7 天详解：全国线路图 + 北极圈放大图、逐日 D1–D7、交通与距离、装备清单、预订清单、极光备忘、风险预案 |
| `guide.html` | 瑞典总攻略：官方三分区、斯德哥尔摩 Top 10、老城、基律纳、哥德堡、南部群岛、三套行程 |
| `hokkaido/index.html` | 北海道 2027 冬季家庭行程：登别、洞爷湖、留寿都、富良野/美瑛、旭川、札幌/小樽；四人投票、每日 A/B 方案、预算与行前清单 |
| `kansai-hokkaido/index.html` | 大阪 → 北海道 2027 候选地图：三段航班、83 个候选景点/美食/酒店、两张可缩放的示意地图 |

## 目录结构

```
.
├── index.html                    7 天详解（首页）
├── guide.html                    瑞典总攻略
├── hokkaido/
│   └── index.html                北海道 2027 冬季家庭行程（四人投票版）
├── kansai-hokkaido/
│   └── index.html                大阪 → 北海道 2027：航班 + 候选景点/美食/酒店 + 示意地图
├── 404.html
├── sw.js                         Service Worker（离线缓存，必须在根目录才能控制全站）
├── .nojekyll                     Pages 不走 Jekyll
└── assets/
    ├── manifest.webmanifest      PWA 清单
    ├── icon.svg                  图标源文件
    ├── icon-180.png              iOS 主屏图标
    ├── icon-192.png · icon-512.png
    ├── favicon.png
    ├── og-cover.jpg              1200×630 分享封面
    ├── og-cover.svg              封面源文件
    ├── map-national.svg          全国线路图（可单独放大/分享）
    ├── map-arctic.svg            北极圈放大图
    └── qr.png                    指向线上地址的二维码
```

## 已内置的移动端能力

- **添加到主屏幕**：`manifest` + `apple-touch-icon`，iOS/Android 可全屏启动（无地址栏）
- **离线可看**：Service Worker 预缓存全部页面与资源，飞行模式下仍能打开
- **地图放大**：地图区可左右滑动 + 双指缩放；右上角「查看大图」打开全屏 lightbox，支持 ± 缩放
- **触摸优化**：勾选框 22px、手风琴行高加大、导航点击区加大
- **刘海屏适配**：底部按钮与页脚使用 `env(safe-area-inset-bottom)`
- **分享预览**：`og:image` 指向 `og-cover.jpg`，微信/Facebook 分享有封面
- **打印/PDF**：`@media print` 自动隐藏导航、按钮与地图提示

## 发布（GitHub Pages）

仓库名必须是 `sweden-aurora-guide`，站点地址才会是 `https://<用户名>.github.io/sweden-aurora-guide/`。

1. 建仓库：GitHub → New repository → `sweden-aurora-guide` → **Public**（Pages 免费版需要公开仓库）→ 不勾 README/.gitignore
2. 首次推送（HTTPS 方式，密码处填 Personal Access Token）：

```bash
git init -b main
git add -A
git commit -m "Sweden aurora 7-day travel guide"
git remote add origin https://github.com/<用户名>/sweden-aurora-guide.git
git push -u origin main
```

3. 开 Pages：Settings → Pages → Build and deployment → Source `Deploy from a branch` → Branch `main`、Folder `/(root)` → Save
4. 约 1 分钟后访问 `https://<用户名>.github.io/sweden-aurora-guide/`

> 改用 SSH 也可以：`git remote add origin git@github.com:<用户名>/sweden-aurora-guide.git`（需先把本机公钥加到 GitHub）。

## 更新内容后（重要）

Service Worker 会缓存旧版本，**改完内容必须把 `sw.js` 里的 `VERSION` 加一**，例如 `v1` → `v2`：

```js
const VERSION = 'v2';
```

否则访客会继续看到缓存里的旧页面。页面已内置「有新版本，点此刷新」提示条。

## 换域名 / 换仓库名怎么办

需要同步改这几处（都在 `index.html` / `guide.html` 的 `<head>`）：

- `<link rel="canonical" href="...">`
- `og:url`、`og:image`、`twitter:image`
- `assets/qr.png` 重新生成：`npx -y qrcode -w 800 -o assets/qr.png "<新地址>"`

`sw.js` 与页面内的资源路径都是相对路径，不需要改。

## 内容来源

整理自 Visit Sweden 官方旅游网站（visitsweden.com）的首页、Where to go、斯德哥尔摩 Top 10、Gamla stan、基律纳、极光专页与哥德堡页面（2026 年 11 月读取）。
航班时刻、缆车班次、营业时间与价格请以运营方最新公告为准；地图为基于真实经纬度的手绘示意图，非精确比例。
