# ClowTarot

> ⚠️ **安装必读（macOS）**：本 App 未做 Apple 签名/公证，从 [Releases](https://github.com/sanozz31/clowtarot/releases) 下载 dmg 安装后，首次打开会提示「**已损坏，无法打开**」。这是 Gatekeeper 对未签名 App 的拦截，**并非文件损坏**。拖入 Applications 后，在终端执行一次即可正常打开（每次装新版都要执行）：
>
> ```bash
> xattr -dr com.apple.quarantine /Applications/今日库洛牌.app
> ```

ClowTarot 是一个纯静态的互动库洛牌网页应用。它把点击抽牌、库洛牌面展示、开场提问和 DeepSeek 牌意解读整合在一个可直接部署的前端项目里。

项目当前包含 54 张库洛牌、单张抽牌流程、牌面图片、问题气泡、牌意解读弹窗、复制解读和本地历史记录。

## 功能

- **点击抽牌**：通过点击立即占卜、库洛牌阵和抽出的牌完成完整抽牌流程。
- **开场提问**：页面打开后先在左侧粉白气泡中输入问题，最终结果页左侧会以相同气泡样式显示这个问题。
- **完整库洛牌库**：内置 54 张库洛牌，每张牌包含中文牌名、英文牌名、牌面图片、牌面基础含义和正逆位表达。
- **DeepSeek 牌意解读**：显现牌意时，将问题、抽卡结果、牌面、正逆位和抽卡时间随固定 prompt 发送给 DeepSeek，并把固定模板结果填入右侧解读框。
- **本地模板回退**：未配置 DeepSeek API Key 或请求失败时，会使用本地固定模板完成解读。
- **结果展示**：抽牌后显示牌面；点击抽出的牌后显示牌意解读框。
- **复制解读**：一键复制当前解读文本。
- **本地历史数据**：最近解读会保存到浏览器 `localStorage`，不上传服务器。
- **纯静态部署**：无需后端，可部署到 Cloudflare Pages、GitHub Pages、Netlify、Vercel 等静态托管平台。

## 交互流程

### 使用点击

1. 在左侧气泡中输入问题，也可以直接点击「立即占卜」使用默认问题。
2. 点击「立即占卜」或库洛牌，启动牌阵。
3. 点击牌阵选择库洛牌，再点击抽出库洛牌。
4. 点击抽出的库洛牌，显示 DeepSeek 或本地模板生成的牌意解读。
5. 结果页点击「立即占卜」会重置并开始下一轮。

也可以直接点击底部「立即抽牌」按钮，快速生成一次抽牌结果。

## DeepSeek 配置

在浏览器控制台写入：

```js
localStorage.setItem("clowTarotDeepSeekApiKey", "你的 DeepSeek API Key");
```

注意：这是纯静态前端接入方式，API Key 会暴露在浏览器里。正式公开部署时，更推荐把 DeepSeek 请求放到自己的 Worker、Serverless Function 或后端代理中。

## 项目结构

```text
.
├── index.html       # 页面结构
├── styles.css       # 视觉布局与动画样式
├── app.js           # 牌库、抽牌流程和 DeepSeek 牌意解读逻辑
├── electron/        # Electron 主进程与预加载脚本
├── assets/          # 图片素材（牌面、背景、按钮、图标等）
└── README.md
```

## 技术栈

- HTML / CSS / JavaScript
- Electron
- 浏览器 `localStorage`

## 素材说明

项目中的界面素材由 GPT Image 2 生成。卡牌相关素材源自网络，仅用于个人学习、展示与非商用场景。

## 免责声明与隐私

- 本应用的抽牌与 AI 解读内容仅供娱乐、自我反思和灵感记录，不构成医疗、心理、法律、财务、投资或其他专业建议。
- 牌意历史记录和 DeepSeek API Key 会保存在本机 `localStorage` 中；桌面版导出的 Markdown 记录会保存到 `~/Documents/今日库洛牌/records/`。
- 使用 DeepSeek 解读时，你输入的问题、抽到的牌和固定提示词会发送给你配置的第三方 AI 服务；不配置 API Key 时会使用本地模板回退。
- 详细说明请阅读：[免责声明与风险提示](./DISCLAIMER.md)、[隐私与数据安全说明](./PRIVACY.md)。

## 作者

由 [@sanozz31](https://github.com/sanozz31) 制作。项目仍在开发中，如有问题可联系：sanozz@163.com。
