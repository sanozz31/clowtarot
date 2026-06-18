# Stitch Prompt: 今日库洛牌 Mobile App Prototype

Use this prompt in Google Stitch to generate a high-fidelity mobile app prototype.

```text
Create a high-fidelity mobile app prototype for a Chinese app named "今日库洛牌" (Daily Clow Card).

The app is a gentle magical-girl daily oracle experience inspired by Clow Cards. It helps users write down one question, perform a small card-drawing ritual, reveal one card, read an AI-style interpretation, and save the result to history. The UI language must be Simplified Chinese.

Design for iPhone 15 size. Create multiple connected screens, not a landing page. The first screen should be the usable app home.

Visual direction:
- Soft magical-girl aesthetic, sakura pink, pearly white, warm gold, celestial symbols, clouds, petals, stars, moons, wing motifs.
- Elegant and polished, dreamy but readable.
- Use Chinese serif-like display typography for headings and clean readable text for body.
- Avoid a dark tarot look. This should feel like a pink-white-gold ritual app, gentle and luminous.
- Card corners and UI cards should be subtle, around 8px radius. Do not make everything pill-shaped.
- Use gold linework, delicate frames, soft shadows, small sparkles, and magic-circle motifs.
- Keep contrast strong enough for Chinese text.

Color palette:
- Pearly background: #FFF3F7
- Sakura pink: #F6AFC6
- Deep rose text: #B33A5C
- Warm gold: #E6B95D
- Mint accent: #74C0A7
- Night overlay: #171314
- Body text: #4E3540

Core navigation:
Bottom tabs with icons and labels:
1. 今日
2. 历史
3. 牌库
4. 设置

Screen 1: 今日 / Question Home
- Header with ornate logo-style title "今日库洛牌".
- Show today's date and a small prompt: "写下此刻最想被回应的问题".
- A large pink-white speech bubble input area with placeholder: "例如：我该如何看待现在这段关系？"
- Primary button: "封印问题"
- Secondary text button: "直接抽今日牌"
- Bottom tab bar visible.
- Background should hint at a sky altar, sakura clouds, subtle gold magic symbols.

Screen 2: 抽牌仪式 / Ritual
- Immersive full-screen ritual scene.
- Top small folded bubble showing the user's question.
- Center: golden magic circle, stacked Clow card backs in the middle.
- Bottom instruction: "轻触牌堆，唤醒牌阵"
- Include a primary action state or annotation showing the next step: after tapping, cards spread in an arc or orbit around the magic circle.
- Add a selected card with stronger glow and label "已选择".
- CTA: "抽出这张牌"
- Use petal particles and shimmer effects as visual cues.

Screen 3: 牌面揭示 / Card Reveal
- A dramatic reveal screen focused on one vertical Clow-style card.
- Show example card: "光 / THE LIGHT".
- Add a small direction tag: "正位".
- Subtitle: "这张牌正在回应你的问题"
- Primary button: "查看解读"
- Secondary button: "重新抽牌"
- Background slightly dimmed with a gold halo behind the card.

Screen 4: 解读结果 / Reading
- Top bubble displays the user's question.
- Summary block: "光 / THE LIGHT", "正位", current date/time.
- Main reading panel divided into four sections:
  1. "这张牌回应了什么"
  2. "你现在可以留意"
  3. "今天的小行动"
  4. "一句封印语"
- Use realistic sample Chinese copy, warm and specific, not too long.
- Actions: "复制解读", "保存到历史", "再抽一次"
- Include loading state somewhere as a small variant: "正在召唤牌意..."

Screen 5: 历史
- Date-ordered list of past readings.
- Each item shows a card thumbnail, card name, direction, one-line question preview, and date.
- Top segmented filter: "全部", "收藏", "最近 7 天"
- Include a star favorite indicator.
- Include one empty-state mini card on the side or below: "还没有被封印的记录".

Screen 6: 牌库
- Search bar: "搜索牌名或英文名"
- Category chips: "元素", "行动", "情绪", "关系", "时间", "未知"
- Grid of Clow card thumbnails with names:
  光 THE LIGHT, 暗 THE DARK, 火 THE FIREY, 风 THE WINDY, 水 THE WATERY, 地 THE EARTHY, 镜 THE MIRROR, 梦 THE DREAM.
- Use consistent vertical card ratios and gold outlines.
- Bottom tab bar visible.

Screen 7: 设置
- Sections:
  - "AI 解读" with DeepSeek API Key input, save button "保存密钥", toggle "使用 AI 解读".
  - "体验" with toggles "保存历史", "减少动画".
  - "隐私" text: "历史记录保存在本机，不会上传。"
  - Button "清空历史"
  - About contact line: "sanozz@163.com"
- Keep this screen calm, utilitarian, and visually consistent.

Interaction requirements:
- Show a clear flow from question home -> ritual -> reveal -> reading.
- Use visible tap targets and mobile-friendly spacing.
- Make the card drawing experience feel ceremonial but fast.
- Do not create marketing hero pages.
- Do not use generic tarot occult visuals; use soft pink, gold, wings, sakura, clouds, stars, and magic circles.
- Do not put large explanatory feature text on the main screens.

Sample reading copy for the result screen:
"光牌提醒你，答案并不在更用力地追问里，而在把已经存在的线索照亮。今天适合把问题说清楚、把事实列出来，也适合相信某个已经出现的善意信号。小行动：给自己十分钟，写下三件确定的事，再决定下一步。封印语：我允许光进入尚未清楚的地方。"
```

## Optional Asset References

If Stitch supports image upload, use these local assets as references:

- Background mood: `/Users/sano/Projects/260616ClowTarot_v1.1/assets/bg.png`
- Logo mood: `/Users/sano/Projects/260616ClowTarot_v1.1/assets/logo.png`
- Card back: `/Users/sano/Projects/260616ClowTarot_v1.1/assets/cards_back.png`
- Draw button style: `/Users/sano/Projects/260616ClowTarot_v1.1/assets/draw_btn.png`
- Reading bubble: `/Users/sano/Projects/260616ClowTarot_v1.1/assets/reading_bubble.png`
- Magic circle: `/Users/sano/Projects/260616ClowTarot_v1.1/assets/magic_circle.png`

## Follow-up Iteration Prompt

After Stitch creates the first version, use this refinement prompt:

```text
Refine the prototype to feel closer to the provided visual assets: more pearly white and sakura pink, more delicate warm-gold linework, less generic tarot darkness. Make the ritual screen more immersive, with the magic circle and card deck as the visual center. Ensure all Chinese text remains readable and no UI text overlaps with decorative elements. Keep the app practical: question input, draw card, reveal result, reading, history, card library, and settings should all remain clear and tappable.
```

