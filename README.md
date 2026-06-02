# ClowTarot

ClowTarot 是一个纯静态的互动库洛牌网页应用。它把摄像头手势识别、桌面点击兜底、库洛牌面展示、开场提问和 DeepSeek 牌意解读整合在一个可直接部署的前端项目里。

项目当前包含 53 张库洛牌、单张抽牌流程、牌面图片、问题气泡、牌意解读弹窗、复制解读，以及适配无摄像头环境的点击操作。

## 功能

- **手势抽牌**：通过 MediaPipe Hands 识别手势。伸出五指进入俯视，右滑摊牌，移动手掌框选，向下挥动或捏合四指抽牌。
- **点击兜底**：不启用摄像头时，可以点击牌堆、点击牌面完成同样流程。
- **开场提问**：页面打开后先在左侧粉白气泡中输入问题，最终结果页左侧会以相同气泡样式显示这个问题。
- **完整库洛牌库**：内置 53 张库洛牌，每张牌包含中文牌名、英文牌名、牌面图片、牌面基础含义和正逆位表达。
- **DeepSeek 牌意解读**：显现牌意时，将问题、抽卡结果、牌面、正逆位和抽卡时间随固定 prompt 发送给 DeepSeek，并把固定模板结果填入右侧解读框。
- **本地模板兜底**：未配置 DeepSeek API Key 或请求失败时，会使用本地固定模板完成解读。
- **结果展示**：抽牌后显示牌面；点击抽出的牌或完成手势确认后显示牌意解读框。
- **复制解读**：一键复制当前解读文本。
- **本地历史数据**：最近解读会保存到浏览器 `localStorage`，不上传服务器。
- **纯静态部署**：无需后端，可部署到 Cloudflare Pages、GitHub Pages、Netlify、Vercel 等静态托管平台。

## 交互流程

### 使用手势

1. 点击左下角「开启手势」并允许摄像头权限。
2. 伸出五指，牌堆切换到俯视状态。
3. 手掌向右滑动，摊开牌组。
4. 左右移动手掌选择牌。
5. 向下挥动或捏合四指抽出牌。
6. 握拳后重新张开五指，显示牌意解读。

### 使用点击

1. 在左侧气泡中输入问题，也可以直接点击「立即占卜」使用默认问题。
2. 点击牌堆进入俯视，再点击摊开牌组。
3. 点击想选的牌并抽出。
4. 点击抽出的牌，显示 DeepSeek 或本地模板生成的牌意解读。
5. 结果页点击「立即占卜」会重置并开始下一轮。

也可以直接点击底部「立即抽牌」按钮，快速生成一次抽牌结果。

## DeepSeek 配置

项目根目录有 `config.js`：

```js
window.CLOWTAROT_DEEPSEEK_API_KEY = "";
```

把引号内填入 DeepSeek API Key 后，页面会调用：

```text
https://api.deepseek.com/chat/completions
```

也可以在浏览器控制台临时写入：

```js
localStorage.setItem("clowTarotDeepSeekApiKey", "你的 DeepSeek API Key");
```

注意：这是纯静态前端接入方式，API Key 会暴露在浏览器里。正式公开部署时，更推荐把 DeepSeek 请求放到自己的 Worker、Serverless Function 或后端代理中。

## 本地运行

这个项目没有构建步骤，直接用静态服务器打开即可。推荐使用 HTTP 服务预览，因为摄像头能力通常需要安全上下文或本地 HTTP 环境。

```bash
python3 -m http.server 5173
```

然后访问：

```text
http://localhost:5173
```

也可以直接打开 `index.html` 查看静态界面，但摄像头权限和外部手势识别库加载可能受浏览器限制。

## 桌面 App

项目已经接入 Electron，可以打包为 macOS App，应用名称为「今日库洛牌」，图标使用 `assets/icon.png`。

首次安装依赖：

```bash
npm install
```

开发预览：

```bash
npm run dev
```

生成 macOS 安装包：

```bash
npm run build
```

打包产物会输出到 `dist/`，包括：

```text
dist/今日库洛牌-1.0.0-arm64.dmg
dist/今日库洛牌-1.0.0-arm64-mac.zip
dist/mac-arm64/今日库洛牌.app
```

在桌面 App 中，每次占卜完成后会把 Markdown 记录写入：

```text
~/Documents/今日库洛牌/records/
```

网页预览模式下无法直接写入本地目录，因此会退回为自动下载 `.md` 文件。

## 部署

项目根目录就是发布目录，部署时不需要运行 build 命令。

Cloudflare Pages 推荐配置：

- Framework preset: `None`
- Build command: 留空
- Build output directory: `/`
- Root directory: 仓库根目录

摄像头手势识别需要 HTTPS；Cloudflare Pages 会默认提供 HTTPS。

## 项目结构

```text
.
├── index.html              # 页面结构
├── styles.css              # 视觉布局、桌面场景、牌面和解读框样式
├── app.js                  # 牌库、手势识别、抽牌流程和 DeepSeek 牌意解读逻辑
├── config.js               # DeepSeek API Key 配置占位
├── package.json            # Electron App 与打包脚本
├── electron/               # Electron 主进程与预加载脚本
├── assets/
│   ├── cards/              # 53 张库洛牌牌面图片
│   ├── bg.png              # 页面背景
│   ├── table.png           # 牌桌素材
│   ├── cards_back.png      # 牌背素材
│   ├── reading_bubble.png  # 牌意解读框素材
│   ├── logo.png            # ClowTarot 标识
│   └── ...                 # 按钮、图标、光标等 UI 素材
└── README.md
```

## 技术栈

- HTML / CSS / JavaScript
- MediaPipe Hands
- 浏览器 `localStorage`
- 静态资源部署

## 素材说明

项目中的界面素材由 GPT Image 2 生成。卡牌相关素材源自网络，仅用于个人学习、展示与非商用场景。

## 隐私说明

摄像头画面只在浏览器本地用于手势识别，不会上传到服务器。牌意历史记录保存在本机浏览器的 `localStorage` 中。

## 作者

由 [@sanozz31](https://github.com/sanozz31) 制作。项目仍在开发中，如有问题可联系：sanozz@163.com。
