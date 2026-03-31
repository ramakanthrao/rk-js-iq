const cssQuestions = {
    easy: [
        {
            id: 1,
            question: "What is the difference between class and ID selectors in CSS?",
            answer: `## Class vs ID Selectors

**ID Selector (#)**
- Unique identifier, should only appear once per page
- Higher specificity (100 points)
- Used for unique elements

**Class Selector (.)**
- Reusable, can appear multiple times
- Lower specificity (10 points)
- Used for styling groups of elements

\`\`\`css
/* ID - unique */
#header { background: blue; }

/* Class - reusable */
.button { padding: 10px; }
\`\`\`

**Best Practice:** Prefer classes for styling, use IDs for JavaScript hooks or anchor links.`
        },
        {
            id: 2,
            question: "Explain the CSS Box Model.",
            answer: `## CSS Box Model

Every element is a rectangular box with four areas:

1. **Content** - The actual content (text, images)
2. **Padding** - Space between content and border
3. **Border** - Surrounds padding
4. **Margin** - Space outside the border

\`\`\`css
.box {
    width: 200px;
    padding: 20px;
    border: 5px solid black;
    margin: 10px;
}
/* Total width = 200 + 40 + 10 + 20 = 270px */
\`\`\`

**box-sizing: border-box** makes width/height include padding and border:
\`\`\`css
* { box-sizing: border-box; }
\`\`\``
        },
        {
            id: 3,
            question: "What are the different position values in CSS?",
            answer: `## CSS Position Values

| Position | Description |
|----------|-------------|
| **static** | Default, normal document flow |
| **relative** | Positioned relative to itself |
| **absolute** | Positioned relative to nearest positioned ancestor |
| **fixed** | Positioned relative to viewport |
| **sticky** | Hybrid of relative and fixed |

\`\`\`css
.relative { position: relative; top: 10px; }
.absolute { position: absolute; top: 0; right: 0; }
.fixed { position: fixed; bottom: 0; }
.sticky { position: sticky; top: 0; }
\`\`\``
        },
        {
            id: 4,
            question: "What is the difference between display: none and visibility: hidden?",
            answer: `## display: none vs visibility: hidden

| Property | Element Space | Events | Accessibility |
|----------|--------------|--------|---------------|
| **display: none** | Removed from layout | No events | Hidden from screen readers |
| **visibility: hidden** | Preserved | No events | May be read by screen readers |

\`\`\`css
.hidden { display: none; }      /* Element doesn't exist in layout */
.invisible { visibility: hidden; }  /* Space reserved, just invisible */
\`\`\`

**opacity: 0** is another option that preserves space AND allows events.`
        },
        {
            id: 5,
            question: "How do you center a div horizontally and vertically?",
            answer: `## Centering a Div

**Method 1: Flexbox (Recommended)**
\`\`\`css
.parent {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}
\`\`\`

**Method 2: Grid**
\`\`\`css
.parent {
    display: grid;
    place-items: center;
    height: 100vh;
}
\`\`\`

**Method 3: Absolute + Transform**
\`\`\`css
.child {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}
\`\`\``
        },
        {
            id: 6,
            question: "What are CSS pseudo-classes and pseudo-elements?",
            answer: `## Pseudo-classes vs Pseudo-elements

**Pseudo-classes (:)** - Define special states
\`\`\`css
a:hover { color: red; }
input:focus { border-color: blue; }
li:first-child { font-weight: bold; }
li:nth-child(odd) { background: #f5f5f5; }
\`\`\`

**Pseudo-elements (::)** - Style specific parts
\`\`\`css
p::first-line { font-weight: bold; }
p::first-letter { font-size: 2em; }
.item::before { content: '→ '; }
.item::after { content: ' ←'; }
\`\`\`

**Note:** Single colon (:before) works but double colon (::before) is the CSS3 standard.`
        },
        {
            id: 7,
            question: "What is Flexbox and when would you use it?",
            answer: `## Flexbox

Flexbox is a one-dimensional layout system for arranging items in rows or columns.

**Container Properties:**
\`\`\`css
.container {
    display: flex;
    flex-direction: row | column;
    justify-content: flex-start | center | space-between;
    align-items: stretch | center | flex-start;
    flex-wrap: nowrap | wrap;
    gap: 10px;
}
\`\`\`

**Item Properties:**
\`\`\`css
.item {
    flex-grow: 1;
    flex-shrink: 0;
    flex-basis: 200px;
    /* shorthand: flex: 1 0 200px; */
}
\`\`\`

**Use Cases:** Navigation bars, card layouts, centering, equal-height columns.`
        },
        {
            id: 8,
            question: "What are media queries and how do you use them?",
            answer: `## Media Queries

Media queries apply CSS based on device characteristics.

\`\`\`css
/* Mobile First Approach */
.container { width: 100%; }

@media (min-width: 768px) {
    .container { width: 750px; }
}

@media (min-width: 1024px) {
    .container { width: 970px; }
}

/* Other features */
@media (orientation: landscape) { }
@media (prefers-color-scheme: dark) { }
@media (hover: hover) { }
@media print { }
\`\`\`

**Common Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px`
        },
        {
            id: 9,
            question: "What is CSS specificity and how is it calculated?",
            answer: `## CSS Specificity

Specificity determines which CSS rule applies when multiple rules target the same element.

**Specificity Hierarchy (highest to lowest):**
1. Inline styles (1000 points)
2. ID selectors (100 points)
3. Class, pseudo-class, attribute (10 points)
4. Element, pseudo-element (1 point)

\`\`\`css
/* Specificity: 0-0-1 (1 element) */
p { color: black; }

/* Specificity: 0-1-1 (1 class + 1 element) */
p.intro { color: blue; }

/* Specificity: 1-0-1 (1 ID + 1 element) */
#main p { color: red; }

/* Specificity: 1-1-1 */
#main p.intro { color: green; }
\`\`\`

**!important** overrides all specificity (avoid when possible).`
        },
        {
            id: 10,
            question: "What are CSS custom properties (variables)?",
            answer: `## CSS Custom Properties (Variables)

Custom properties allow you to store and reuse values.

\`\`\`css
:root {
    --primary-color: #4f46e5;
    --spacing: 16px;
    --border-radius: 8px;
}

.button {
    background: var(--primary-color);
    padding: var(--spacing);
    border-radius: var(--border-radius);
}

/* Fallback value */
.box {
    color: var(--text-color, #333);
}

/* Override in scope */
.dark-theme {
    --primary-color: #818cf8;
}
\`\`\`

**Benefits:** Theming, maintainability, dynamic changes with JavaScript.`
        }
    ],
    medium: [
        {
            id: 11,
            question: "Explain CSS Grid and its main properties.",
            answer: `## CSS Grid

CSS Grid is a two-dimensional layout system.

**Container Properties:**
\`\`\`css
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: auto 1fr auto;
    gap: 20px;
    grid-template-areas:
        "header header header"
        "sidebar main main"
        "footer footer footer";
}
\`\`\`

**Item Properties:**
\`\`\`css
.item {
    grid-column: 1 / 3;  /* span 2 columns */
    grid-row: 1 / 2;
    grid-area: header;
}
\`\`\`

**Useful Functions:**
- \`repeat(3, 1fr)\` - Repeat pattern
- \`minmax(200px, 1fr)\` - Min and max sizes
- \`auto-fit\` / \`auto-fill\` - Responsive grids`
        },
        {
            id: 12,
            question: "What is SASS/SCSS and what are its main features?",
            answer: `## SASS/SCSS

SASS is a CSS preprocessor that extends CSS with programming features.

**Variables:**
\`\`\`scss
$primary: #4f46e5;
$spacing: 16px;
\`\`\`

**Nesting:**
\`\`\`scss
.nav {
    ul {
        list-style: none;
        li {
            display: inline-block;
            a { color: $primary; }
        }
    }
}
\`\`\`

**Mixins:**
\`\`\`scss
@mixin flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
}
.container { @include flex-center; }
\`\`\`

**Extends:**
\`\`\`scss
%button-base { padding: 10px 20px; }
.btn-primary { @extend %button-base; background: blue; }
\`\`\`

**Functions & Operations:**
\`\`\`scss
$width: 100px;
.sidebar { width: $width * 2; }
\`\`\``
        },
        {
            id: 13,
            question: "What are CSS transitions and animations?",
            answer: `## CSS Transitions & Animations

**Transitions** - Smooth property changes
\`\`\`css
.button {
    background: blue;
    transition: background 0.3s ease, transform 0.2s;
}
.button:hover {
    background: darkblue;
    transform: scale(1.05);
}
\`\`\`

**Animations** - Complex, multi-step animations
\`\`\`css
@keyframes slideIn {
    0% { transform: translateX(-100%); opacity: 0; }
    100% { transform: translateX(0); opacity: 1; }
}

.element {
    animation: slideIn 0.5s ease-out forwards;
    /* animation: name duration timing-function delay iteration-count direction fill-mode */
}
\`\`\`

**Timing Functions:**
- ease, ease-in, ease-out, ease-in-out
- linear
- cubic-bezier(0.4, 0, 0.2, 1)`
        },
        {
            id: 14,
            question: "Explain the difference between rem, em, px, and viewport units.",
            answer: `## CSS Units

| Unit | Relative To | Use Case |
|------|-------------|----------|
| **px** | Absolute | Borders, shadows, precise sizes |
| **em** | Parent font-size | Component-scoped sizing |
| **rem** | Root font-size | Consistent, scalable layouts |
| **vw/vh** | Viewport width/height | Full-screen sections |
| **%** | Parent element | Fluid layouts |

\`\`\`css
:root { font-size: 16px; }

.container {
    width: 100vw;
    max-width: 1200px;
    padding: 2rem;        /* 32px */
}

.text {
    font-size: 1.25rem;   /* 20px */
    margin-bottom: 1em;   /* 20px, relative to own font-size */
}

.hero {
    height: 100vh;
    min-height: 600px;
}
\`\`\`

**Best Practice:** Use rem for typography, px for borders, viewport units for full-screen layouts.`
        },
        {
            id: 15,
            question: "How does LESS differ from SASS?",
            answer: `## LESS vs SASS

Both are CSS preprocessors with similar features but different syntax.

**Variables:**
\`\`\`less
// LESS
@primary: #4f46e5;
\`\`\`
\`\`\`scss
// SASS
$primary: #4f46e5;
\`\`\`

**Mixins:**
\`\`\`less
// LESS
.flex-center() {
    display: flex;
    justify-content: center;
}
.box { .flex-center(); }
\`\`\`
\`\`\`scss
// SASS
@mixin flex-center {
    display: flex;
    justify-content: center;
}
.box { @include flex-center; }
\`\`\`

**Key Differences:**
| Feature | LESS | SASS |
|---------|------|------|
| Syntax | CSS-like | Ruby-like or SCSS |
| Compilation | JavaScript (browser/Node) | Ruby/Dart/Node |
| Extends | Limited | Placeholder selectors |
| Functions | Built-in | Built-in + custom |

SASS is generally more powerful; LESS is easier to learn.`
        },
        {
            id: 16,
            question: "What is BEM methodology in CSS?",
            answer: `## BEM (Block Element Modifier)

BEM is a naming convention for CSS classes that improves maintainability.

**Structure:**
- **Block** - Standalone component: \`.card\`
- **Element** - Part of block: \`.card__title\`
- **Modifier** - Variation: \`.card--featured\`

\`\`\`html
<div class="card card--featured">
    <img class="card__image" src="..." />
    <h2 class="card__title">Title</h2>
    <p class="card__text">Content</p>
    <button class="card__button card__button--primary">
        Click
    </button>
</div>
\`\`\`

\`\`\`css
.card { }
.card--featured { border: 2px solid gold; }
.card__title { font-size: 1.5rem; }
.card__button { padding: 10px; }
.card__button--primary { background: blue; }
\`\`\`

**Benefits:** Flat specificity, clear relationships, self-documenting code.`
        },
        {
            id: 17,
            question: "How do you create a responsive image that maintains aspect ratio?",
            answer: `## Responsive Images with Aspect Ratio

**Method 1: aspect-ratio property (Modern)**
\`\`\`css
.image-container {
    width: 100%;
    aspect-ratio: 16 / 9;
}
img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
\`\`\`

**Method 2: Padding hack (Legacy support)**
\`\`\`css
.image-container {
    position: relative;
    width: 100%;
    padding-bottom: 56.25%; /* 9/16 = 56.25% */
}
img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}
\`\`\`

**object-fit values:**
- \`cover\` - Fill container, crop if needed
- \`contain\` - Fit inside, may have gaps
- \`fill\` - Stretch to fill (distorts)`
        },
        {
            id: 18,
            question: "What is the CSS cascade and how does it work?",
            answer: `## The CSS Cascade

The cascade determines which styles apply when multiple rules conflict.

**Order of Priority (highest to lowest):**

1. **Importance** (!important declarations)
2. **Origin**
   - User agent (browser defaults)
   - User styles
   - Author styles
3. **Specificity** (ID > Class > Element)
4. **Source Order** (later rules win)

\`\`\`css
p { color: blue; }           /* Applied first */
p { color: red; }            /* Wins - same specificity, later */
.text { color: green; }      /* Wins - higher specificity */
#main { color: purple; }     /* Wins - ID beats class */
p { color: black !important; } /* Wins - !important */
\`\`\`

**Layers (@layer)** - New cascade control:
\`\`\`css
@layer base, components, utilities;
@layer base { p { color: blue; } }
@layer utilities { .red { color: red; } }
\`\`\``
        },
        {
            id: 19,
            question: "How do you implement dark mode with CSS?",
            answer: `## Dark Mode Implementation

**Method 1: CSS Custom Properties + Class**
\`\`\`css
:root {
    --bg: #ffffff;
    --text: #1a1a1a;
}

.dark-theme {
    --bg: #1a1a1a;
    --text: #ffffff;
}

body {
    background: var(--bg);
    color: var(--text);
}
\`\`\`

**Method 2: prefers-color-scheme**
\`\`\`css
:root {
    --bg: #ffffff;
    --text: #1a1a1a;
}

@media (prefers-color-scheme: dark) {
    :root {
        --bg: #1a1a1a;
        --text: #ffffff;
    }
}
\`\`\`

**Method 3: color-scheme property**
\`\`\`css
:root {
    color-scheme: light dark;
}
\`\`\`

**JavaScript Toggle:**
\`\`\`javascript
document.body.classList.toggle('dark-theme');
localStorage.setItem('theme', 'dark');
\`\`\``
        },
        {
            id: 20,
            question: "Explain CSS transforms and when to use them.",
            answer: `## CSS Transforms

Transforms modify element appearance without affecting document flow.

**2D Transforms:**
\`\`\`css
.element {
    transform: translate(50px, 100px);
    transform: rotate(45deg);
    transform: scale(1.5);
    transform: skew(10deg, 5deg);
    
    /* Multiple transforms */
    transform: translate(50px, 0) rotate(45deg) scale(1.2);
}
\`\`\`

**3D Transforms:**
\`\`\`css
.container {
    perspective: 1000px;
}
.card {
    transform: rotateY(180deg);
    transform-style: preserve-3d;
    backface-visibility: hidden;
}
\`\`\`

**Transform Origin:**
\`\`\`css
.element {
    transform-origin: top left;  /* Default: center */
    transform: rotate(45deg);
}
\`\`\`

**Performance:** Transforms are GPU-accelerated and don't trigger layout recalculation—ideal for animations.`
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you optimize CSS for performance?",
            answer: `## CSS Performance Optimization

**1. Selector Efficiency**
\`\`\`css
/* Avoid */
div.container ul li a { }
*[type="text"] { }

/* Better */
.nav-link { }
\`\`\`

**2. Reduce Reflows/Repaints**
\`\`\`css
/* Avoid layout thrashing */
.animate {
    /* Use transform/opacity instead of top/left/width */
    transform: translateX(100px);
    will-change: transform;
}
\`\`\`

**3. Critical CSS**
- Inline above-the-fold CSS
- Defer non-critical CSS

**4. Minimize CSS**
- Remove unused CSS (PurgeCSS)
- Minify and compress
- Use CSS containment

\`\`\`css
.widget {
    contain: layout style paint;
}
\`\`\`

**5. Reduce CSS complexity**
- Avoid deep nesting
- Use efficient selectors
- Leverage CSS layers for specificity control`
        },
        {
            id: 22,
            question: "Explain CSS containment and content-visibility.",
            answer: `## CSS Containment & Content-Visibility

**CSS Containment** isolates subtrees from the rest of the document.

\`\`\`css
.widget {
    /* Types of containment */
    contain: layout;   /* Layout calculations isolated */
    contain: paint;    /* Not painted outside bounds */
    contain: size;     /* Size is predetermined */
    contain: style;    /* Counter styles isolated */
    
    /* Shorthands */
    contain: strict;   /* All except style */
    contain: content;  /* layout + paint */
}
\`\`\`

**content-visibility** - Skip rendering off-screen content

\`\`\`css
.article {
    content-visibility: auto;
    contain-intrinsic-size: 0 500px; /* Placeholder size */
}
\`\`\`

**Values:**
- \`visible\` - Normal rendering
- \`hidden\` - Never render (like display: none but keeps space)
- \`auto\` - Browser decides based on viewport

**Performance Impact:** Can reduce initial rendering time by 50%+ on long pages.`
        },
        {
            id: 23,
            question: "How do you handle CSS architecture in large applications?",
            answer: `## CSS Architecture at Scale

**1. Methodologies**
- **BEM** - Block Element Modifier naming
- **ITCSS** - Inverted Triangle CSS (specificity layers)
- **SMACSS** - Scalable Modular Architecture

**2. ITCSS Layer Structure**
\`\`\`scss
// 1. Settings - Variables, config
@import 'settings/colors';
@import 'settings/typography';

// 2. Tools - Mixins, functions
@import 'tools/mixins';

// 3. Generic - Reset, normalize
@import 'generic/reset';

// 4. Elements - Raw HTML elements
@import 'elements/headings';

// 5. Objects - Layout patterns
@import 'objects/container';

// 6. Components - UI components
@import 'components/button';
@import 'components/card';

// 7. Utilities - Helper classes
@import 'utilities/spacing';
\`\`\`

**3. CSS Modules / CSS-in-JS**
\`\`\`jsx
import styles from './Button.module.css';
<button className={styles.primary}>Click</button>
\`\`\`

**4. Design Tokens**
\`\`\`json
{ "color": { "primary": { "value": "#4f46e5" } } }
\`\`\``
        },
        {
            id: 24,
            question: "Explain CSS Houdini and its APIs.",
            answer: `## CSS Houdini

Houdini provides low-level APIs to extend CSS.

**1. Paint API** - Custom backgrounds/borders
\`\`\`javascript
// worklet.js
class CirclesPainter {
    paint(ctx, size, props) {
        ctx.fillStyle = 'blue';
        ctx.arc(size.width/2, size.height/2, 50, 0, 2*Math.PI);
        ctx.fill();
    }
}
registerPaint('circles', CirclesPainter);
\`\`\`
\`\`\`css
.element {
    background: paint(circles);
}
\`\`\`

**2. Properties & Values API** - Typed custom properties
\`\`\`javascript
CSS.registerProperty({
    name: '--my-color',
    syntax: '<color>',
    inherits: false,
    initialValue: 'black'
});
\`\`\`

**3. Layout API** - Custom layout algorithms
**4. Animation API** - Performant animations
**5. Typed OM** - Efficient CSS value manipulation

\`\`\`javascript
el.attributeStyleMap.set('width', CSS.px(100));
\`\`\`

**Browser Support:** Paint API has best support; others are emerging.`
        },
        {
            id: 25,
            question: "How do you implement CSS-only solutions for complex UI patterns?",
            answer: `## CSS-Only UI Patterns

**1. Accordion**
\`\`\`html
<details>
    <summary>Click to expand</summary>
    <p>Hidden content</p>
</details>
\`\`\`

**2. Tabs with :target**
\`\`\`css
.tab-content { display: none; }
.tab-content:target { display: block; }
\`\`\`

**3. Modal with :target**
\`\`\`css
.modal { opacity: 0; pointer-events: none; }
.modal:target { opacity: 1; pointer-events: auto; }
\`\`\`

**4. Checkbox Hack Toggle**
\`\`\`css
.toggle-checkbox { display: none; }
.menu { max-height: 0; overflow: hidden; }
.toggle-checkbox:checked ~ .menu { max-height: 500px; }
\`\`\`

**5. CSS-only Carousel**
\`\`\`css
.carousel { scroll-snap-type: x mandatory; overflow-x: auto; }
.slide { scroll-snap-align: start; }
\`\`\`

**6. Has Selector (Parent selector)**
\`\`\`css
.form-group:has(input:invalid) { border-color: red; }
.card:has(img) { padding-top: 0; }
\`\`\``
        },
        {
            id: 26,
            question: "Explain CSS Grid subgrid and its use cases.",
            answer: `## CSS Subgrid

Subgrid allows nested grids to participate in the parent's grid tracks.

\`\`\`css
.parent {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    gap: 20px;
}

.child {
    grid-column: 1 / 4;  /* Span all columns */
    display: grid;
    grid-template-columns: subgrid;  /* Use parent's columns */
}
\`\`\`

**Use Case: Card Grid with Aligned Content**
\`\`\`css
.card-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: auto 1fr auto;  /* header, content, footer */
}

.card {
    display: grid;
    grid-row: span 3;
    grid-template-rows: subgrid;  /* Align to parent rows */
}

.card-header { grid-row: 1; }
.card-body { grid-row: 2; }
.card-footer { grid-row: 3; }
\`\`\`

**Benefits:**
- Perfect alignment across cards
- Dynamic content heights handled
- No JavaScript needed for equal-height columns`
        },
        {
            id: 27,
            question: "How do you implement advanced SASS patterns like maps and functions?",
            answer: `## Advanced SASS Patterns

**Maps for Theming:**
\`\`\`scss
$themes: (
    light: (
        bg: #ffffff,
        text: #1a1a1a,
        primary: #4f46e5
    ),
    dark: (
        bg: #1a1a1a,
        text: #ffffff,
        primary: #818cf8
    )
);

@mixin theme($name) {
    $theme: map-get($themes, $name);
    @each $key, $value in $theme {
        --#{$key}: #{$value};
    }
}

:root { @include theme(light); }
.dark { @include theme(dark); }
\`\`\`

**Custom Functions:**
\`\`\`scss
@function rem($pixels) {
    @return #{$pixels / 16}rem;
}

@function color-contrast($color) {
    $luminance: red($color)*0.299 + green($color)*0.587 + blue($color)*0.114;
    @return if($luminance > 128, #000, #fff);
}

.button {
    font-size: rem(18);  // 1.125rem
    color: color-contrast($primary);
}
\`\`\`

**Loops for Utilities:**
\`\`\`scss
@each $size, $value in (sm: 0.5rem, md: 1rem, lg: 2rem) {
    .p-#{$size} { padding: $value; }
    .m-#{$size} { margin: $value; }
}
\`\`\``
        },
        {
            id: 28,
            question: "Explain @layer and how it changes the cascade.",
            answer: `## CSS @layer (Cascade Layers)

Cascade Layers provide explicit control over specificity ordering.

**Basic Usage:**
\`\`\`css
@layer reset, base, components, utilities;

@layer reset {
    * { margin: 0; box-sizing: border-box; }
}

@layer base {
    a { color: blue; }
}

@layer components {
    .btn { padding: 10px; }
}

@layer utilities {
    .text-red { color: red !important; }
}
\`\`\`

**Order Matters:** Later layers beat earlier layers regardless of specificity.

**Nested Layers:**
\`\`\`css
@layer framework {
    @layer base { }
    @layer components { }
}
/* Reference: framework.base, framework.components */
\`\`\`

**Anonymous Layers:**
\`\`\`css
@layer { /* Lowest priority anonymous layer */ }
\`\`\`

**Importing into Layers:**
\`\`\`css
@import url('framework.css') layer(framework);
\`\`\`

**Benefits:**
- Override frameworks without !important
- Predictable specificity
- Better third-party integration`
        },
        {
            id: 29,
            question: "How do you handle CSS for print and different media?",
            answer: `## CSS for Print & Media

**Print Stylesheet:**
\`\`\`css
@media print {
    /* Hide non-essential elements */
    nav, footer, .sidebar, .no-print {
        display: none !important;
    }
    
    /* Reset backgrounds for ink saving */
    * {
        background: white !important;
        color: black !important;
        box-shadow: none !important;
    }
    
    /* Page breaks */
    h2, h3 { page-break-after: avoid; }
    .article { page-break-inside: avoid; }
    .page-break { page-break-before: always; }
    
    /* Show link URLs */
    a[href]::after {
        content: ' (' attr(href) ')';
        font-size: 0.8em;
    }
    
    /* Page margins */
    @page {
        margin: 2cm;
        size: A4 portrait;
    }
    
    @page :first {
        margin-top: 4cm;
    }
}
\`\`\`

**Other Media Queries:**
\`\`\`css
@media (prefers-reduced-motion: reduce) {
    * { animation: none !important; }
}

@media (prefers-contrast: high) {
    :root { --border-width: 2px; }
}

@media (forced-colors: active) {
    .icon { forced-color-adjust: none; }
}
\`\`\``
        },
        {
            id: 30,
            question: "What are CSS scroll-driven animations?",
            answer: `## CSS Scroll-Driven Animations

Native CSS animations tied to scroll position—no JavaScript needed.

**Scroll Progress Timeline:**
\`\`\`css
@keyframes reveal {
    from { opacity: 0; transform: translateY(100px); }
    to { opacity: 1; transform: translateY(0); }
}

.element {
    animation: reveal linear;
    animation-timeline: scroll();
    animation-range: entry 0% entry 100%;
}
\`\`\`

**View Timeline (element enters viewport):**
\`\`\`css
.card {
    animation: fade-in linear;
    animation-timeline: view();
    animation-range: entry 0% cover 40%;
}

@keyframes fade-in {
    from { opacity: 0; scale: 0.8; }
    to { opacity: 1; scale: 1; }
}
\`\`\`

**Progress Bar:**
\`\`\`css
.progress-bar {
    position: fixed;
    top: 0;
    height: 4px;
    background: blue;
    transform-origin: left;
    animation: grow-width linear;
    animation-timeline: scroll(root);
}

@keyframes grow-width {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
}
\`\`\`

**Benefits:** 
- No JavaScript scroll handlers
- GPU-accelerated
- Smooth 60fps animations`
        }
    ]
};

module.exports = cssQuestions;
