> **Reference implementation** in this repo: `site/components/home-v6/silicon-garden.tsx` (interaction) and `site/components/home-v6/garden-tree.ts` (the tree), with styles in `site/app/globals.css` (the `sg-` rules). Live in the V6 footer: https://suhascpaunikar.github.io/soskillerportfolio/v6/#contact

# Build "Silicon Garden": an ASCII tree that grows from a silicon wafer

Build an interactive footer piece for a dark, monospace, AI-themed portfolio page. A bare silicon wafer sits above the copyright line, with a button that says **"water it"**. Four waterings lay the wafer down as the ground and grow an ASCII-art **umbrella tree** out of it. The grown tree bears eight AI models as fruit. Clicking a fruit knocks it off the tree and it bounces onto the wafer. Everything is drawn in text characters except the wafer. Nothing is remembered: every visit starts with the bare wafer.

## Stack and ground rules

- A React client component plus a global stylesheet for the keyframes. No canvas, no animation libraries.
- **Deterministic:** never use `Math.random`. Use the seeded `hash()` and `noise()` below, so the server render and the browser draw the identical tree and hydration doesn't mismatch.
- Precompute every growth stage's cells once at module load, as plain data.
- Size everything in `em` and `ch` of the garden box, so the whole piece scales from one `font-size`.
- Respect `prefers-reduced-motion`. Make it keyboard and screen-reader usable. No horizontal scroll from 320px wide. The box height never changes between states.

## Page context

- Background `#0b0c0a` with a faint 48px grid: 1px lines at `rgb(255 255 255 / 0.035)` in both directions.
- Accent lime `#c8f542`. Monospace font JetBrains Mono (`1ch = 0.6em`).
- The piece is the page footer. It sits under the contact card (64px of top padding, 96px on desktop) and is centred. 56px below it is the copyright line: monospace, 12px, `rgb(255 255 255 / 0.35)`.

## Geometry

- **Character grid:** 63 columns × 28 rows. The trunk column is `MID = 31` and the ground row is `BASE = 27`.
- **Garden box:** `position: relative`, centred, `width: 63ch`, `height: 39.5em`, `font-size: clamp(7px, 2.25vw, 11px)`, `line-height: 1.15`, monospace.
- **Grid origin:** `TOP = 1em` below the box top, which leaves room for falling water. Cell `(r, c)` is an absolutely positioned `1ch`-wide, centred span at `left: c ch` and `top: TOP + r × 1.15em`.
- **Ground:** `GROUND = TOP + 28 × 1.15 − 0.15 = 33.05em`. This is the wafer's centre, where the trunk is rooted.
- **Tree coordinates:** `x` is columns from the trunk (positive is right) and `y` is rows above the ground. A point maps to cell `r = BASE − round(y)`, `c = MID + round(x)`.
- **Control row:** below the box, with a 24px gap, a row 44px tall holding the button or a caption.

## The wafer

- **Element:** a `56ch` square centred horizontally, with its centre at `top: GROUND`, `transform-style: preserve-3d`.
  - **Flat (before the first watering):** `translate(-50%,-50%) translateY(-13.3em) perspective(90em) rotateX(0deg)`. This centres it in the box.
  - **Tilted (from the first watering on):** `translate(-50%,-50%) translateY(0) perspective(90em) rotateX(72deg)`, with a 760ms `cubic-bezier(0.5,0,0.2,1)` transition. The wafer lies down and becomes the ground.
- **Stacked discs:** every disc has `border-radius: 50%` and `clip-path: inset(0 0 2.4% 0)`, which cuts the flat edge a real wafer has.
  - Three edge discs at `translateZ(-0.25em / -0.5em / -0.75em)` with `linear-gradient(180deg, #3a3f47, #121418 70%)`. They show the wafer's thickness once it tilts.
  - The top disc has three background layers, blended `screen, soft-light, normal`:
    1. A specular streak: `linear-gradient(118deg, transparent 30%, rgb(255 255 255/.2) 44%, rgb(255 255 255/.04) 52%, transparent 60%)`.
    2. Iridescence: `conic-gradient(from var(--sg-angle), hsl(275 70% 58%/.7), hsl(190 80% 52%/.7), hsl(84 80% 56%/.65), hsl(40 90% 58%/.7), hsl(330 75% 60%/.7), hsl(228 75% 60%/.7), hsl(275 70% 58%/.7))`.
    3. Silicon: `radial-gradient(circle at 38% 30%, #5b616b, #2a2e35 52%, #14161a)`.
  - The top disc also gets `box-shadow: inset 0 0 0 max(1px,.08em) rgb(255 255 255/.16), inset 0 0 2.4em rgb(0 0 0/.55)`.
- **Shimmer:** register `--sg-angle` with `@property` (`<angle>`) and animate it from 0 to 360deg over 26s, linear, infinite. When the box is hovered, the top disc gets `filter: brightness(1.18) saturate(1.25)` over 400ms.
- **Die grid:** an inner circle inset 4.5% (the edge exclusion ring). Two hard-stop linear gradients draw `max(1px,.08em)` lines in `rgb(10 11 13/.6)`, with `background-size: 1.1em 1.1em`, centred.
- **Laser scribe:** the text `sp·2026·w01` near the flat: `bottom: 4.6%`, `0.7em`, letter-spacing `.12em`, `rgb(255 255 255/.3)`.
- **Canopy shade on the wafer:** a disc centred at 54% across and 45% down, `radial-gradient(closest-side, rgb(4 7 3/.78), rgb(4 7 3/.4) 62%, transparent)`. Its width by stage is 0%, 10%, 26%, 46%, 68% of the wafer, transitioning over 1100ms `cubic-bezier(.3,.6,.2,1)` after a 200ms delay.
- **Ripples:** each watering remounts two rings, each 72% of the wafer, centred, with a `max(1px,.12em)` border in `rgb(143 211 255/.85)`. They scale from 0.04 to 1 while fading from 0.9 to 0, over 1100ms `cubic-bezier(.2,.6,.3,1)`, starting at 430ms and 650ms.
- **Ground shadow:** a `66ch × 13em` ellipse behind the wafer, centred on GROUND (`translate(-50%,-42%)`), `radial-gradient(closest-side, rgb(0 0 0/.7), transparent)`. It fades in once the wafer has tilted (700ms, after a 300ms delay).

## The tree when grown (an umbrella tree)

The silhouette is an umbrella tree, like a dragon tree or umbrella acacia. A long, thin, straight trunk takes up about a third of the height and forks into a narrow Y. Thin branches fan out from the fork. They hold up a dense domed crown whose sides droop down like the edge of an umbrella. The trunk, the Y and the branch fan stay clearly visible under the crown.

Draw it in three layers, in this order: the limbs (into their own "wood" layer), then the crown on top, then the trunk last.

### Trunk

- Height: 9 rows (`round(9 × s)` at stage scale `s`).
- Width by row above the ground: 7, then 5, then 3 for every row above that.
- Characters: each edge is `|`, or `/` and `\` where the row below is wider (the flare). The inside is bark grain from `"||:|'|!:"`, picked with `hash(i + 40, floor(dy / 2), 9)` so the grain runs in 2-row streaks.
- Colours: the left third `#c9a173`, the middle `#9a744e`, the right third `#664b33` (lit from the left).
- Roots on the ground row in `#8a6a48`: `__.-'` against the left of the base and `'-.__` against the right.
- Grass tufts in `#7fb83a`, placed only on empty cells. On the ground row: `.,\|/,` at x −17, `,\/,.` at x 13, `'"'` at x −24 and `"|"` at x 21. One row up: `\/` at x −16.

### Limbs, `[from] → [to]` in `[x, y]`

- **Level 1, the fork** (`#c9a173`):
  - `[-1, 9.5] → [-3, 15.5]`
  - `[1, 9.5] → [3, 15.5]`
- **Level 2, branches** (`#9a744e`):
  - `[-1.8, 12.3] → [-13, 15.5]`
  - `[1.8, 12.3] → [13.5, 15.8]`
  - `[-3, 15.5] → [-9.5, 19.6]`
  - `[-3, 15.5] → [-3.5, 20.5]`
  - `[3, 15.5] → [10, 19.4]`
  - `[3, 15.5] → [3, 20.6]`
- **Level 3, twigs** (`#7f6244`):
  - `[-13, 15.5] → [-22, 18]`
  - `[-13, 15.5] → [-19, 19.9]`
  - `[-9.5, 19.6] → [-16, 20.8]`
  - `[-9.5, 19.6] → [-11, 21.6]`
  - `[-3.5, 20.5] → [-7, 22.2]`
  - `[-3.5, 20.5] → [-1, 22.6]`
  - `[13.5, 15.8] → [22.5, 18.2]`
  - `[13.5, 15.8] → [19.5, 19.7]`
  - `[10, 19.4] → [16.5, 20.7]`
  - `[10, 19.4] → [11.5, 21.5]`
  - `[3, 20.6] → [7.5, 22.1]`
  - `[3, 20.6] → [1, 22.6]`
  - `[-7.4, 13.9] → [-14, 21]`
  - `[7.6, 14] → [14.5, 20.9]`
  - `[-17.5, 16.7] → [-26, 18.8]`
  - `[18, 17] → [26.5, 19]`
  - `[-16, 17.7] → [-21, 20.3]`
  - `[16.5, 17.75] → [21.5, 20.2]`

### Drawing a limb as characters

Walk the grid with Bresenham's line algorithm between the rounded end cells. Then group the cells into runs that share a row:

- **One cell in a row:** use `|` if the limb is vertical or rises more than 2.5× its horizontal travel. Otherwise use `/` heading right or `\` heading left.
- **Two or more cells in a row:** the run curves the way hand-drawn ASCII does.
  - Rising to the right: the leftmost cell is `.`, the rightmost `'` and any in between `-`, giving `.-'`.
  - Rising to the left: the leftmost cell is `'`, the rightmost `.`, giving `'-.`.
  - A flat run is all `-`.

  This keeps long, low branches reading as thin slanted lines, never as flat `___` ledges.

### Crown: a domed shell

`DOME = { y: 15.5, a: 31, b: 11, a2: 22.5, b2: 4.2 }`. The crown is the shell between two half-ellipses that share a centre. The outer one is the top of the dome and the inner one its underside. Beyond the ends of the inner one, the shell hangs down at the sides.

At stage scale `s`, use `cy = 15.5s`, `a = 31s`, `b = 11s`, `a2 = a − 8.5√s` and `b2 = b − 6.8√s`. The shell thins more slowly than the tree shrinks, so young crowns still look full.

For every cell, take `x = c − MID`, `y = BASE − r` and the dice `n = hash(r, c, 1)`, then:

1. **Outline:** compute `outer = (x/a)² + ((y−cy)/b)²`. Skip the cell if `outer > 1 + (noise(c/2.2, r/1.1, 5) − 0.5) × rough`, where `rough` is 0.16 when `y > cy + 0.55b` (a smooth top) and 0.4 below that (ragged sides).
2. **Ragged hem:** skip if `y < cy + 0.9s − noise(c/1.7, 3, 6) × 1.6s`. This is where the drooping edges end.
3. **Underside:** compute `inner = (x/a2)² + ((y−cy)/b2)²`. If `inner < 1`, the cell is under the crown. Skip it if `inner < 0.7`; otherwise keep it only when `n ≤ ((inner − 0.7)/0.3) × 0.3`. That leaves stray leaves along the underside.
4. **Light, giving `v` from 0 to 1:**
   - `under = cy + b2·√(1 − (x/a2)²)` when `|x| < a2`, otherwise `under = cy`.
   - `over = cy + b·√(1 − (x/a)²)`.
   - `u = clamp((y − under) / max(0.5, over − under))`. This is how far up through the shell the cell sits.
   - The surface normal is `nx = x/a`, `ny = (y−cy)/b`, `nz = √max(0, 1 − nx² − ny²)`. The light is `L = (−0.52, 0.62, 0.58)`: upper left, a little in front, with y pointing up.
   - `v = 0.14 + 0.34·(normal·L) + 0.48·u + (noise(c/3.4, r/1.7, 7) − 0.5)·0.42 + (hash(r,c,4) − 0.5)·0.14`, clamped to 0…1. The `noise` term breaks the crown into foliage clumps.
5. **Gaps:** if `outer > 0.88`, skip when `n < 0.12`. Otherwise skip when `n < 0.02 + 0.22·(1 − v)³`.
6. **Branches through the shade:** if a limb occupies the cell and `v < 0.42`, leave the limb visible and don't draw a leaf.
7. **Leaf:** pick the colour and character set from `floor(v × 5)`, then the character with `hash(r, c, 2)`. Shadow is sparse and the light is dense, which suits a dark background.
   - 0: `.:,'.` in `#2f4d20`
   - 1: `:;%,` in `#46712a`
   - 2: `%&*%` in `#6a9f35`
   - 3: `&%@&*` in `#96cb43`
   - 4: `&@&*@` in `#c8f542`

Aim for about 330 leaf cells, split roughly 2 / 14 / 32 / 40 / 11 % from shadow to highlight.

## Growth stages

- **Stage 0:** the bare wafer, flat. No tree.
- **Stage 1, a sprout:** hand-drawn and centred on the trunk, listed from the top row down. The stem `|` is `#93b052`, the ground row is grass `#7fb83a`, and the rest is `#a6e05a`.

  ```
   ,-.   .-,
  (   \ /   )
   `-._|_.-'
       |
    .,;|;,.
  ```
- **Stage 2, a sapling:** the generator at `s = 0.5`. Level 1 limbs only, a 1-column trunk and the roots `_` and `_`.
- **Stage 3, a young tree:** `s = 0.75`. Limbs up to level 2, trunk widths 3 then 1, and the roots `_.` and `._`.
- **Stage 4, grown:** `s = 1`. All limbs, trunk widths 7, 5, 3, the roots `__.-'` and `'-.__`, the grass, and the fruit.

The limbs and the dome all scale from the root, so the tree visibly grows into its final shape instead of swapping between drawings.

**Changing stage:** key every cell by `row-col-char-colour`.

- Cells present in both stages stay still.
- New cells grow in: opacity 0 → 1, `translateY(.35em) scale(.5)` → none, over 340ms `cubic-bezier(.2,.7,.2,1)`.
- Cells only in the old stage wilt out: opacity 1 → 0 over 260ms, ease-in.
- Delay each cell by `reach = (BASE − r) + 0.45·|c − MID|`, minus the smallest reach among the changing cells, × 16ms. Growth then climbs the trunk and spreads out to the crown's edge in about 0.7s.

## Fruit: eight AI models

| Label | Lab | Colour | Row | Column (left edge) |
|---|---|---|---|---|
| `(opus)` | Anthropic | `#ec8a64` | 4 | 14 |
| `(fable)` | Anthropic | `#ec8a64` | 3 | 26 |
| `(gemini)` | Google | `#79a8ff` | 6 | 6 |
| `(gpt)` | OpenAI | `#ededed` | 4 | 41 |
| `(sonnet)` | Anthropic | `#ec8a64` | 6 | 46 |
| `(llama)` | Meta | `#b59cff` | 8 | 2 |
| `(mistral)` | Mistral AI | `#ffc04d` | 8 | 50 |
| `(deepseek)` | DeepSeek | `#5ccfe6` | 5 | 24 |

- **Placement:** the fruit hang in the crown and its drooping edges, never over the branch fan. Labels in neighbouring rows never overlap horizontally.
- **Label:** lowercase in parentheses, monospace, weight 600. Draw it at **1.3×** the grid size, so the inner text span is `1.3em` with `line-height: 1`, centred vertically on its row. It covers `ceil((len + 2) × 1.3)` grid columns.
- **Legibility:** `text-shadow: 0 0 .2em #0b0c0a, 0 0 .2em #0b0c0a, 0 0 .9em <lab colour at 33%>`. That's a dark halo over the leaves and a soft glow in the lab colour.
- **Pocket:** in the grown stage, remove the tree cells on the fruit's row from one column before the label to one column after it.
- **Each fruit is a `<button>`** at `left: c ch`, `top: TOP + r × 1.15em`, `height: 1.15em`.
  - **Ripen:** when the tree finishes growing, each fruit pops in: scale 0.2 → 1 with an overshoot, 560ms `cubic-bezier(.3,1.6,.5,1)`. Stagger the delays at 620ms + 70ms × its index in the table.
  - **Hover:** a fruit that hasn't been picked wobbles −7°, 5°, −3° over 620ms.
  - **Click:** the fruit falls onto the wafer.
    - It lands in the next free slot, by pick order. Each slot is `[ch from the trunk, em from the wafer's centre, tilt in degrees]`: `[−9, 2.3, −6]`, `[9, 2.3, 5]`, `[−19, .4, −3]`, `[19, .4, 7]`, `[−16, −1.6, 3]`, `[16, −1.6, −5]`, `[−7, 4.1, 4]`, `[7, 4.1, −7]`.
    - Clamp the slot's x so the whole label stays within 25ch of the trunk.
    - The fall's offsets: `dx = (MID + 0.5 + slotX) − (c + width/2)` in ch and `dy = (GROUND + slotY) − (TOP + r × 1.15 + 0.575)` in em.
    - Animate horizontal and vertical movement on two nested spans. The horizontal one runs 860ms with `cubic-bezier(.3,.1,.6,1)`.
    - The vertical one runs 860ms with gravity and two bounces: landing at 58% (ease-in), up 1em at 74%, down again at 87%, up 0.3em at 94%, settled at 100%. The tilt reaches its slot angle on the first landing and holds.
    - Fallen fruit stay on the wafer with `aria-disabled`.
    - The leaves grow back into the empty pocket: the grow-in animation at 380ms + 25ms per cell.
  - **Focus ring:** 2px lime, 3px offset, 3px radius, drawn on the label span rather than the button. It follows the fruit down to the wafer.

## Watering and interaction

- **Button:** below the box. 44px tall, 8px radius, 1px border at `rgb(255 255 255/.15)`, background `#121411`, monospace 13px at `rgb(255 255 255/.85)`. On hover the border turns light blue at 60%.
  - Contents: a droplet icon in `#8fd3ff`, the label, and four 6px progress dots (`#8fd3ff` for each watering done, white at 15% otherwise).
  - Labels by stage: `water it`, `a little more`, `keep going`, `one last drop`.
- Clicking the wafer itself also waters, until the tree is grown.
- **One watering:**
  - The first: tilt the wafer (760ms). Start the rain at 380ms, advance the stage at 820ms, and accept clicks again at 1150ms.
  - Each later one: rain at 0ms, the next stage at 440ms, clicks again at 820ms.
  - Ignore clicks in between, with `aria-disabled` on the button.
- **Rain:** 18 bold `'` drops in `#8fd3ff`, remounted on each watering.
  - Spread them across 8, 11, 17 or 24 ch either side of the trunk, by the stage being watered.
  - Each falls from the top of the box to `GROUND ± 2.5em`, taking 480–640ms after a delay of up to 280ms, all chosen with `hash()`. Each fades in at 12% and out over the last 10%.
- **Captions:** after the fourth watering, hide the button and show `ripe · tap a fruit to pick it` (monospace 12px, white at 45%). Once all eight are picked, show `harvested · all 8 models`.
- **No persistence:** reloading starts over with the bare wafer. There's no replant control.

## Accessibility

- The wafer, the tree cells and the rain are `aria-hidden`.
- A polite live region announces each step:
  - `A sprout breaks through the silicon.`
  - `It grows into a sapling.`
  - `It is a young tree now.`
  - `Fully grown. Eight models hang ripe on the branches.`
  - `<name> falls onto the wafer.`
  - `All eight models picked.`
- Fruit buttons are labelled `Pick opus, Anthropic`, and after falling `opus, Anthropic, picked` with `aria-disabled`. They stay focusable, so keyboard focus is never lost.
- With `prefers-reduced-motion: reduce`, every change is instant: no tilt transition, rain, ripples, shimmer, grow, wilt or fall animations. A click advances the stage at once, and fallen fruit appear in place on the wafer.

## Helpers (use exactly)

```ts
/** A stable pseudo-random number in [0, 1). */
function hash(a: number, b: number, salt: number) {
  let x = (a * 73856093) ^ (b * 19349663) ^ (salt * 83492791);
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

/** Smooth noise in [0, 1): hashed lattice values blended with smoothstep. */
function noise(x: number, y: number, salt: number) {
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const sx = (x - x0) ** 2 * (3 - 2 * (x - x0));
  const sy = (y - y0) ** 2 * (3 - 2 * (y - y0));
  const upper = hash(x0, y0, salt) * (1 - sx) + hash(x0 + 1, y0, salt) * sx;
  const lower = hash(x0, y0 + 1, salt) * (1 - sx) + hash(x0 + 1, y0 + 1, salt) * sx;
  return upper * (1 - sy) + lower * sy;
}
```

## Done when

- The server and client renders match, with no hydration warnings.
- Nothing scrolls sideways from 320px to 1440px, and the box never changes height.
- Four clicks give four distinct stages, each growing up from the root and out to the crown's edge.
- The grown tree reads as an umbrella tree: a long thin trunk, a narrow Y, a visible fan of thin curved branches, and a dense dome with drooping edges, lit from the upper left.
- All eight fruit are readable on a 375px phone. Each falls, bounces and comes to rest at its own spot inside the wafer's rim, and the leaves close over the gap it left.
- With the keyboard alone, you can tab to the button, press Enter four times, then tab through the fruit and pick each with Enter or Space.
- With reduced motion on, you reach the same states with no animation.
- It runs smoothly. Each stage is under about 700 positioned spans, and a little more during a transition.
