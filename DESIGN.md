---
version: alpha
name: daily-clow-card-design-system
description: A soft magical-girl mobile oracle interface for "今日库洛牌": pearly white and sakura pink surfaces, warm-gold celestial linework, elegant Chinese serif headings, vertical card imagery, speech-bubble reading panels, and a quick ritual flow from question to card reveal to interpretation. The UI must feel luminous, gentle, and ceremonial, not occult, gothic, or generic tarot.
colors:
  sakura-50: "#FFF7FA"
  sakura-100: "#FFF3F7"
  sakura-200: "#FBE0EA"
  sakura-300: "#F6AFC6"
  sakura-500: "#E979A2"
  rose-700: "#B33A5C"
  rose-800: "#8F2848"
  gold-100: "#FFF3CF"
  gold-300: "#F3D48A"
  gold-500: "#E6B95D"
  mint-400: "#74C0A7"
  pearl: "#FFFFFF"
  parchment: "#FFF9EE"
  ink: "#4E3540"
  ink-muted: "#8B6B77"
  night: "#171314"
  line-gold: "rgba(230, 185, 93, 0.46)"
  line-rose: "rgba(179, 58, 92, 0.22)"
typography:
  display-xl:
    fontFamily: "Noto Serif SC, Source Han Serif SC, STSong, Songti SC, serif"
    fontSize: 34px
    fontWeight: 900
    lineHeight: 1.16
    letterSpacing: 0
  display-md:
    fontFamily: "Noto Serif SC, Source Han Serif SC, STSong, Songti SC, serif"
    fontSize: 26px
    fontWeight: 900
    lineHeight: 1.24
    letterSpacing: 0
  title:
    fontFamily: "Noto Serif SC, Source Han Serif SC, STSong, Songti SC, serif"
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.35
    letterSpacing: 0
  body:
    fontFamily: "Noto Serif SC, Source Han Serif SC, STSong, Songti SC, serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.72
    letterSpacing: 0
  ui:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: 0
  caption:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  card-symbol:
    fontFamily: "Georgia, Times New Roman, serif"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.08em
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
components:
  app-canvas:
    backgroundColor: "{colors.sakura-100}"
    textColor: "{colors.ink}"
  ritual-canvas:
    backgroundImage: "assets/bg.png"
    textColor: "{colors.ink}"
  primary-button:
    backgroundColor: "{colors.rose-700}"
    textColor: "{colors.pearl}"
    borderColor: "{colors.gold-500}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "13px 18px"
  secondary-button:
    backgroundColor: "rgba(255, 255, 255, 0.62)"
    textColor: "{colors.rose-700}"
    borderColor: "{colors.line-rose}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  speech-bubble:
    backgroundColor: "rgba(255, 247, 250, 0.86)"
    textColor: "{colors.rose-700}"
    borderColor: "{colors.line-gold}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  reading-panel:
    backgroundImage: "assets/reading_bubble.png"
    textColor: "{colors.rose-700}"
    typography: "{typography.body}"
  clow-card:
    aspectRatio: "1 / 2"
    borderColor: "{colors.gold-500}"
    rounded: "{rounded.sm}"
  bottom-tab:
    backgroundColor: "rgba(255, 249, 238, 0.86)"
    textColor: "{colors.ink-muted}"
    activeTextColor: "{colors.rose-700}"
    borderColor: "{colors.line-gold}"
---

# 今日库洛牌 DESIGN.md

This file defines the visual system for generating UI for "今日库洛牌". Use it for Google Stitch, coding agents, Figma Make, and any product prototype work. The source pattern follows the DESIGN.md idea from VoltAgent's awesome-design-md collection: one plain Markdown file that gives design agents the theme, tokens, components, layout rules, and guardrails needed to generate consistent UI.

## 1. Visual Theme & Atmosphere

The product is a gentle magical-girl oracle app. It should feel like a small daily ritual in a pink-white-gold sky altar: soft clouds, sakura petals, pearl surfaces, warm-gold magic circles, wing ornaments, tiny stars, and vertical Clow-style cards.

The mood is luminous, hopeful, intimate, and slightly ceremonial. It must not become dark tarot, occult horror, gothic fantasy, casino fortune-telling, or generic anime clutter. The UI should feel like "封印解除" as a calm personal moment, not a dramatic prophecy.

Key characteristics:

- Pearly white and sakura pink are the dominant surfaces.
- Warm gold is the ritual accent: borders, dividers, magic circles, selected states, small sparkles.
- Deep rose is the main interactive and text signal.
- Card imagery is the artifact; UI chrome should support the card rather than compete with it.
- Chinese text must remain highly readable on decorative backgrounds.
- Use decoration as framing, not as filler. Stars, petals, wings, moons, and magic runes are allowed only when they do not cover content.

## 2. Color Palette & Roles

### Core Surfaces

| Token | Hex | Role |
|---|---:|---|
| `sakura-50` | `#FFF7FA` | Lightest page wash, settings backgrounds |
| `sakura-100` | `#FFF3F7` | Default app background |
| `sakura-200` | `#FBE0EA` | Soft panels, inactive tab fills |
| `parchment` | `#FFF9EE` | Warm reading surfaces and tab bars |
| `pearl` | `#FFFFFF` | Text fields, card backs, readable content blocks |
| `night` | `#171314` | Reveal overlays, modal scrims, deep contrast behind cards |

### Brand & Accent

| Token | Hex | Role |
|---|---:|---|
| `sakura-300` | `#F6AFC6` | Main decorative pink |
| `sakura-500` | `#E979A2` | Pressed pink and petal highlights |
| `rose-700` | `#B33A5C` | Primary action, headings, reading text |
| `rose-800` | `#8F2848` | High-contrast rose for small text |
| `gold-100` | `#FFF3CF` | Glow fills and selected-card aura |
| `gold-300` | `#F3D48A` | Soft gold borders |
| `gold-500` | `#E6B95D` | Primary ritual gold and active outlines |
| `mint-400` | `#74C0A7` | Rare secondary accent for success, privacy, or gentle status |

### Text & Lines

| Token | Value | Role |
|---|---|---|
| `ink` | `#4E3540` | Primary body text on light surfaces |
| `ink-muted` | `#8B6B77` | Secondary labels and tab text |
| `line-gold` | `rgba(230, 185, 93, 0.46)` | Ornamental borders and dividers |
| `line-rose` | `rgba(179, 58, 92, 0.22)` | Input borders and quiet separators |

Color rules:

- Use rose for actions and reading emphasis, not generic blue.
- Use gold for ritual and selection states, not warning states.
- Use mint rarely; it should feel like a soft confirmation, not a competing brand color.
- Keep text contrast strong: rose text on pearl or parchment, ink on sakura-50/100.
- Avoid full-screen dark surfaces except card reveal overlays.

## 3. Typography Rules

### Font Families

- Display Chinese: `Noto Serif SC, Source Han Serif SC, STSong, Songti SC, serif`
- Body Chinese: same serif stack when the screen is ritual or reading focused.
- Dense UI labels: `system-ui, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif`
- English card names: `Georgia, Times New Roman, serif` or a tasteful small-caps serif.

### Hierarchy

| Token | Size | Weight | Line Height | Use |
|---|---:|---:|---:|---|
| `display-xl` | 34px | 900 | 1.16 | Brand title, reveal headline |
| `display-md` | 26px | 900 | 1.24 | Screen titles, result card name |
| `title` | 20px | 800 | 1.35 | Panel headings |
| `body` | 16px | 500 | 1.72 | Reading text and question text |
| `ui` | 15px | 600 | 1.45 | Buttons, tabs, inputs |
| `caption` | 12px | 600 | 1.4 | Metadata, dates, small labels |
| `card-symbol` | 12px | 700 | 1.2 | English card names |

Typography principles:

- Letter spacing is `0` for Chinese UI. Do not use negative tracking.
- Reading copy needs generous line-height around `1.7`.
- Use serif type for ritual warmth; use sans-serif only where compact UI clarity matters.
- Do not make body text smaller than 15px on mobile.
- Do not put long Chinese paragraphs over busy image regions without a translucent readable panel.

## 4. Component Stylings

### App Canvas

Default app screens use a soft vertical wash from `sakura-50` to `sakura-100`, with subtle warm light. Decorative motifs may sit near corners, but content remains centered and readable.

### Ritual Canvas

Use `assets/bg.png` as the mood reference. The mobile version may crop into the sky altar center. Place a translucent pearl layer or radial light behind text if needed. A gold magic circle should anchor the center of the screen.

### Primary Button

Use for "封印问题", "抽出这张牌", "查看解读", "保存密钥".

- Fill: `rose-700`
- Text: `pearl`
- Border: 1px `gold-500`
- Radius: `8px`
- Height: 48-56px on mobile
- Shadow: soft rose-gold glow, not a dark drop shadow
- Active state: slight scale down to `0.98` and stronger gold border

Primary buttons can have ornate gold edge treatment, but text must be real text and readable.

### Secondary Button

Use for "重新抽牌", "直接抽今日牌", "复制解读".

- Fill: translucent pearl
- Text: `rose-700`
- Border: 1px `line-rose`
- Radius: `8px`
- Height: 44-52px

### Speech Bubble / Question Bubble

Question and reading bubbles should feel like the existing `assets/reading_bubble.png` asset: pink-white, ornamental, airy, and slightly storybook-like.

Rules:

- Use a translucent pearl or parchment interior for legibility.
- Text color should be `rose-700` or `ink`.
- Padding must be generous: 20-28px on mobile.
- Bubble tails or mirrored bubble shapes are allowed, but never force text into an awkward non-rectangular area.

### Text Input

Question input should feel like a magical note field, not a form-heavy enterprise textarea.

- Fill: `rgba(255, 255, 255, 0.68)`
- Border: 1px `line-rose`
- Focus border: 1.5px `rose-700`
- Radius: `8px`
- Min height: 132px on the question screen
- Placeholder: rose at 55-65% opacity

### Clow Card

Cards are vertical and artifact-like.

- Aspect ratio: `1 / 2`
- Border: 1-2px warm gold
- Radius: 8px
- Shadow: warm glow below the card, not a heavy black card shadow
- Selected state: gold halo plus slight scale up
- Reversed state: rotate the card image 180 degrees or show a clear "逆位" tag, but keep the card legible.

Card back reference: `assets/cards_back.png`.

### Reading Panel

Reading panels are soft, scrollable, and divided into calm sections.

Recommended sections:

- "这张牌回应了什么"
- "你现在可以留意"
- "今天的小行动"
- "一句封印语"

Each section title uses `title` or `ui` with rose text. Body uses `body`. Use thin gold separators or tiny star dividers between sections.

### Bottom Tab Bar

Tabs:

- 今日
- 历史
- 牌库
- 设置

Style:

- Height: 64-76px including safe area
- Background: translucent `parchment`
- Border top: 1px `line-gold`
- Active: `rose-700` text and gold star or small magic-circle icon
- Inactive: `ink-muted`

Use familiar icons or simple symbolic marks; do not use long text inside rounded rectangles for tab items.

### Modal / Sheet

Use bottom sheets for settings subflows or API key editing.

- Background: `sakura-50` or `parchment`
- Radius: 16px top corners for mobile sheets
- Scrim: `rgba(23, 19, 20, 0.38)`
- Buttons remain rose/gold.

## 5. Layout Principles

### Mobile First

Primary target: iPhone 15-sized mobile app.

- Minimum touch target: 44px.
- Page padding: 20px on mobile, 24px for larger phones.
- Keep bottom CTA above tab bar or safe area.
- Use single-column layouts for reading, settings, and history.
- Ritual and reveal screens may be full-screen and immersive.

### Screen Patterns

Question home:

- Top logo/title
- Date and short prompt
- Large question bubble
- Primary CTA
- Secondary CTA
- Bottom tabs

Ritual:

- Full-screen background
- Folded question bubble near top
- Magic circle center
- Deck/card spread center
- Instruction or CTA near bottom

Reveal:

- Dimmed ritual background
- Card centered vertically
- Card name below
- Direction tag
- CTA cluster

Reading:

- Top question bubble
- Card summary
- Sectioned reading panel
- Action row

History:

- Filter segmented control
- Date-ordered record list
- Compact card thumbnails

Card library:

- Search
- Category chips
- Card grid with consistent vertical ratios

Settings:

- Calm grouped sections
- Toggles and inputs with clear labels
- Privacy copy short and direct

### Spacing

- Base unit: 8px.
- Component internal padding: 16-24px.
- Card list gap: 12px.
- Screen section gap: 20-28px.
- Do not crowd decorative frames; give text at least 16px from ornamental borders.

## 6. Depth & Elevation

Depth comes from glow, translucent panels, and layered ritual imagery rather than heavy shadows.

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow | Basic surfaces and text blocks |
| Hairline | 1px rose/gold translucent border | Inputs, list rows, soft panels |
| Soft Glow | `0 0 24px rgba(230, 185, 93, 0.22)` | Magic circle, selected card, primary CTA |
| Card Float | `0 18px 42px rgba(143, 40, 72, 0.18)` | Revealed card, important panels |
| Scrim Focus | `rgba(23, 19, 20, 0.38)` overlay | Reveal, modals, loading ritual |

Avoid dark SaaS-style shadows. No harsh black `box-shadow` on pink-white UI.

## 7. Motion & Interaction

Motion should be magical but fast.

Preferred motions:

- Petals drift slowly at the edges.
- Magic circle rotates subtly.
- Card deck lifts and spreads into an arc.
- Selected card scales up slightly and glows.
- Reveal uses a quick flip or light burst.
- Reading text fades in by section.

Timing:

- Micro interactions: 120-180ms.
- Card spread: 420-650ms.
- Reveal: 600-900ms.

Accessibility:

- Respect "减少动画".
- Never make critical text shimmer.
- Loading states must show readable text such as "正在召唤牌意...".

## 8. Responsive Behavior

Mobile:

- Single column.
- Bottom tabs fixed.
- Ritual uses full viewport.
- Reading panel becomes a scrollable page, not a tiny floating bubble.

Tablet:

- Question and reading can use two-column composition: question bubble left, card/result right.
- Card library grid expands to 3-4 columns.

Desktop:

- Existing web version may keep its theatrical layout with card bubble left and reading bubble right.
- Avoid making the mobile prototype look like a desktop page squeezed down.

## 9. Do's and Don'ts

Do:

- Use pink-white-gold magical-girl language.
- Keep card images large and central.
- Use existing assets as visual references.
- Use Chinese UI copy throughout.
- Make the core flow obvious: ask -> draw -> reveal -> read -> save.
- Keep the app emotionally warm and practical.

Don't:

- Do not create a marketing landing page as the first screen.
- Do not use black/purple occult tarot styling as the dominant identity.
- Do not use excessive gradients, floating blobs, or generic bokeh decoration.
- Do not place text over busy sakura/cloud areas without a readable panel.
- Do not make every control a pill; most buttons and cards use 8px radius.
- Do not over-explain features inside the app UI.
- Do not imply deterministic prophecy or frightening outcomes.

## 10. Content Voice

Voice: gentle, clear, specific, and emotionally safe.

Use phrases like:

- "写下此刻想问的问题"
- "封印问题"
- "唤醒牌阵"
- "抽出这张牌"
- "查看解读"
- "保存到历史"
- "一句封印语"

Avoid:

- "你一定会..."
- "灾难即将发生"
- "命运已经注定"
- "唯一正确答案"

Reading copy should give reflection and a small action, not absolute predictions.

## 11. Asset References

Use these local files as visual references when generating UI:

- Background mood: `assets/bg.png`
- Logo mood: `assets/logo.png`
- Card back: `assets/cards_back.png`
- Draw button style: `assets/draw_btn.png`
- Reading bubble: `assets/reading_bubble.png`
- Magic circle: `assets/magic_circle.png`
- Card faces: `assets/cards/*.jpeg`

Image dimensions currently available:

- `bg.png`: 1672 x 941
- `logo.png`: 2172 x 724
- `cards_back.png`: 887 x 1774
- `reading_bubble.png`: 2364 x 1773
- `magic_circle.png`: 1254 x 1254

## 12. Agent Prompt Guide

When generating a new screen, follow this compact instruction:

> Build a high-fidelity Chinese mobile UI for "今日库洛牌" using a soft magical-girl oracle aesthetic: pearly white and sakura pink surfaces, warm-gold celestial linework, deep rose text and actions, elegant Chinese serif headings, vertical Clow card imagery, readable speech-bubble panels, and a clear ritual flow. Keep the screen usable first. Avoid dark tarot, gothic occult styling, generic gradients, overlapping decorative text, and marketing-page composition.

For Stitch specifically:

> Generate iPhone 15 app screens for 今日库洛牌: 今日提问, 抽牌仪式, 牌面揭示, 解读结果, 历史, 牌库, 设置. Use the DESIGN.md tokens and existing assets as visual references. The product should feel pink-white-gold, luminous, gentle, ceremonial, and highly readable in Simplified Chinese.

