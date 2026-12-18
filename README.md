# Web design terms: 6 words to tell an AI

One made-up breakfast shop, **บ้านไข่ดาว** ("fried egg house"), and one landing page. It starts out broken, and then it gets fixed one design principle at a time.
The style, the markup and the words never change. Only the CSS does. If an AI gives you a page that looks "off" and you don't know why, these are the six words to give it.

This is the companion code for the breakfastz Short "6 ศัพท์ดีไซน์ไว้สั่ง AI" ([breakfastz.dev](https://breakfastz.dev)). It follows [web-design-styles](https://github.com/dolphinep/web-design-styles), where the same page is shown in 10 design styles.

```bash
git clone https://github.com/dolphinep/web-design-terms.git
cd web-design-terms
npm install
npm run dev     # http://localhost:5186/?step=0
```

`?step=0` is the broken page. Each step turns on one more fix, so `?step=6` has every fix on. To see a single fix by itself, use `?only=contrast | hier | space | prox | align | consist`.

The page is in [`src/App.tsx`](src/App.tsx). In [`src/style.css`](src/style.css) the good page comes first. Each principle's *broken* version comes after it, scoped under `.page:not(.f-<fix>)`, so every block shows exactly what goes wrong when you skip that principle.

| Before (`?step=0`) | After (`?step=6`) |
|---|---|
| ![Pale, cramped, centred page with mismatched buttons](docs/screenshots/step0.png) | ![The same page, readable and evenly spaced](docs/screenshots/step6.png) |

The six fixes are in the order the video applies them. Each one ends with the prompt from the video (Thai). Copy it and paste it into your AI coding tool.

## 1. Contrast (`?step=1`)

The text was pale grey on cream. WCAG 2.2 asks for [a contrast ratio of at least 4.5:1](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) for normal text, and 3:1 for large text.

![Step 1](docs/screenshots/step1.png)

```text
เช็ก contrast ตัวหนังสือกับพื้น ให้ได้อย่างน้อย 4.5:1 ตาม WCAG
```

## 2. Hierarchy (`?step=2`)

Everything was the same size and weight, and both buttons were equally loud. [Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) means organising the page so the eye knows where to go first. Here the headline gets big, and there is a single primary button.

![Step 2](docs/screenshots/step2.png)

```text
จัด visual hierarchy หัวข้อใหญ่สุด ปุ่มหลักเด่นอันเดียว ปุ่มรองเป็นแบบขอบ
```

## 3. Whitespace (`?step=3`)

Everything was packed against everything else. The fix gives the page padding and gaps between blocks so it can breathe.

![Step 3](docs/screenshots/step3.png)

```text
เพิ่ม whitespace เว้น padding แต่ละส่วนกว้างๆ ระยะระหว่างการ์ด 24px
```

## 4. Proximity (`?step=4`)

There is plenty of space now, but it's in the wrong places: each price sits in a corner far from its dish. "[Items close together are likely to be perceived as part of the same group](https://www.nngroup.com/articles/gestalt-proximity/)." The fix keeps the name and price together and keeps each heading next to its paragraph.

![Step 4](docs/screenshots/step4.png)

```text
จัดตาม proximity ชื่อเมนูกับราคาติดกัน หัวข้อชิดย่อหน้าของมัน
```

## 5. Alignment (`?step=5`)

Some text was centred and some was left-aligned, and the cards were nudged off the line. The fix puts every block on one left edge.

![Step 5](docs/screenshots/step5.png)

```text
จัด alignment ทุกอย่างชิดซ้ายเส้นเดียวกัน ใช้ grid
```

## 6. Consistency (`?step=6`)

Every "+" button and every card corner was different. "[Users should not have to wonder whether different words, situations, or actions mean the same thing](https://www.nngroup.com/articles/consistency-and-standards/)." The fix gives the whole page one button style and one corner radius.

![Step 6](docs/screenshots/step6.png)

```text
ทำให้ consistent ปุ่มแบบเดียว สีเดียว มุมโค้งเท่ากันทุกการ์ด
```

## Screenshots

To re-capture the screenshots, run `npm run dev`, then `node capture.mjs shots`. This writes every step at 2x (1440×900), plus `boxes.json` with the box of every `[data-ui]` region. The video uses those boxes to zoom in.

MIT licensed. The food pictures are drawn in CSS, with no stock photos.
