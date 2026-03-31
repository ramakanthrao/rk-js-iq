const htmlQuestions = {
    easy: [
        {
            id: 1,
            question: "What is the difference between HTML and HTML5?",
            answer: `## HTML vs HTML5

**HTML5** is the latest version of HTML with new features:

| Feature | HTML4 | HTML5 |
|---------|-------|-------|
| Doctype | Complex | Simple: \`<!DOCTYPE html>\` |
| Semantic tags | Limited | header, nav, section, article, etc. |
| Media | Requires plugins | Native audio, video |
| Graphics | None | Canvas, SVG |
| Storage | Cookies only | localStorage, sessionStorage |
| Forms | Basic | New input types (email, date, range) |

**New HTML5 Elements:**
\`\`\`html
<header>, <footer>, <nav>, <main>, <section>, <article>, <aside>
<figure>, <figcaption>, <details>, <summary>, <mark>, <time>
<audio>, <video>, <canvas>, <svg>
\`\`\``
        },
        {
            id: 2,
            question: "What are semantic HTML elements?",
            answer: `## Semantic HTML Elements

Semantic elements clearly describe their meaning to browsers and developers.

**Non-Semantic (Avoid):**
\`\`\`html
<div class="header">...</div>
<div class="navigation">...</div>
\`\`\`

**Semantic (Preferred):**
\`\`\`html
<header>Site header</header>
<nav>Navigation links</nav>
<main>
    <article>
        <section>...</section>
    </article>
    <aside>Sidebar</aside>
</main>
<footer>Site footer</footer>
\`\`\`

**Benefits:**
- **Accessibility:** Screen readers understand structure
- **SEO:** Search engines better understand content
- **Maintainability:** Easier to read and maintain
- **Consistency:** Standard vocabulary for developers`
        },
        {
            id: 3,
            question: "What is the purpose of the DOCTYPE declaration?",
            answer: `## DOCTYPE Declaration

DOCTYPE tells the browser which version of HTML the page uses.

**HTML5 (Modern):**
\`\`\`html
<!DOCTYPE html>
\`\`\`

**Historical DOCTYPEs:**
\`\`\`html
<!-- HTML 4.01 Strict -->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN"
"http://www.w3.org/TR/html4/strict.dtd">

<!-- XHTML 1.0 -->
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
\`\`\`

**Without DOCTYPE:**
- Browser enters "quirks mode"
- Renders CSS inconsistently
- Legacy behavior for old pages

**Best Practice:** Always include \`<!DOCTYPE html>\` at the top of your HTML documents.`
        },
        {
            id: 4,
            question: "What is the difference between block and inline elements?",
            answer: `## Block vs Inline Elements

**Block Elements:**
- Start on a new line
- Take full available width
- Can contain other block and inline elements

\`\`\`html
<div>, <p>, <h1>-<h6>, <ul>, <ol>, <li>, 
<header>, <footer>, <section>, <article>, <form>
\`\`\`

**Inline Elements:**
- Don't start on new line
- Take only necessary width
- Can only contain inline elements

\`\`\`html
<span>, <a>, <strong>, <em>, <img>, <br>,
<input>, <label>, <button>, <code>
\`\`\`

**Inline-Block:**
\`\`\`css
.element {
    display: inline-block; /* Hybrid behavior */
}
\`\`\`
- Flows inline like text
- Respects width/height like block`
        },
        {
            id: 5,
            question: "What are HTML data attributes?",
            answer: `## HTML Data Attributes

Custom attributes for storing extra information on elements.

**Syntax:**
\`\`\`html
<div 
    data-user-id="123"
    data-role="admin"
    data-is-active="true"
>
    User Card
</div>
\`\`\`

**Accessing in JavaScript:**
\`\`\`javascript
const element = document.querySelector('div');

// Using dataset
element.dataset.userId;    // "123"
element.dataset.role;      // "admin"
element.dataset.isActive;  // "true"

// Using getAttribute
element.getAttribute('data-user-id');
\`\`\`

**Accessing in CSS:**
\`\`\`css
[data-role="admin"] {
    border: 2px solid gold;
}

/* Display value */
div::after {
    content: attr(data-role);
}
\`\`\`

**Use Cases:** Store state, configuration, tooltips, toggle behaviors.`
        },
        {
            id: 6,
            question: "What is the difference between id and class attributes?",
            answer: `## id vs class Attributes

| Feature | id | class |
|---------|-----|-------|
| Uniqueness | Must be unique per page | Can be reused |
| CSS Selector | #myId | .myClass |
| JavaScript | getElementById() | getElementsByClassName() |
| Specificity | High (100) | Medium (10) |
| URL Anchor | Can link with #id | No |

\`\`\`html
<!-- ID - Unique identifier -->
<section id="main-content">
    <h1 id="page-title">Title</h1>
</section>

<!-- Class - Reusable -->
<button class="btn btn-primary">Submit</button>
<button class="btn btn-secondary">Cancel</button>
\`\`\`

**Best Practices:**
- Use **class** for styling
- Use **id** for:
  - Anchor links (\`<a href="#section">\`)
  - JavaScript hooks
  - Form label associations
  - One-off unique elements`
        },
        {
            id: 7,
            question: "How do you embed audio and video in HTML5?",
            answer: `## HTML5 Audio & Video

**Video:**
\`\`\`html
<video 
    width="640" 
    height="360" 
    controls
    autoplay
    muted
    loop
    poster="thumbnail.jpg"
>
    <source src="video.mp4" type="video/mp4">
    <source src="video.webm" type="video/webm">
    Your browser doesn't support video.
</video>
\`\`\`

**Audio:**
\`\`\`html
<audio controls>
    <source src="audio.mp3" type="audio/mpeg">
    <source src="audio.ogg" type="audio/ogg">
    Your browser doesn't support audio.
</audio>
\`\`\`

**Attributes:**
- \`controls\` - Show playback controls
- \`autoplay\` - Auto-play (needs muted for most browsers)
- \`muted\` - Start muted
- \`loop\` - Replay continuously
- \`poster\` - Thumbnail image (video)
- \`preload\` - auto, metadata, or none`
        },
        {
            id: 8,
            question: "What are the new input types in HTML5?",
            answer: `## HTML5 Input Types

\`\`\`html
<!-- Email with validation -->
<input type="email" required>

<!-- URL -->
<input type="url">

<!-- Phone number -->
<input type="tel" pattern="[0-9]{3}-[0-9]{4}">

<!-- Number with range -->
<input type="number" min="0" max="100" step="5">

<!-- Date/Time -->
<input type="date">
<input type="time">
<input type="datetime-local">
<input type="month">
<input type="week">

<!-- Color picker -->
<input type="color" value="#ff0000">

<!-- Range slider -->
<input type="range" min="0" max="100" value="50">

<!-- Search -->
<input type="search" placeholder="Search...">
\`\`\`

**Benefits:**
- Built-in validation
- Mobile-optimized keyboards
- Native UI controls
- No JavaScript needed for basic validation`
        },
        {
            id: 9,
            question: "What is the meta viewport tag?",
            answer: `## Meta Viewport Tag

Controls how a page is displayed on mobile devices.

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
\`\`\`

**Properties:**
| Property | Description |
|----------|-------------|
| width | Viewport width (device-width or pixels) |
| height | Viewport height |
| initial-scale | Initial zoom level (1.0 = 100%) |
| minimum-scale | Minimum zoom (e.g., 0.5) |
| maximum-scale | Maximum zoom (e.g., 3.0) |
| user-scalable | Allow pinch zoom (yes/no) |

**Common Patterns:**
\`\`\`html
<!-- Standard responsive -->
<meta name="viewport" content="width=device-width, initial-scale=1">

<!-- Prevent zoom (accessibility concern!) -->
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
\`\`\`

**Without Viewport Tag:** Mobile browsers render page at desktop width (~980px) and scale down.`
        },
        {
            id: 10,
            question: "What is the difference between <script>, <script async>, and <script defer>?",
            answer: `## Script Loading: async vs defer

**Regular \`<script>\`:**
- Blocks HTML parsing
- Downloads and executes immediately
- Page rendering stops

**\`<script async>\`:**
- Downloads in parallel with HTML parsing  
- Executes immediately when downloaded
- Execution order not guaranteed

**\`<script defer>\`:**
- Downloads in parallel with HTML parsing
- Executes after HTML is fully parsed
- Maintains script order

\`\`\`html
<!-- Blocks parsing -->
<script src="app.js"></script>

<!-- Async - for independent scripts -->
<script async src="analytics.js"></script>

<!-- Defer - for DOM-dependent scripts -->
<script defer src="main.js"></script>
\`\`\`

**When to Use:**
| Use Case | Attribute |
|----------|-----------|
| Analytics, ads | async |
| App bundle, modules | defer |
| Inline critical JS | none |

**Best Practice:** Place scripts at end of \`<body>\` or use \`defer\`.`
        }
    ],
    medium: [
        {
            id: 11,
            question: "Explain the HTML5 Canvas element and its uses.",
            answer: `## HTML5 Canvas

Canvas provides a drawing surface for graphics, animations, and games.

\`\`\`html
<canvas id="myCanvas" width="400" height="300"></canvas>
\`\`\`

**Basic Drawing:**
\`\`\`javascript
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Rectangle
ctx.fillStyle = 'blue';
ctx.fillRect(10, 10, 100, 50);

// Path
ctx.beginPath();
ctx.moveTo(50, 50);
ctx.lineTo(150, 100);
ctx.stroke();

// Circle
ctx.beginPath();
ctx.arc(200, 100, 50, 0, Math.PI * 2);
ctx.fill();

// Text
ctx.font = '24px Arial';
ctx.fillText('Hello', 50, 150);

// Image
const img = new Image();
img.onload = () => ctx.drawImage(img, 0, 0);
img.src = 'image.png';
\`\`\`

**Use Cases:**
- Data visualizations (charts)
- Games
- Image manipulation
- Animations
- Drawing applications`
        },
        {
            id: 12,
            question: "What is Web Storage (localStorage and sessionStorage)?",
            answer: `## Web Storage API

**localStorage vs sessionStorage:**

| Feature | localStorage | sessionStorage |
|---------|-------------|----------------|
| Persistence | Until cleared | Until tab closes |
| Scope | All tabs | Single tab |
| Size | ~5-10MB | ~5-10MB |
| Use Case | User preferences | Form drafts |

**API:**
\`\`\`javascript
// Store data
localStorage.setItem('user', JSON.stringify({name: 'John'}));
sessionStorage.setItem('token', 'abc123');

// Retrieve data
const user = JSON.parse(localStorage.getItem('user'));
const token = sessionStorage.getItem('token');

// Remove data
localStorage.removeItem('user');

// Clear all
localStorage.clear();

// Get length
localStorage.length;

// Get key by index
localStorage.key(0);
\`\`\`

**Events:**
\`\`\`javascript
window.addEventListener('storage', (e) => {
    console.log(e.key, e.oldValue, e.newValue);
});
\`\`\`

**Limitations:**
- Synchronous (blocks main thread)
- Strings only (JSON.stringify for objects)
- No expiration mechanism`
        },
        {
            id: 13,
            question: "How do you implement responsive images in HTML?",
            answer: `## Responsive Images

**srcset - Multiple resolutions:**
\`\`\`html
<img 
    src="image-small.jpg"
    srcset="image-small.jpg 400w,
            image-medium.jpg 800w,
            image-large.jpg 1200w"
    sizes="(max-width: 600px) 100vw,
           (max-width: 1200px) 50vw,
           400px"
    alt="Description"
>
\`\`\`

**picture - Art direction:**
\`\`\`html
<picture>
    <source 
        media="(min-width: 1200px)" 
        srcset="hero-desktop.jpg"
    >
    <source 
        media="(min-width: 768px)" 
        srcset="hero-tablet.jpg"
    >
    <img src="hero-mobile.jpg" alt="Hero image">
</picture>
\`\`\`

**picture - Format fallbacks:**
\`\`\`html
<picture>
    <source type="image/avif" srcset="image.avif">
    <source type="image/webp" srcset="image.webp">
    <img src="image.jpg" alt="Fallback">
</picture>
\`\`\`

**Lazy Loading:**
\`\`\`html
<img src="image.jpg" loading="lazy" alt="...">
\`\`\``
        },
        {
            id: 14,
            question: "What are Web Components?",
            answer: `## Web Components

Native browser APIs for creating reusable custom elements.

**Custom Element:**
\`\`\`javascript
class MyButton extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }
    
    connectedCallback() {
        this.shadowRoot.innerHTML = \`
            <style>
                button { background: blue; color: white; }
            </style>
            <button><slot></slot></button>
        \`;
    }
    
    static get observedAttributes() {
        return ['disabled'];
    }
    
    attributeChangedCallback(name, oldVal, newVal) {
        // Handle attribute changes
    }
}

customElements.define('my-button', MyButton);
\`\`\`

**Usage:**
\`\`\`html
<my-button>Click Me</my-button>
\`\`\`

**Key APIs:**
- **Custom Elements** - Define new HTML elements
- **Shadow DOM** - Encapsulated DOM and styles
- **HTML Templates** - Reusable markup fragments
- **Slots** - Content projection`
        },
        {
            id: 15,
            question: "How do you handle form validation in HTML5?",
            answer: `## HTML5 Form Validation

**Built-in Attributes:**
\`\`\`html
<form novalidate>  <!-- Disable browser validation -->
    <input type="email" required>
    <input type="text" minlength="3" maxlength="50">
    <input type="number" min="0" max="100">
    <input type="text" pattern="[A-Za-z]{3,}">
</form>
\`\`\`

**Validation Attributes:**
| Attribute | Description |
|-----------|-------------|
| required | Field must be filled |
| pattern | Regex pattern to match |
| min/max | Number/date range |
| minlength/maxlength | Text length limits |
| type | Built-in validation (email, url) |

**Constraint Validation API:**
\`\`\`javascript
const input = document.querySelector('input');

input.validity.valid;       // Overall validity
input.validity.valueMissing // required but empty
input.validity.patternMismatch // pattern doesn't match
input.validity.tooShort;    // below minlength

// Custom validation
input.setCustomValidity('Custom error message');

// Check form validity
form.checkValidity();
form.reportValidity();
\`\`\`

**Styling Invalid Fields:**
\`\`\`css
input:invalid { border-color: red; }
input:valid { border-color: green; }
\`\`\``
        },
        {
            id: 16,
            question: "What is the Shadow DOM?",
            answer: `## Shadow DOM

Shadow DOM provides encapsulation for DOM and CSS.

**Creating Shadow DOM:**
\`\`\`javascript
class MyComponent extends HTMLElement {
    constructor() {
        super();
        // Create shadow root
        const shadow = this.attachShadow({ mode: 'open' });
        
        shadow.innerHTML = \`
            <style>
                /* Styles scoped to shadow DOM */
                p { color: blue; }
            </style>
            <p>Shadow DOM content</p>
            <slot></slot>
        \`;
    }
}
\`\`\`

**Mode:**
- \`open\`: Accessible via element.shadowRoot
- \`closed\`: Not accessible from outside

**Styling:**
\`\`\`css
/* From inside shadow DOM */
:host { display: block; }
:host(.active) { background: yellow; }
:host-context(.dark-theme) { color: white; }

/* From outside - CSS custom properties */
my-component {
    --primary-color: blue;
}
/* Inside shadow DOM */
p { color: var(--primary-color); }

/* ::part for external styling */
/* Shadow: <p part="title">...</p> */
my-component::part(title) { font-size: 2em; }
\`\`\``
        },
        {
            id: 17,
            question: "Explain the details and summary elements.",
            answer: `## Details & Summary Elements

Native HTML disclosure widget—no JavaScript needed.

\`\`\`html
<details>
    <summary>Click to expand</summary>
    <p>Hidden content revealed when expanded.</p>
</details>

<!-- Open by default -->
<details open>
    <summary>FAQ Question</summary>
    <p>Answer content...</p>
</details>
\`\`\`

**Styling:**
\`\`\`css
details {
    border: 1px solid #ccc;
    padding: 10px;
}

summary {
    cursor: pointer;
    font-weight: bold;
}

/* Custom marker */
summary::marker {
    content: '▶ ';
}

details[open] summary::marker {
    content: '▼ ';
}

/* Or hide default marker */
summary { list-style: none; }
summary::-webkit-details-marker { display: none; }
\`\`\`

**JavaScript Events:**
\`\`\`javascript
details.addEventListener('toggle', () => {
    console.log(details.open ? 'Opened' : 'Closed');
});
\`\`\`

**Use Cases:** FAQs, accordions, collapsible sections, settings panels.`
        },
        {
            id: 18,
            question: "What is the difference between SVG and Canvas?",
            answer: `## SVG vs Canvas

| Feature | SVG | Canvas |
|---------|-----|--------|
| Type | Vector (XML) | Raster (pixels) |
| Scaling | Infinite, no blur | Pixelates |
| DOM | Yes | No |
| Events | Per element | Manual hit detection |
| Animation | CSS/SMIL | JavaScript loop |
| Performance | Better for few objects | Better for many objects |
| File Size | Larger for complex | Compact |

**SVG:**
\`\`\`html
<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="40" fill="blue" />
    <rect x="20" y="20" width="60" height="60" fill="red" />
</svg>
\`\`\`

**Canvas:**
\`\`\`javascript
const ctx = canvas.getContext('2d');
ctx.beginPath();
ctx.arc(50, 50, 40, 0, Math.PI * 2);
ctx.fill();
\`\`\`

**When to Use:**
- **SVG:** Icons, logos, charts, interactive graphics, maps
- **Canvas:** Games, image processing, particles, complex animations`
        },
        {
            id: 19,
            question: "How do you implement drag and drop in HTML5?",
            answer: `## HTML5 Drag and Drop

**Make Element Draggable:**
\`\`\`html
<div draggable="true" id="dragItem">Drag me</div>
<div id="dropZone">Drop here</div>
\`\`\`

**JavaScript Events:**
\`\`\`javascript
const dragItem = document.getElementById('dragItem');
const dropZone = document.getElementById('dropZone');

// Drag events
dragItem.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', e.target.id);
    e.dataTransfer.effectAllowed = 'move';
});

dragItem.addEventListener('dragend', (e) => {
    // Cleanup
});

// Drop zone events
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault(); // Required to allow drop
    e.dataTransfer.dropEffect = 'move';
});

dropZone.addEventListener('dragenter', (e) => {
    dropZone.classList.add('highlight');
});

dropZone.addEventListener('dragleave', (e) => {
    dropZone.classList.remove('highlight');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    const element = document.getElementById(id);
    dropZone.appendChild(element);
});
\`\`\`

**File Drop:**
\`\`\`javascript
dropZone.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    // Handle files
});
\`\`\``
        },
        {
            id: 20,
            question: "What is the Content Security Policy (CSP)?",
            answer: `## Content Security Policy

CSP is a security layer that helps prevent XSS and injection attacks.

**Setting CSP:**
\`\`\`html
<!-- Meta tag -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' https://cdn.example.com">

<!-- HTTP Header (preferred) -->
Content-Security-Policy: default-src 'self'
\`\`\`

**Common Directives:**
| Directive | Controls |
|-----------|----------|
| default-src | Fallback for all |
| script-src | JavaScript sources |
| style-src | CSS sources |
| img-src | Images |
| connect-src | XHR, fetch, WebSocket |
| font-src | Web fonts |
| frame-src | iframes |
| form-action | Form submissions |

**Example Policy:**
\`\`\`
Content-Security-Policy: 
    default-src 'self';
    script-src 'self' https://cdn.example.com 'nonce-abc123';
    style-src 'self' 'unsafe-inline';
    img-src 'self' data: https:;
    connect-src 'self' https://api.example.com;
    frame-ancestors 'none';
    base-uri 'self';
\`\`\`

**Keywords:** 'self', 'none', 'unsafe-inline', 'unsafe-eval', 'nonce-xyz'`
        }
    ],
    hard: [
        {
            id: 21,
            question: "Explain the HTML parsing algorithm and render tree construction.",
            answer: `## HTML Parsing & Render Tree

**HTML Parsing Steps:**

1. **Bytes → Characters** (encoding)
2. **Characters → Tokens** (tokenization)
3. **Tokens → Nodes** (tree construction)
4. **Nodes → DOM Tree**

**Tokenization States:**
\`\`\`
Data state → Tag open state → Tag name state → ...
< p > Hello </ p >
  ↓ ↓ ↓     ↓↓ ↓ ↓
  Tag Name  Tag Name
\`\`\`

**DOM + CSSOM → Render Tree:**
\`\`\`
DOM Tree:
html
├── head
│   └── style
└── body
    └── p.visible
        └── "Hello"

CSSOM:
p.visible { color: blue; }

Render Tree (only visible nodes):
root
└── p (color: blue)
    └── "Hello"
\`\`\`

**Critical Rendering Path:**
1. Parse HTML → DOM
2. Parse CSS → CSSOM
3. Combine → Render Tree
4. Layout (reflow)
5. Paint
6. Composite

**Optimization:**
- Minimize critical resources
- Defer non-critical CSS/JS
- Inline critical CSS`
        },
        {
            id: 22,
            question: "How do Service Workers work?",
            answer: `## Service Workers

Service Workers are scripts that run in the background, separate from web pages.

**Registration:**
\`\`\`javascript
// main.js
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('SW registered'))
        .catch(err => console.log('SW failed', err));
}
\`\`\`

**Service Worker Lifecycle:**
\`\`\`javascript
// sw.js
const CACHE_NAME = 'v1';
const ASSETS = ['/', '/styles.css', '/app.js'];

// Install - cache assets
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// Activate - cleanup old caches
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then(keys => 
            Promise.all(keys
                .filter(key => key !== CACHE_NAME)
                .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// Fetch - intercept requests
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request)
            .then(cached => cached || fetch(e.request))
    );
});
\`\`\`

**Capabilities:**
- Offline support
- Background sync
- Push notifications
- Request interception`
        },
        {
            id: 23,
            question: "Explain IndexedDB and when to use it.",
            answer: `## IndexedDB

IndexedDB is a low-level API for client-side storage of large amounts of structured data.

**Basic Operations:**
\`\`\`javascript
// Open database
const request = indexedDB.open('MyDB', 1);

request.onupgradeneeded = (e) => {
    const db = e.target.result;
    
    // Create object store
    const store = db.createObjectStore('users', { keyPath: 'id' });
    store.createIndex('email', 'email', { unique: true });
};

request.onsuccess = (e) => {
    const db = e.target.result;
    
    // Add data
    const tx = db.transaction('users', 'readwrite');
    const store = tx.objectStore('users');
    store.add({ id: 1, name: 'John', email: 'john@example.com' });
    
    // Read data
    const getTx = db.transaction('users', 'readonly');
    const getStore = getTx.objectStore('users');
    const getRequest = getStore.get(1);
    getRequest.onsuccess = () => console.log(getRequest.result);
    
    // Query by index
    const index = getStore.index('email');
    index.get('john@example.com');
    
    // Cursor iteration
    store.openCursor().onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
            console.log(cursor.value);
            cursor.continue();
        }
    };
};
\`\`\`

**Use Cases:**
- Offline apps
- Large datasets (>5MB)
- Complex queries
- Better than localStorage for structured data`
        },
        {
            id: 24,
            question: "What is the Web Workers API and how do you use it?",
            answer: `## Web Workers

Web Workers run JavaScript in background threads, avoiding UI blocking.

**Creating a Worker:**
\`\`\`javascript
// main.js
const worker = new Worker('worker.js');

worker.postMessage({ data: [1, 2, 3, 4, 5] });

worker.onmessage = (e) => {
    console.log('Result:', e.data);
};

worker.onerror = (e) => {
    console.error('Error:', e.message);
};

// Terminate when done
worker.terminate();
\`\`\`

\`\`\`javascript
// worker.js
self.onmessage = (e) => {
    const data = e.data.data;
    const result = data.reduce((a, b) => a + b, 0);
    self.postMessage(result);
};
\`\`\`

**Shared Workers:**
\`\`\`javascript
const shared = new SharedWorker('shared.js');
shared.port.start();
shared.port.postMessage('Hello');
shared.port.onmessage = (e) => console.log(e.data);
\`\`\`

**Limitations:**
- No DOM access
- No window object
- Limited APIs (fetch, IndexedDB, WebSocket available)

**Use Cases:**
- Heavy computations
- Data processing
- Image manipulation
- Encryption`
        },
        {
            id: 25,
            question: "How do you implement a Progressive Web App (PWA)?",
            answer: `## Progressive Web App (PWA)

**Requirements:**

1. **HTTPS** - Secure context

2. **Web App Manifest:**
\`\`\`json
// manifest.json
{
    "name": "My PWA",
    "short_name": "PWA",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#ffffff",
    "theme_color": "#4f46e5",
    "icons": [
        { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
        { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
    ]
}
\`\`\`

\`\`\`html
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#4f46e5">
\`\`\`

3. **Service Worker:**
\`\`\`javascript
// sw.js - Offline support
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request)
            .then(r => r || fetch(e.request))
    );
});
\`\`\`

**Additional Features:**
- Push notifications
- Background sync
- Add to home screen prompt
- Offline capability
- App-like experience

**PWA Checklist:**
- Fast loading
- Responsive
- Works offline
- Installable
- HTTPS
- Lighthouse audit score`
        },
        {
            id: 26,
            question: "Explain the Intersection Observer API.",
            answer: `## Intersection Observer API

Efficiently observe element visibility in viewport.

**Basic Usage:**
\`\`\`javascript
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optionally stop observing
            observer.unobserve(entry.target);
        }
    });
}, {
    root: null,           // viewport
    rootMargin: '0px',    // margin around root
    threshold: 0.5        // 50% visibility trigger
});

document.querySelectorAll('.animate').forEach(el => {
    observer.observe(el);
});
\`\`\`

**Multiple Thresholds:**
\`\`\`javascript
const observer = new IntersectionObserver(callback, {
    threshold: [0, 0.25, 0.5, 0.75, 1]  // Multiple triggers
});
\`\`\`

**Entry Properties:**
\`\`\`javascript
entry.isIntersecting    // Is visible
entry.intersectionRatio // 0-1 visibility
entry.boundingClientRect // Element bounds
entry.target            // Observed element
\`\`\`

**Use Cases:**
- Lazy loading images/videos
- Infinite scroll
- Scroll animations
- Analytics (visibility tracking)
- Sticky nav changes`
        },
        {
            id: 27,
            question: "What are Web Vitals and how do you measure them?",
            answer: `## Web Vitals

Core Web Vitals are Google's metrics for user experience.

**Core Metrics:**

| Metric | Measures | Good | Needs Work |
|--------|----------|------|------------|
| **LCP** | Largest Contentful Paint | < 2.5s | > 4s |
| **INP** | Interaction to Next Paint | < 200ms | > 500ms |
| **CLS** | Cumulative Layout Shift | < 0.1 | > 0.25 |

**Measuring:**
\`\`\`javascript
import { getCLS, getLCP, getINP } from 'web-vitals';

getCLS(console.log);
getLCP(console.log);
getINP(console.log);

// Or using PerformanceObserver
new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        console.log('LCP:', entry.startTime);
    }
}).observe({ type: 'largest-contentful-paint', buffered: true });
\`\`\`

**Optimizing LCP:**
- Optimize images (format, size, lazy load)
- Preload critical resources
- Remove render-blocking CSS/JS

**Optimizing INP:**
- Break up long tasks
- Use web workers
- Optimize event handlers

**Optimizing CLS:**
- Set dimensions on images/videos
- Reserve space for dynamic content
- Avoid inserting content above existing`
        },
        {
            id: 28,
            question: "How do you implement HTML templates and slots?",
            answer: `## HTML Templates & Slots

**Template Element:**
\`\`\`html
<template id="card-template">
    <style>
        .card { border: 1px solid #ccc; padding: 20px; }
    </style>
    <div class="card">
        <slot name="title">Default Title</slot>
        <slot>Default content</slot>
    </div>
</template>

<script>
// Clone and use template
const template = document.getElementById('card-template');
const clone = template.content.cloneNode(true);
document.body.appendChild(clone);
</script>
\`\`\`

**With Web Components:**
\`\`\`javascript
class MyCard extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const template = document.getElementById('card-template');
        shadow.appendChild(template.content.cloneNode(true));
    }
}
customElements.define('my-card', MyCard);
\`\`\`

**Usage with Slots:**
\`\`\`html
<my-card>
    <h2 slot="title">Custom Title</h2>
    <p>This goes to default slot</p>
</my-card>
\`\`\`

**Slot Events:**
\`\`\`javascript
slot.addEventListener('slotchange', (e) => {
    const nodes = slot.assignedNodes();
    console.log('Slotted content:', nodes);
});
\`\`\``
        },
        {
            id: 29,
            question: "Explain the Broadcast Channel API and cross-tab communication.",
            answer: `## Cross-Tab Communication

**Broadcast Channel API:**
\`\`\`javascript
// Tab 1
const channel = new BroadcastChannel('my-channel');
channel.postMessage({ type: 'update', data: 'Hello' });

channel.onmessage = (e) => {
    console.log('Received:', e.data);
};

// Cleanup
channel.close();
\`\`\`

**SharedWorker:**
\`\`\`javascript
// shared-worker.js
const connections = [];
onconnect = (e) => {
    const port = e.ports[0];
    connections.push(port);
    
    port.onmessage = (e) => {
        // Broadcast to all connected tabs
        connections.forEach(p => p.postMessage(e.data));
    };
};
\`\`\`

**localStorage Events:**
\`\`\`javascript
// Tab 1
localStorage.setItem('message', JSON.stringify({ data: 'test' }));

// Tab 2
window.addEventListener('storage', (e) => {
    if (e.key === 'message') {
        console.log(JSON.parse(e.newValue));
    }
});
\`\`\`

**Service Worker:**
\`\`\`javascript
// sw.js
self.clients.matchAll().then(clients => {
    clients.forEach(client => client.postMessage(data));
});
\`\`\`

**Use Cases:**
- Sync state across tabs
- Logout all tabs
- Real-time updates
- Prevent duplicate work`
        },
        {
            id: 30,
            question: "What is the Web Animations API?",
            answer: `## Web Animations API

JavaScript API for performant animations with CSS-level performance.

**Basic Animation:**
\`\`\`javascript
const element = document.querySelector('.box');

const animation = element.animate([
    { transform: 'translateX(0)', opacity: 1 },
    { transform: 'translateX(300px)', opacity: 0.5 }
], {
    duration: 1000,
    easing: 'ease-in-out',
    fill: 'forwards',
    iterations: Infinity,
    direction: 'alternate'
});
\`\`\`

**Animation Controls:**
\`\`\`javascript
animation.play();
animation.pause();
animation.reverse();
animation.cancel();
animation.finish();

// Properties
animation.playbackRate = 2;  // Speed up
animation.currentTime = 500; // Seek

// Events
animation.onfinish = () => console.log('Done');
animation.finished.then(() => console.log('Promise resolved'));
\`\`\`

**Keyframe Syntax:**
\`\`\`javascript
// Array of keyframes
[{ opacity: 0 }, { opacity: 1 }]

// Object with offsets
{
    opacity: [0, 0.5, 1],
    offset: [0, 0.2, 1],  // Custom timing
    easing: ['ease-in', 'ease-out']
}
\`\`\`

**Get Existing Animations:**
\`\`\`javascript
const animations = element.getAnimations();
document.getAnimations(); // All animations
\`\`\`

**Benefits over CSS animations:** Precise control, dynamic values, promises, better sequencing.`
        }
    ]
};

module.exports = htmlQuestions;
