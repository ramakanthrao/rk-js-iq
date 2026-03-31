const accessibilityQuestions = {
    easy: [
        {
            id: 1,
            question: "What is web accessibility (a11y)?",
            answer: `## Web Accessibility

Making websites usable by everyone, including people with disabilities.

**Disabilities Addressed:**
- **Visual**: Blindness, low vision, color blindness
- **Auditory**: Deafness, hearing impairment
- **Motor**: Limited mobility, tremors
- **Cognitive**: Learning disabilities, attention disorders

**POUR Principles (WCAG):**
1. **Perceivable**: Information presentable to all senses
2. **Operable**: Interface navigable by all users
3. **Understandable**: Content and interface comprehensible
4. **Robust**: Works with assistive technologies

**Why Accessibility Matters:**
- Legal compliance (ADA, Section 508)
- Expanded audience (15% have disabilities)
- Better SEO
- Improved usability for all
- Corporate responsibility

**Basic Example:**
\`\`\`html
<!-- Bad -->
<img src="logo.png">
<div onclick="submit()">Submit</div>

<!-- Good -->
<img src="logo.png" alt="Company Logo">
<button onclick="submit()">Submit Form</button>
\`\`\`

**WCAG Levels:**
| Level | Description |
|-------|-------------|
| A | Minimum (must have) |
| AA | Standard (should have) |
| AAA | Enhanced (nice to have) |

**Target**: Most aim for WCAG 2.1 AA compliance`
        },
        {
            id: 2,
            question: "What is the purpose of alt text for images?",
            answer: `## Alt Text (Alternative Text)

Text description for images read by screen readers.

**Basic Usage:**
\`\`\`html
<!-- Informative image -->
<img src="graph.png" alt="Sales increased 25% in Q4 2023">

<!-- Decorative image -->
<img src="divider.png" alt="" role="presentation">

<!-- Complex image -->
<img src="chart.png" alt="Revenue chart" aria-describedby="chart-desc">
<p id="chart-desc">Detailed description of the chart...</p>
\`\`\`

**Alt Text Guidelines:**

**Do:**
\`\`\`
✅ Be descriptive but concise
✅ Convey the purpose/function
✅ Include relevant text in images
✅ Use empty alt="" for decorative images
✅ Describe action for functional images
\`\`\`

**Don't:**
\`\`\`
❌ Start with "Image of" or "Picture of"
❌ Include file names
❌ Be overly verbose
❌ Duplicate nearby text
❌ Leave alt attribute empty when meaningful
\`\`\`

**Examples by Context:**

\`\`\`html
<!-- Logo -->
<img src="logo.png" alt="ACME Company">

<!-- Button with icon -->
<button>
    <img src="search.svg" alt="">
    Search
</button>

<!-- Linked image -->
<a href="/products">
    <img src="product.jpg" alt="View all products">
</a>

<!-- Photo -->
<img src="team.jpg" alt="Our team celebrating the product launch">
\`\`\``
        },
        {
            id: 3,
            question: "What are ARIA attributes?",
            answer: `## ARIA (Accessible Rich Internet Applications)

HTML attributes that enhance accessibility for dynamic content.

**Common ARIA Attributes:**

**1. Roles:**
\`\`\`html
<!-- Define element's purpose -->
<div role="button">Click me</div>
<nav role="navigation">...</nav>
<div role="alert">Error message</div>
<div role="dialog">Modal content</div>
\`\`\`

**2. States:**
\`\`\`html
<!-- Current state of element -->
<button aria-expanded="false">Menu</button>
<input aria-invalid="true">
<div aria-hidden="true">Hidden from AT</div>
<button aria-pressed="true">Toggle</button>
\`\`\`

**3. Properties:**
\`\`\`html
<!-- Describe relationships -->
<input aria-label="Search">
<input aria-labelledby="label1">
<div aria-describedby="help-text">
<section aria-live="polite">Updates here</section>
\`\`\`

**ARIA Rules:**

**First Rule:** Don't use ARIA if native HTML works
\`\`\`html
<!-- Bad: Using ARIA when HTML works -->
<div role="button" tabindex="0">Submit</div>

<!-- Good: Use native HTML -->
<button>Submit</button>
\`\`\`

**Common Patterns:**
\`\`\`html
<!-- Accessible dropdown -->
<button aria-haspopup="true" aria-expanded="false">
    Menu
</button>

<!-- Form error -->
<input aria-invalid="true" aria-describedby="error">
<span id="error" role="alert">Required field</span>

<!-- Tab panel -->
<div role="tablist">
    <button role="tab" aria-selected="true">Tab 1</button>
    <button role="tab" aria-selected="false">Tab 2</button>
</div>
\`\`\``
        },
        {
            id: 4,
            question: "How do you make forms accessible?",
            answer: `## Accessible Forms

**Label Association:**
\`\`\`html
<!-- Explicit labeling (preferred) -->
<label for="email">Email Address</label>
<input type="email" id="email" name="email">

<!-- Implicit labeling -->
<label>
    Email Address
    <input type="email" name="email">
</label>

<!-- aria-label when no visible label -->
<input type="search" aria-label="Search products">
\`\`\`

**Required Fields:**
\`\`\`html
<label for="name">
    Name <span aria-hidden="true">*</span>
    <span class="sr-only">required</span>
</label>
<input id="name" required aria-required="true">
\`\`\`

**Error Handling:**
\`\`\`html
<div>
    <label for="email">Email</label>
    <input 
        id="email" 
        type="email"
        aria-invalid="true"
        aria-describedby="email-error"
    >
    <span id="email-error" role="alert">
        Please enter a valid email address
    </span>
</div>
\`\`\`

**Fieldsets and Legends:**
\`\`\`html
<fieldset>
    <legend>Shipping Address</legend>
    <label for="street">Street</label>
    <input id="street" type="text">
    <!-- more fields -->
</fieldset>
\`\`\`

**Form Instructions:**
\`\`\`html
<form aria-describedby="form-instructions">
    <p id="form-instructions">
        All fields marked with * are required
    </p>
    <!-- form fields -->
</form>
\`\`\`

**Autocomplete:**
\`\`\`html
<input type="text" autocomplete="name">
<input type="email" autocomplete="email">
<input type="tel" autocomplete="tel">
\`\`\``
        },
        {
            id: 5,
            question: "What is keyboard accessibility?",
            answer: `## Keyboard Accessibility

Ensuring all functionality works with keyboard alone.

**Essential Keys:**
| Key | Function |
|-----|----------|
| Tab | Navigate forward |
| Shift+Tab | Navigate backward |
| Enter/Space | Activate element |
| Arrow keys | Navigate within widgets |
| Escape | Close/cancel |

**Focus Management:**
\`\`\`html
<!-- Focusable by default -->
<a href="/link">Link</a>
<button>Button</button>
<input type="text">
<select><option>Option</option></select>
<textarea></textarea>

<!-- Make focusable -->
<div tabindex="0">Focusable div</div>

<!-- Programmatically focusable only -->
<div tabindex="-1">Focus via JS only</div>
\`\`\`

**Focus Indicator:**
\`\`\`css
/* Never remove outlines without replacement */
/* Bad */
*:focus { outline: none; }

/* Good */
:focus {
    outline: 2px solid #007bff;
    outline-offset: 2px;
}

:focus-visible {
    outline: 2px solid #007bff;
}
\`\`\`

**Skip Links:**
\`\`\`html
<body>
    <a href="#main" class="skip-link">Skip to main content</a>
    <nav>...</nav>
    <main id="main">...</main>
</body>
\`\`\`

\`\`\`css
.skip-link {
    position: absolute;
    top: -40px;
}
.skip-link:focus {
    top: 0;
}
\`\`\`

**Focus Trapping (Modals):**
\`\`\`javascript
// Trap focus within modal
modal.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        // Keep focus within modal
    }
});
\`\`\``
        },
        {
            id: 6,
            question: "What is color contrast and why does it matter?",
            answer: `## Color Contrast

The difference in luminance between foreground and background.

**WCAG Requirements:**

| Level | Normal Text | Large Text |
|-------|-------------|------------|
| AA | 4.5:1 | 3:1 |
| AAA | 7:1 | 4.5:1 |

**Large Text:** 18pt+ or 14pt+ bold

**Examples:**
\`\`\`css
/* Good contrast */
.good {
    color: #000000;        /* Black text */
    background: #ffffff;    /* White background */
    /* Ratio: 21:1 ✅ */
}

/* Acceptable for AA */
.acceptable {
    color: #757575;        /* Gray text */
    background: #ffffff;
    /* Ratio: 4.6:1 ✅ */
}

/* Fails AA */
.fails {
    color: #999999;        /* Light gray */
    background: #ffffff;
    /* Ratio: 2.85:1 ❌ */
}
\`\`\`

**Don't Rely on Color Alone:**
\`\`\`html
<!-- Bad: Color only indication -->
<span class="error" style="color: red">Error</span>

<!-- Good: Color plus icon/text -->
<span class="error" style="color: red">
    ⚠️ Error: Field is required
</span>
\`\`\`

**Testing Tools:**
- WebAIM Contrast Checker
- Chrome DevTools (Accessibility panel)
- Stark (Figma plugin)
- axe DevTools

**Link Contrast:**
\`\`\`css
/* Links need 3:1 contrast with surrounding text */
p { color: #333333; }
a { 
    color: #0066cc;  /* Different enough from #333 */
    text-decoration: underline;  /* Visual distinction */
}
\`\`\``
        },
        {
            id: 7,
            question: "What is semantic HTML and why is it important for accessibility?",
            answer: `## Semantic HTML

Using HTML elements according to their meaning.

**Semantic vs Non-semantic:**
\`\`\`html
<!-- Non-semantic (bad) -->
<div class="header">
    <div class="nav">
        <div class="link" onclick="go()">Home</div>
    </div>
</div>

<!-- Semantic (good) -->
<header>
    <nav>
        <a href="/">Home</a>
    </nav>
</header>
\`\`\`

**Document Structure:**
\`\`\`html
<header>
    <nav role="navigation">...</nav>
</header>

<main>
    <article>
        <h1>Article Title</h1>
        <section>
            <h2>Section Heading</h2>
            <p>Content...</p>
        </section>
    </article>
    <aside>Sidebar content</aside>
</main>

<footer>...</footer>
\`\`\`

**Heading Hierarchy:**
\`\`\`html
<!-- Correct: Logical hierarchy -->
<h1>Main Title</h1>
    <h2>Section</h2>
        <h3>Subsection</h3>
    <h2>Another Section</h2>

<!-- Wrong: Skipping levels -->
<h1>Title</h1>
<h4>Subsection</h4>  <!-- Skipped h2, h3 -->
\`\`\`

**Interactive Elements:**
\`\`\`html
<!-- Use correct elements -->
<button>Click me</button>              <!-- Actions -->
<a href="/page">Go to page</a>         <!-- Navigation -->
<input type="text">                     <!-- Input -->

<!-- Not divs with onclick -->
<div onclick="click()">Don't do this</div>
\`\`\`

**Lists:**
\`\`\`html
<ul>  <!-- Unordered list -->
<ol>  <!-- Ordered list -->
<dl>  <!-- Definition list -->
    <dt>Term</dt>
    <dd>Definition</dd>
</dl>
\`\`\`

**Benefits:**
- Screen readers announce correctly
- Keyboard navigation works
- Better SEO
- Maintainable code`
        },
        {
            id: 8,
            question: "How do you test for accessibility?",
            answer: `## Accessibility Testing

**Automated Testing:**

**1. Browser DevTools:**
\`\`\`javascript
// Chrome DevTools Accessibility Tree
// Elements > Accessibility panel
// Lighthouse audit
\`\`\`

**2. axe-core:**
\`\`\`javascript
// Jest integration
import { axe, toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);

test('page has no a11y violations', async () => {
    const { container } = render(<App />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
});
\`\`\`

**3. eslint-plugin-jsx-a11y:**
\`\`\`javascript
// .eslintrc.js
module.exports = {
    plugins: ['jsx-a11y'],
    extends: ['plugin:jsx-a11y/recommended']
};
\`\`\`

**Manual Testing:**

**1. Keyboard Testing:**
\`\`\`
Checklist:
☐ Tab through entire page
☐ Activate all interactive elements
☐ Focus indicator visible
☐ Logical focus order
☐ No keyboard traps
\`\`\`

**2. Screen Reader Testing:**
\`\`\`
Tools:
- NVDA (Windows, free)
- JAWS (Windows, paid)
- VoiceOver (Mac, built-in)
- TalkBack (Android)

Test:
☐ All content announced
☐ Images described
☐ Forms labeled
☐ Errors announced
\`\`\`

**3. Visual Testing:**
\`\`\`
☐ Zoom to 200%
☐ Color contrast
☐ No color-only info
☐ Respects reduced motion
\`\`\`

**Testing Tools:**
- WAVE (web)
- Accessibility Insights (Microsoft)
- Pa11y (CLI)
- Storybook a11y addon`
        },
        {
            id: 9,
            question: "What is a screen reader and how does it work?",
            answer: `## Screen Readers

Software that reads screen content aloud for blind/low-vision users.

**How It Works:**
\`\`\`
DOM → Accessibility Tree → Screen Reader → Speech/Braille
\`\`\`

**Popular Screen Readers:**
| Name | OS | Cost |
|------|------|------|
| NVDA | Windows | Free |
| JAWS | Windows | Paid |
| VoiceOver | Mac/iOS | Built-in |
| TalkBack | Android | Built-in |
| Narrator | Windows | Built-in |

**What Screen Readers Announce:**
\`\`\`html
<button>Submit</button>
<!-- "Submit, button" -->

<a href="/home">Go Home</a>
<!-- "Go Home, link" -->

<input type="text" aria-label="Search">
<!-- "Search, edit text" -->

<h2>Section Title</h2>
<!-- "Section Title, heading level 2" -->
\`\`\`

**Navigation Modes:**

**Browse/Reading Mode:**
\`\`\`
Arrow keys: Read line by line
H: Jump to next heading
L: Jump to next list
T: Jump to next table
F: Jump to next form field
\`\`\`

**Forms Mode:**
\`\`\`
Tab: Move between fields
Enter/Space: Activate
Type: Enter text
\`\`\`

**Common Issues:**
\`\`\`html
<!-- Bad: No accessible name -->
<button><img src="x.svg"></button>
<!-- Announces: "button" (no context) -->

<!-- Good: Accessible name provided -->
<button aria-label="Close dialog">
    <img src="x.svg" alt="">
</button>
<!-- Announces: "Close dialog, button" -->
\`\`\``
        },
        {
            id: 10,
            question: "What are skip links?",
            answer: `## Skip Links

Links that allow keyboard users to bypass repetitive content.

**Basic Implementation:**
\`\`\`html
<body>
    <!-- Skip link - first focusable element -->
    <a href="#main-content" class="skip-link">
        Skip to main content
    </a>
    
    <header>
        <nav>
            <!-- Long navigation menu -->
        </nav>
    </header>
    
    <main id="main-content">
        <!-- Main content here -->
    </main>
</body>
\`\`\`

**CSS Styling:**
\`\`\`css
.skip-link {
    position: absolute;
    top: -40px;
    left: 0;
    background: #000;
    color: #fff;
    padding: 8px 16px;
    z-index: 100;
    text-decoration: none;
}

/* Show on focus */
.skip-link:focus {
    top: 0;
}
\`\`\`

**Multiple Skip Links:**
\`\`\`html
<div class="skip-links">
    <a href="#main">Skip to main content</a>
    <a href="#nav">Skip to navigation</a>
    <a href="#footer">Skip to footer</a>
</div>
\`\`\`

**Why Skip Links Matter:**
- Keyboard users avoid tabbing through navigation
- Screen reader users bypass repetitive content
- Required for WCAG 2.4.1 (Level A)

**Testing:**
\`\`\`
1. Tab to first element
2. Skip link should appear
3. Press Enter
4. Focus moves to target
5. Continue tabbing from there
\`\`\``
        }
    ],
    medium: [
        {
            id: 11,
            question: "How do you make modals/dialogs accessible?",
            answer: `## Accessible Modals

**HTML Structure:**
\`\`\`html
<button id="open-modal">Open Modal</button>

<div 
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    aria-describedby="modal-desc"
    id="modal"
    hidden
>
    <h2 id="modal-title">Modal Title</h2>
    <p id="modal-desc">Modal description text.</p>
    
    <form>
        <label for="name">Name</label>
        <input type="text" id="name">
    </form>
    
    <button id="close-modal">Close</button>
</div>
\`\`\`

**Focus Management:**
\`\`\`javascript
const modal = document.getElementById('modal');
const openBtn = document.getElementById('open-modal');
const closeBtn = document.getElementById('close-modal');

function openModal() {
    modal.hidden = false;
    modal.querySelector('h2').focus(); // or first interactive
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.hidden = true;
    openBtn.focus(); // Return focus to trigger
    document.body.style.overflow = '';
}
\`\`\`

**Focus Trapping:**
\`\`\`javascript
function trapFocus(element) {
    const focusable = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}
\`\`\`

**Background Inert:**
\`\`\`html
<main inert>
    <!-- Main content hidden from AT when modal open -->
</main>
<div role="dialog">...</div>
\`\`\``
        },
        {
            id: 12,
            question: "How do you make data tables accessible?",
            answer: `## Accessible Data Tables

**Basic Structure:**
\`\`\`html
<table>
    <caption>Quarterly Sales Report 2024</caption>
    <thead>
        <tr>
            <th scope="col">Region</th>
            <th scope="col">Q1</th>
            <th scope="col">Q2</th>
            <th scope="col">Total</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">North</th>
            <td>$100k</td>
            <td>$120k</td>
            <td>$220k</td>
        </tr>
        <tr>
            <th scope="row">South</th>
            <td>$80k</td>
            <td>$90k</td>
            <td>$170k</td>
        </tr>
    </tbody>
</table>
\`\`\`

**Complex Headers:**
\`\`\`html
<table>
    <caption>Staff Availability</caption>
    <thead>
        <tr>
            <td></td>
            <th scope="col" id="mon">Monday</th>
            <th scope="col" id="tue">Tuesday</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row" id="john">John</th>
            <td headers="mon john">9am-5pm</td>
            <td headers="tue john">10am-6pm</td>
        </tr>
    </tbody>
</table>
\`\`\`

**Sortable Tables:**
\`\`\`html
<th scope="col">
    <button aria-sort="ascending">
        Name
        <span aria-hidden="true">↑</span>
    </button>
</th>
\`\`\`

**Scrollable Tables:**
\`\`\`html
<div role="region" aria-labelledby="table-caption" tabindex="0">
    <table>
        <caption id="table-caption">Data Table</caption>
        <!-- Table content -->
    </table>
</div>
\`\`\`

**Don't Use Tables For:**
- Layout
- Navigation
- Non-tabular data

**Always Include:**
- \`<caption>\` or \`aria-label\`
- \`scope\` attributes on headers
- \`<th>\` for headers, \`<td>\` for data`
        },
        {
            id: 13,
            question: "How do you handle live regions and dynamic content?",
            answer: `## ARIA Live Regions

Announce dynamic content changes to screen readers.

**aria-live Values:**
\`\`\`html
<!-- Polite: Waits for user pause -->
<div aria-live="polite">
    Your search returned 15 results
</div>

<!-- Assertive: Interrupts immediately -->
<div aria-live="assertive">
    Error: Session expired
</div>

<!-- Off: No announcements (default) -->
<div aria-live="off">...</div>
\`\`\`

**Common Live Region Roles:**
\`\`\`html
<!-- Status messages -->
<div role="status">
    File uploaded successfully
</div>

<!-- Alerts (automatically assertive) -->
<div role="alert">
    Error: Invalid email address
</div>

<!-- Log (chat messages, activity feed) -->
<div role="log" aria-live="polite">
    <p>User1: Hello</p>
    <p>User2: Hi there</p>
</div>

<!-- Timer/countdown -->
<div role="timer" aria-live="off">
    5:00 remaining
</div>
\`\`\`

**Fine-tuning:**
\`\`\`html
<!-- aria-atomic: Announce entire region or just changes -->
<div aria-live="polite" aria-atomic="true">
    Cart: 3 items ($50.00)  <!-- Entire region announced -->
</div>

<!-- aria-relevant: What changes to announce -->
<div 
    aria-live="polite" 
    aria-relevant="additions removals"
>
    <!-- Announces additions and removals -->
</div>
\`\`\`

**Implementation Pattern:**
\`\`\`javascript
// Create empty live region first
<div id="status" aria-live="polite"></div>

// Then update content
function showStatus(message) {
    const status = document.getElementById('status');
    status.textContent = message;
    
    // Clear after delay
    setTimeout(() => {
        status.textContent = '';
    }, 5000);
}
\`\`\``
        },
        {
            id: 14,
            question: "How do you make custom components accessible?",
            answer: `## Accessible Custom Components

**Custom Dropdown:**
\`\`\`html
<div class="dropdown">
    <button 
        aria-haspopup="listbox"
        aria-expanded="false"
        aria-labelledby="dropdown-label"
        id="dropdown-btn"
    >
        <span id="dropdown-label">Select option</span>
    </button>
    
    <ul 
        role="listbox" 
        aria-labelledby="dropdown-label"
        hidden
    >
        <li role="option" aria-selected="true" id="opt1">Option 1</li>
        <li role="option" aria-selected="false" id="opt2">Option 2</li>
        <li role="option" aria-selected="false" id="opt3">Option 3</li>
    </ul>
</div>
\`\`\`

**Custom Tabs:**
\`\`\`html
<div class="tabs">
    <div role="tablist" aria-label="Settings">
        <button 
            role="tab" 
            aria-selected="true"
            aria-controls="panel1"
            id="tab1"
        >General</button>
        <button 
            role="tab" 
            aria-selected="false"
            aria-controls="panel2"
            id="tab2"
            tabindex="-1"
        >Privacy</button>
    </div>
    
    <div 
        role="tabpanel" 
        id="panel1"
        aria-labelledby="tab1"
    >
        General content
    </div>
    <div 
        role="tabpanel" 
        id="panel2"
        aria-labelledby="tab2"
        hidden
    >
        Privacy content
    </div>
</div>
\`\`\`

**Keyboard Interaction:**
\`\`\`javascript
tablist.addEventListener('keydown', (e) => {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const currentIndex = tabs.indexOf(document.activeElement);
    
    switch(e.key) {
        case 'ArrowRight':
            tabs[(currentIndex + 1) % tabs.length].focus();
            break;
        case 'ArrowLeft':
            tabs[(currentIndex - 1 + tabs.length) % tabs.length].focus();
            break;
        case 'Home':
            tabs[0].focus();
            break;
        case 'End':
            tabs[tabs.length - 1].focus();
            break;
    }
});
\`\`\``
        },
        {
            id: 15,
            question: "How do you handle accessible error handling and validation?",
            answer: `## Accessible Form Validation

**Inline Validation:**
\`\`\`html
<div class="form-group">
    <label for="email">Email *</label>
    <input 
        type="email" 
        id="email"
        aria-required="true"
        aria-invalid="true"
        aria-describedby="email-error email-hint"
    >
    <span id="email-hint" class="hint">
        We'll never share your email
    </span>
    <span id="email-error" class="error" role="alert">
        Please enter a valid email address
    </span>
</div>
\`\`\`

**Error Summary:**
\`\`\`html
<div 
    role="alert" 
    aria-labelledby="error-summary-title"
    class="error-summary"
>
    <h2 id="error-summary-title">
        There are 2 errors in this form
    </h2>
    <ul>
        <li><a href="#email">Email is required</a></li>
        <li><a href="#password">Password too short</a></li>
    </ul>
</div>
\`\`\`

**JavaScript Validation:**
\`\`\`javascript
function validateField(input, errorElement) {
    const isValid = input.checkValidity();
    
    input.setAttribute('aria-invalid', !isValid);
    
    if (!isValid) {
        errorElement.textContent = input.validationMessage;
        errorElement.hidden = false;
    } else {
        errorElement.textContent = '';
        errorElement.hidden = true;
    }
    
    return isValid;
}

function validateForm(form) {
    const errors = [];
    const fields = form.querySelectorAll('input, select, textarea');
    
    fields.forEach(field => {
        if (!field.checkValidity()) {
            errors.push({
                field: field,
                message: field.validationMessage
            });
        }
    });
    
    if (errors.length > 0) {
        showErrorSummary(errors);
        errors[0].field.focus(); // Focus first error
        return false;
    }
    
    return true;
}
\`\`\`

**Real-time Feedback:**
\`\`\`html
<div aria-live="polite" class="sr-only" id="password-status">
    Password strength: Strong
</div>
\`\`\``
        },
        {
            id: 16,
            question: "How do you make carousels and sliders accessible?",
            answer: `## Accessible Carousels

**HTML Structure:**
\`\`\`html
<section 
    aria-roledescription="carousel"
    aria-label="Product highlights"
>
    <div aria-live="off" id="carousel-items">
        <div 
            role="group" 
            aria-roledescription="slide"
            aria-label="1 of 3"
        >
            <img src="slide1.jpg" alt="Product A in action">
            <h3>Product A</h3>
            <p>Description...</p>
        </div>
        
        <div 
            role="group" 
            aria-roledescription="slide"
            aria-label="2 of 3"
            aria-hidden="true"
        >
            <!-- Hidden slide -->
        </div>
    </div>
    
    <div class="controls">
        <button aria-label="Previous slide">◀</button>
        <button aria-label="Next slide">▶</button>
        
        <button aria-label="Pause auto-rotation">⏸</button>
        
        <div role="tablist" aria-label="Slides">
            <button role="tab" aria-selected="true" aria-label="Slide 1">●</button>
            <button role="tab" aria-selected="false" aria-label="Slide 2">○</button>
            <button role="tab" aria-selected="false" aria-label="Slide 3">○</button>
        </div>
    </div>
</section>
\`\`\`

**Auto-rotation Controls:**
\`\`\`javascript
let isPaused = false;

function togglePause() {
    isPaused = !isPaused;
    pauseBtn.setAttribute('aria-label', 
        isPaused ? 'Start auto-rotation' : 'Pause auto-rotation'
    );
    
    // Respect reduced motion
    if (prefersReducedMotion) {
        isPaused = true;
    }
}

// Pause on hover/focus
carousel.addEventListener('mouseenter', () => pauseRotation());
carousel.addEventListener('focusin', () => pauseRotation());
\`\`\`

**Respect Reduced Motion:**
\`\`\`javascript
const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if (prefersReducedMotion) {
    // Disable auto-rotation
    // Use instant transitions
}
\`\`\`

**Key Requirements:**
- Pause/stop controls
- Previous/next buttons
- Keyboard navigation
- Current slide indicator
- Respect motion preferences`
        },
        {
            id: 17,
            question: "How do you implement accessible navigation menus?",
            answer: `## Accessible Navigation

**Basic Navigation:**
\`\`\`html
<nav aria-label="Main">
    <ul>
        <li><a href="/" aria-current="page">Home</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/about">About</a></li>
    </ul>
</nav>
\`\`\`

**Dropdown Menu:**
\`\`\`html
<nav aria-label="Main">
    <ul>
        <li>
            <a href="/products" aria-haspopup="true" aria-expanded="false">
                Products
            </a>
            <ul aria-label="Products submenu">
                <li><a href="/products/software">Software</a></li>
                <li><a href="/products/hardware">Hardware</a></li>
            </ul>
        </li>
    </ul>
</nav>
\`\`\`

**Mega Menu:**
\`\`\`html
<nav aria-label="Main">
    <ul>
        <li>
            <button aria-expanded="false" aria-controls="mega-products">
                Products
            </button>
            <div id="mega-products" class="mega-menu" hidden>
                <div class="column">
                    <h3>Software</h3>
                    <ul>
                        <li><a href="/app1">App 1</a></li>
                    </ul>
                </div>
            </div>
        </li>
    </ul>
</nav>
\`\`\`

**Keyboard Interactions:**
\`\`\`javascript
nav.addEventListener('keydown', (e) => {
    const items = nav.querySelectorAll('a, button');
    
    switch(e.key) {
        case 'ArrowRight':
            // Move to next top-level item
            break;
        case 'ArrowLeft':
            // Move to previous top-level item
            break;
        case 'ArrowDown':
            // Open submenu or move within
            break;
        case 'ArrowUp':
            // Move up in submenu
            break;
        case 'Escape':
            // Close submenu
            break;
    }
});
\`\`\`

**Mobile/Hamburger:**
\`\`\`html
<button 
    aria-expanded="false" 
    aria-controls="mobile-menu"
    aria-label="Open menu"
>
    ☰
</button>

<nav id="mobile-menu" hidden>
    <!-- Navigation items -->
</nav>
\`\`\``
        },
        {
            id: 18,
            question: "How do you test with assistive technologies?",
            answer: `## Assistive Technology Testing

**Screen Reader Testing:**

**VoiceOver (Mac):**
\`\`\`
Enable: Cmd + F5
Navigate:
- Ctrl + Option + Right/Left: Next/previous element
- Ctrl + Option + Space: Activate
- Ctrl + Option + U: Rotor (headings, links, etc.)
Quick Nav: VO + H (headings), VO + L (links)
\`\`\`

**NVDA (Windows):**
\`\`\`
Installation: Free download
Navigate:
- Tab: Interactive elements
- Arrow keys: Browse mode
- Insert + F7: Elements list
- H: Next heading, B: Next button
Forms mode: Insert + Space
\`\`\`

**Testing Checklist:**
\`\`\`
□ All content is announced
□ Reading order is logical
□ Images have alt text
□ Links make sense out of context
□ Forms are properly labeled
□ Errors are announced
□ Focus is visible and logical
□ Dynamic content announced
□ No content skipped
\`\`\`

**Screen Magnifier:**
\`\`\`
Windows: Magnifier (Win + Plus)
Mac: Zoom (Cmd + Option + 8)

Test:
□ Text readable at 200%
□ No horizontal scrolling
□ Content reflows properly
□ Focus visible when zoomed
\`\`\`

**Voice Control:**
\`\`\`
Windows: Windows Speech Recognition
Mac: Voice Control

Test:
□ All buttons clickable by name
□ Form fields fillable
□ Links navigable
□ Commands work correctly
\`\`\`

**Automated + Manual:**
\`\`\`
Automated catches ~30% of issues:
- Missing alt text
- Color contrast
- Missing labels
- Invalid ARIA

Manual catches the rest:
- Reading order
- Meaningful alt text
- Focus management
- Keyboard traps
\`\`\``
        },
        {
            id: 19,
            question: "What is the difference between aria-label, aria-labelledby, and aria-describedby?",
            answer: `## ARIA Labeling Attributes

**aria-label:**
\`\`\`html
<!-- Provides accessible name directly -->
<button aria-label="Close dialog">×</button>

<!-- For inputs without visible labels -->
<input type="search" aria-label="Search products">

<!-- Icon buttons -->
<button aria-label="Add to favorites">❤</button>
\`\`\`

**aria-labelledby:**
\`\`\`html
<!-- References existing visible text -->
<h2 id="cart-title">Shopping Cart</h2>
<div aria-labelledby="cart-title">
    <!-- Cart contents -->
</div>

<!-- Multiple references -->
<span id="first">John</span>
<span id="last">Doe</span>
<input aria-labelledby="first last">
<!-- Announced as "John Doe" -->

<!-- Dialog -->
<div role="dialog" aria-labelledby="dialog-title">
    <h2 id="dialog-title">Confirm Action</h2>
</div>
\`\`\`

**aria-describedby:**
\`\`\`html
<!-- Additional description (after name) -->
<label for="username">Username</label>
<input 
    id="username" 
    aria-describedby="username-hint username-error"
>
<span id="username-hint">Must be 3-20 characters</span>
<span id="username-error">Username already taken</span>
<!-- Announced: "Username, edit text, Must be 3-20 characters, Username already taken" -->

<!-- Password field -->
<label for="pwd">Password</label>
<input id="pwd" type="password" aria-describedby="pwd-req">
<p id="pwd-req">Must contain uppercase, lowercase, and number</p>
\`\`\`

**Comparison:**
| Attribute | Purpose | Priority |
|-----------|---------|----------|
| aria-label | Direct name | 1st |
| aria-labelledby | Reference to name | 2nd |
| aria-describedby | Additional info | Supplementary |

**Priority:**
1. aria-labelledby (overrides all)
2. aria-label (overrides native)
3. Native label (for, title)
4. Content`
        },
        {
            id: 20,
            question: "How do you handle focus management in single-page applications?",
            answer: `## SPA Focus Management

**Route Change Focus:**
\`\`\`javascript
// After navigation, focus main content
function onRouteChange() {
    const main = document.querySelector('main');
    main.tabIndex = -1;
    main.focus();
    
    // Announce new page
    announcePageChange(document.title);
}

function announcePageChange(title) {
    const announcer = document.getElementById('route-announcer');
    announcer.textContent = \`Navigated to \${title}\`;
}
\`\`\`

**Route Announcer:**
\`\`\`html
<div 
    id="route-announcer" 
    role="status" 
    aria-live="polite" 
    aria-atomic="true"
    class="sr-only"
></div>
\`\`\`

**React Router Example:**
\`\`\`jsx
import { useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';

function App() {
    const location = useLocation();
    const mainRef = useRef();

    useEffect(() => {
        // Focus main on route change
        mainRef.current?.focus();
    }, [location]);

    return (
        <main ref={mainRef} tabIndex={-1}>
            <Routes>...</Routes>
        </main>
    );
}
\`\`\`

**Loading States:**
\`\`\`jsx
function LoadingState() {
    return (
        <div role="status" aria-live="polite">
            <span className="sr-only">Loading content...</span>
            <Spinner aria-hidden="true" />
        </div>
    );
}
\`\`\`

**Skip Link Update:**
\`\`\`javascript
// Skip link target should match current content
function updateSkipLink(targetId) {
    const skipLink = document.querySelector('.skip-link');
    skipLink.href = \`#\${targetId}\`;
}
\`\`\`

**Title Updates:**
\`\`\`javascript
// Update document title on navigation
useEffect(() => {
    document.title = \`\${pageTitle} | My App\`;
}, [pageTitle]);
\`\`\``
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you implement accessible drag and drop?",
            answer: `## Accessible Drag and Drop

**Alternative Keyboard Interface:**
\`\`\`html
<ul role="listbox" aria-label="Reorderable list">
    <li 
        role="option" 
        aria-selected="false"
        tabindex="0"
        draggable="true"
    >
        Item 1
        <button aria-label="Move Item 1 up" class="move-up">↑</button>
        <button aria-label="Move Item 1 down" class="move-down">↓</button>
    </li>
    <li role="option" aria-selected="false" tabindex="-1" draggable="true">
        Item 2
        <button aria-label="Move Item 2 up">↑</button>
        <button aria-label="Move Item 2 down">↓</button>
    </li>
</ul>
\`\`\`

**Keyboard Implementation:**
\`\`\`javascript
list.addEventListener('keydown', (e) => {
    const item = e.target.closest('[role="option"]');
    if (!item) return;
    
    switch(e.key) {
        case ' ':
        case 'Enter':
            // Toggle selection for drag
            toggleSelection(item);
            break;
        case 'ArrowUp':
            if (e.ctrlKey && selectedItem) {
                moveItem(selectedItem, 'up');
                announcePosition();
            }
            break;
        case 'ArrowDown':
            if (e.ctrlKey && selectedItem) {
                moveItem(selectedItem, 'down');
                announcePosition();
            }
            break;
        case 'Escape':
            cancelDrag();
            break;
    }
});

function announcePosition() {
    const items = [...list.querySelectorAll('[role="option"]')];
    const index = items.indexOf(selectedItem);
    liveRegion.textContent = \`Moved to position \${index + 1} of \${items.length}\`;
}
\`\`\`

**Screen Reader Announcements:**
\`\`\`html
<div aria-live="assertive" class="sr-only" id="dnd-announcer"></div>
\`\`\`

\`\`\`javascript
function onDragStart(item) {
    announce(\`Grabbed \${item.textContent}. Use arrow keys to move.
              Press Space to drop. Press Escape to cancel.\`);
}

function onDrop(item, position) {
    announce(\`Dropped \${item.textContent} at position \${position}\`);
}
\`\`\`

**Touch + Keyboard:**
\`\`\`javascript
// Provide both interfaces
<div 
    draggable="true"
    onDrag={handleDrag}
    role="option"
    tabIndex={0}
    onKeyDown={handleKeyboard}
>
\`\`\``
        },
        {
            id: 22,
            question: "How do you build accessible data visualizations?",
            answer: `## Accessible Data Visualizations

**Chart Accessibility:**
\`\`\`html
<figure>
    <figcaption id="chart-title">
        Monthly Sales 2024
    </figcaption>
    
    <!-- Chart (hidden from AT if data table provided) -->
    <div 
        role="img" 
        aria-describedby="chart-desc"
        aria-labelledby="chart-title"
    >
        <canvas id="chart"></canvas>
    </div>
    
    <p id="chart-desc" class="sr-only">
        Bar chart showing sales from January to March. 
        January: $10,000, February: $15,000, March: $12,000.
        Trend is increasing.
    </p>
    
    <!-- Data table alternative -->
    <details>
        <summary>View data table</summary>
        <table>
            <caption>Monthly Sales 2024</caption>
            <thead>
                <tr>
                    <th scope="col">Month</th>
                    <th scope="col">Sales</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>January</td><td>$10,000</td></tr>
                <tr><td>February</td><td>$15,000</td></tr>
                <tr><td>March</td><td>$12,000</td></tr>
            </tbody>
        </table>
    </details>
</figure>
\`\`\`

**Interactive Charts:**
\`\`\`javascript
// Keyboard navigation through data points
chart.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowRight':
            focusNextDataPoint();
            announceDataPoint();
            break;
        case 'ArrowLeft':
            focusPreviousDataPoint();
            announceDataPoint();
            break;
    }
});

function announceDataPoint() {
    const point = currentDataPoint;
    liveRegion.textContent = \`\${point.label}: \${point.value}\`;
}
\`\`\`

**Color Considerations:**
\`\`\`javascript
// Use patterns in addition to colors
const datasetStyles = [
    { color: '#1f77b4', pattern: 'solid' },
    { color: '#ff7f0e', pattern: 'dashed' },
    { color: '#2ca02c', pattern: 'dotted' }
];

// Direct labeling instead of legends
\`\`\`

**Highcharts Example:**
\`\`\`javascript
Highcharts.chart('container', {
    accessibility: {
        enabled: true,
        description: 'Sales increased 50% from Q1 to Q2',
        keyboardNavigation: { enabled: true }
    },
    series: [{
        accessibility: {
            description: 'Revenue data'
        },
        data: [10, 15, 12]
    }]
});
\`\`\``
        },
        {
            id: 23,
            question: "How do you implement accessible infinite scroll?",
            answer: `## Accessible Infinite Scroll

**Challenges:**
- Screen readers lose position
- Keyboard users trapped
- Focus management
- Performance

**Solution Strategy:**

**1. Pagination Alternative:**
\`\`\`html
<nav aria-label="Results navigation" class="pagination">
    <a href="?page=1">Page 1</a>
    <a href="?page=2">Page 2</a>
    <a href="?page=3">Page 3</a>
</nav>
\`\`\`

**2. Load More Button:**
\`\`\`html
<ul id="results" role="feed" aria-busy="false">
    <li role="article" aria-posinset="1" aria-setsize="100">
        Item 1
    </li>
    <!-- More items -->
</ul>

<button 
    id="load-more" 
    aria-controls="results"
>
    Load more results (showing 10 of 100)
</button>
\`\`\`

**3. ARIA Feed Role:**
\`\`\`html
<div 
    role="feed" 
    aria-busy="false"
    aria-label="News articles"
>
    <article 
        role="article"
        aria-posinset="1"
        aria-setsize="-1"
        tabindex="0"
    >
        Article content
    </article>
</div>
\`\`\`

**Focus Management:**
\`\`\`javascript
async function loadMore() {
    const feed = document.getElementById('results');
    feed.setAttribute('aria-busy', 'true');
    
    // Announce loading
    announcer.textContent = 'Loading more items...';
    
    const newItems = await fetchItems();
    const firstNewItem = renderItems(newItems);
    
    feed.setAttribute('aria-busy', 'false');
    
    // Focus first new item
    firstNewItem.focus();
    
    // Announce completion
    announcer.textContent = \`Loaded \${newItems.length} more items\`;
}
\`\`\`

**Keyboard Navigation:**
\`\`\`javascript
feed.addEventListener('keydown', (e) => {
    if (e.key === 'PageDown') {
        // Jump forward ~10 items
        focusItemAtIndex(currentIndex + 10);
    }
});
\`\`\``
        },
        {
            id: 24,
            question: "How do you handle accessible state management in complex applications?",
            answer: `## Accessible State Management

**Global Announcer:**
\`\`\`jsx
// Context for announcements
const AnnouncerContext = createContext();

function AnnouncerProvider({ children }) {
    const [message, setMessage] = useState('');
    const [politeness, setPoliteness] = useState('polite');
    
    const announce = useCallback((msg, priority = 'polite') => {
        setPoliteness(priority);
        setMessage(msg);
        
        // Clear after announcement
        setTimeout(() => setMessage(''), 1000);
    }, []);
    
    return (
        <AnnouncerContext.Provider value={{ announce }}>
            {children}
            <div 
                role="status"
                aria-live={politeness}
                aria-atomic="true"
                className="sr-only"
            >
                {message}
            </div>
        </AnnouncerContext.Provider>
    );
}
\`\`\`

**Usage in Components:**
\`\`\`jsx
function Cart() {
    const { announce } = useAnnouncer();
    
    const addItem = async (item) => {
        await api.addToCart(item);
        announce(\`Added \${item.name} to cart\`);
    };
    
    const removeItem = async (item) => {
        await api.removeFromCart(item);
        announce(\`Removed \${item.name} from cart\`, 'assertive');
    };
}
\`\`\`

**Focus Management Store:**
\`\`\`javascript
const useFocusStore = create((set) => ({
    returnFocus: null,
    
    saveFocus: () => set({ returnFocus: document.activeElement }),
    
    restoreFocus: () => {
        const { returnFocus } = get();
        returnFocus?.focus();
        set({ returnFocus: null });
    }
}));

// Modal component
function Modal({ onClose }) {
    const { saveFocus, restoreFocus } = useFocusStore();
    
    useEffect(() => {
        saveFocus();
        return () => restoreFocus();
    }, []);
}
\`\`\`

**Error State:**
\`\`\`jsx
function useAccessibleMutation(mutationFn) {
    const { announce } = useAnnouncer();
    
    return useMutation({
        mutationFn,
        onSuccess: (data) => {
            announce(data.message || 'Action completed');
        },
        onError: (error) => {
            announce(\`Error: \${error.message}\`, 'assertive');
        }
    });
}
\`\`\``
        },
        {
            id: 25,
            question: "How do you handle accessibility for virtual/windowed lists?",
            answer: `## Accessible Virtual Lists

**Challenge:**
Virtual lists remove DOM nodes, breaking screen reader navigation.

**Solution with react-window:**
\`\`\`jsx
import { FixedSizeList } from 'react-window';

function AccessibleList({ items }) {
    const listRef = useRef();
    const [focusIndex, setFocusIndex] = useState(0);
    
    // Accessible row renderer
    const Row = ({ index, style }) => (
        <div
            style={style}
            role="option"
            aria-posinset={index + 1}
            aria-setsize={items.length}
            aria-selected={index === focusIndex}
            tabIndex={index === focusIndex ? 0 : -1}
            onFocus={() => setFocusIndex(index)}
        >
            {items[index].name}
        </div>
    );
    
    const handleKeyDown = (e) => {
        let newIndex = focusIndex;
        
        switch(e.key) {
            case 'ArrowDown':
                newIndex = Math.min(focusIndex + 1, items.length - 1);
                break;
            case 'ArrowUp':
                newIndex = Math.max(focusIndex - 1, 0);
                break;
            case 'Home':
                newIndex = 0;
                break;
            case 'End':
                newIndex = items.length - 1;
                break;
        }
        
        setFocusIndex(newIndex);
        listRef.current.scrollToItem(newIndex);
    };
    
    return (
        <div
            role="listbox"
            aria-label="Selectable items"
            onKeyDown={handleKeyDown}
        >
            <FixedSizeList
                ref={listRef}
                height={400}
                itemCount={items.length}
                itemSize={50}
            >
                {Row}
            </FixedSizeList>
        </div>
    );
}
\`\`\`

**Screen Reader Context:**
\`\`\`jsx
<div 
    role="status" 
    aria-live="polite" 
    className="sr-only"
>
    Showing items {startIndex + 1} through {endIndex + 1} of {total}
</div>
\`\`\`

**Alternative: Pagination:**
\`\`\`jsx
// For truly accessible large lists, consider pagination
<Pagination
    total={items.length}
    pageSize={20}
    onChange={(page) => {
        setCurrentPage(page);
        announce(\`Showing page \${page}\`);
    }}
/>
\`\`\``
        },
        {
            id: 26,
            question: "How do you implement accessible autocomplete/combobox?",
            answer: `## Accessible Autocomplete

**ARIA Combobox Pattern:**
\`\`\`html
<div class="combobox">
    <label id="combo-label">Search cities</label>
    <div class="combo-input-wrapper">
        <input
            type="text"
            id="combo-input"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded="false"
            aria-controls="combo-listbox"
            aria-labelledby="combo-label"
            aria-activedescendant=""
        >
        <button 
            tabindex="-1"
            aria-label="Clear search"
            aria-hidden="true"
        >×</button>
    </div>
    
    <ul
        id="combo-listbox"
        role="listbox"
        aria-labelledby="combo-label"
        hidden
    >
        <li role="option" id="opt-1">New York</li>
        <li role="option" id="opt-2">Los Angeles</li>
        <li role="option" id="opt-3">Chicago</li>
    </ul>
    
    <div aria-live="polite" class="sr-only" id="combo-status"></div>
</div>
\`\`\`

**JavaScript Implementation:**
\`\`\`javascript
class AccessibleCombobox {
    constructor(input, listbox) {
        this.input = input;
        this.listbox = listbox;
        this.options = [...listbox.querySelectorAll('[role="option"]')];
        this.activeIndex = -1;
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.input.addEventListener('input', () => this.onInput());
        this.input.addEventListener('keydown', (e) => this.onKeyDown(e));
        this.input.addEventListener('blur', () => this.close());
    }
    
    onInput() {
        const value = this.input.value;
        this.filterOptions(value);
        this.open();
        this.announceResults();
    }
    
    onKeyDown(e) {
        switch(e.key) {
            case 'ArrowDown':
                e.preventDefault();
                this.focusOption(this.activeIndex + 1);
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.focusOption(this.activeIndex - 1);
                break;
            case 'Enter':
                e.preventDefault();
                this.selectOption();
                break;
            case 'Escape':
                this.close();
                break;
        }
    }
    
    focusOption(index) {
        const options = this.getVisibleOptions();
        this.activeIndex = Math.max(0, Math.min(index, options.length - 1));
        
        const option = options[this.activeIndex];
        this.input.setAttribute('aria-activedescendant', option.id);
        option.classList.add('focused');
    }
    
    announceResults() {
        const count = this.getVisibleOptions().length;
        status.textContent = \`\${count} results available\`;
    }
}
\`\`\``
        },
        {
            id: 27,
            question: "How do you handle accessibility for complex web applications like Google Docs?",
            answer: `## Complex Application Accessibility

**Application Mode:**
\`\`\`html
<div 
    role="application"
    aria-label="Document Editor"
>
    <!-- Custom keyboard handling -->
</div>
\`\`\`

**Document Structure:**
\`\`\`html
<div class="editor-container">
    <!-- Toolbar -->
    <div role="toolbar" aria-label="Formatting">
        <button aria-pressed="false" aria-label="Bold">B</button>
        <button aria-pressed="false" aria-label="Italic">I</button>
        <div role="group" aria-label="Font size">
            <button aria-label="Decrease font">-</button>
            <span aria-live="polite">12pt</span>
            <button aria-label="Increase font">+</button>
        </div>
    </div>
    
    <!-- Editable area -->
    <div
        role="textbox"
        aria-multiline="true"
        aria-label="Document content"
        contenteditable="true"
    ></div>
    
    <!-- Status bar -->
    <div role="status" aria-live="polite">
        Page 1 of 5 • Word count: 1,234
    </div>
</div>
\`\`\`

**Custom Keyboard Shortcuts:**
\`\`\`javascript
// Announce shortcut to AT
function announceShortcut(action) {
    liveRegion.textContent = action;
}

// Handle shortcuts
editor.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'b') {
        toggleBold();
        announceShortcut('Bold toggled');
    }
});
\`\`\`

**Selection Announcements:**
\`\`\`javascript
function onSelectionChange() {
    const selection = window.getSelection();
    if (selection.toString()) {
        announceSelection(selection.toString());
    }
}

function announceSelection(text) {
    // Debounce announcements
    clearTimeout(selectionTimeout);
    selectionTimeout = setTimeout(() => {
        liveRegion.textContent = \`Selected: \${text.substring(0, 50)}...\`;
    }, 500);
}
\`\`\`

**Collaboration Features:**
\`\`\`html
<!-- Presence indicators -->
<div role="status" aria-live="polite" class="sr-only">
    John is editing paragraph 3
</div>

<!-- Comment threads -->
<aside role="complementary" aria-label="Comments">
    <div role="article" aria-labelledby="comment-1">
        <p id="comment-1">Jane commented: "Great point!"</p>
    </div>
</aside>
\`\`\``
        },
        {
            id: 28,
            question: "How do you audit and remediate accessibility issues at scale?",
            answer: `## Accessibility at Scale

**Automated CI/CD:**
\`\`\`yaml
# .github/workflows/a11y.yml
name: Accessibility Audit

on: [push, pull_request]

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Build
        run: npm run build
      
      - name: Run axe
        run: |
          npm install -g @axe-core/cli
          npx axe http://localhost:3000 --exit
      
      - name: Run Pa11y
        run: |
          npx pa11y-ci --config .pa11yci.json
      
      - name: Lighthouse
        uses: treosh/lighthouse-ci-action@v10
        with:
          configPath: ./lighthouserc.json
          urls: |
            http://localhost:3000/
            http://localhost:3000/products
\`\`\`

**Component Testing:**
\`\`\`javascript
// jest-axe in component tests
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

describe('Button', () => {
  it('has no accessibility violations', async () => {
    const { container } = render(
      <Button onClick={() => {}}>Click me</Button>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
\`\`\`

**Issue Tracking:**
\`\`\`javascript
// Priority matrix
const priorityMatrix = {
    critical: {
        wcag: ['1.1.1', '2.1.1', '4.1.2'],
        impact: 'Blocks users',
        sla: '24 hours'
    },
    serious: {
        wcag: ['1.4.3', '2.4.4'],
        impact: 'Major difficulty',
        sla: '1 week'
    },
    moderate: {
        wcag: ['1.4.4', '2.4.6'],
        impact: 'Some difficulty',
        sla: '2 weeks'
    }
};
\`\`\`

**Dashboard Metrics:**
\`\`\`javascript
const metrics = {
    totalIssues: 150,
    byImpact: {
        critical: 5,
        serious: 25,
        moderate: 50,
        minor: 70
    },
    wcagCoverage: '85%',
    trendsOverTime: [...]
};
\`\`\`

**Remediation Process:**
\`\`\`
1. Automated scan → Identify issues
2. Manual review → Verify and prioritize
3. Create tickets → Assign to teams
4. Fix → Implement solutions
5. Verify → Test with AT
6. Monitor → Prevent regression
\`\`\``
        },
        {
            id: 29,
            question: "How do you implement accessibility for mobile and touch interfaces?",
            answer: `## Mobile Accessibility

**Touch Target Size:**
\`\`\`css
/* WCAG 2.5.5 - Minimum 44×44 CSS pixels */
.touch-target {
    min-width: 44px;
    min-height: 44px;
    padding: 12px;
}

/* Spacing between targets */
.button-group button {
    margin: 8px;
}
\`\`\`

**React Native Accessibility:**
\`\`\`jsx
<TouchableOpacity
    accessible={true}
    accessibilityLabel="Add item to cart"
    accessibilityHint="Double tap to add this item"
    accessibilityRole="button"
    accessibilityState={{ disabled: false }}
>
    <Text>Add to Cart</Text>
</TouchableOpacity>

<TextInput
    accessible={true}
    accessibilityLabel="Email address"
    accessibilityHint="Enter your email"
/>

<View
    accessible={true}
    accessibilityRole="alert"
    accessibilityLiveRegion="polite"
>
    <Text>Item added to cart</Text>
</View>
\`\`\`

**Gestures and Alternatives:**
\`\`\`jsx
// Provide alternatives to gestures
<View>
    <SwipeableItem
        onSwipeLeft={deleteItem}
        accessibilityActions={[
            { name: 'delete', label: 'Delete item' }
        ]}
        onAccessibilityAction={(event) => {
            if (event.nativeEvent.actionName === 'delete') {
                deleteItem();
            }
        }}
    />
</View>
\`\`\`

**Screen Reader (TalkBack/VoiceOver):**
\`\`\`jsx
// Group related elements
<View
    accessible={true}
    accessibilityLabel="Product: iPhone, Price: $999, Rating: 4.5 stars"
>
    <Text>iPhone</Text>
    <Text>$999</Text>
    <StarRating value={4.5} />
</View>

// Hide decorative elements
<Image
    source={decorativeImage}
    accessibilityElementsHidden={true}
    importantForAccessibility="no-hide-descendants"
/>
\`\`\`

**Orientation:**
\`\`\`jsx
// Support both orientations
<View style={styles.container}>
    {/* Content adapts to orientation */}
</View>

// Don't lock orientation unless necessary
\`\`\``
        },
        {
            id: 30,
            question: "How do you handle accessibility in progressive web apps (PWAs)?",
            answer: `## PWA Accessibility

**Offline Accessibility:**
\`\`\`javascript
// Service worker for offline support
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
            .catch(() => {
                // Return accessible offline page
                return caches.match('/offline.html');
            })
    );
});
\`\`\`

**Offline Page:**
\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Offline - App Name</title>
</head>
<body>
    <main>
        <h1>You're offline</h1>
        <p role="alert">
            Please check your internet connection and try again.
        </p>
        <button onclick="location.reload()">
            Retry connection
        </button>
    </main>
</body>
</html>
\`\`\`

**Install Prompt:**
\`\`\`jsx
function InstallPrompt() {
    return (
        <div 
            role="dialog"
            aria-labelledby="install-title"
            aria-describedby="install-desc"
        >
            <h2 id="install-title">Install App</h2>
            <p id="install-desc">
                Add this app to your home screen for quick access
            </p>
            <button onClick={install}>Install</button>
            <button onClick={dismiss}>Not now</button>
        </div>
    );
}
\`\`\`

**App Updates:**
\`\`\`jsx
function UpdateNotification() {
    return (
        <div role="alert" aria-live="polite">
            <p>New version available</p>
            <button onClick={updateApp}>
                Update now
            </button>
        </div>
    );
}
\`\`\`

**Push Notifications:**
\`\`\`javascript
// Accessible notification
new Notification('New message', {
    body: 'You have a new message from John',
    // Badge, icon for visual users
    badge: '/badge.png',
    icon: '/icon.png',
    // Critical for screen readers
    tag: 'message-notification'
});
\`\`\`

**Manifest Accessibility:**
\`\`\`json
{
    "name": "Accessible PWA",
    "short_name": "A11y PWA",
    "description": "A fully accessible progressive web app",
    "theme_color": "#000000",
    "background_color": "#ffffff",
    "display": "standalone",
    "orientation": "any"
}
\`\`\``
        }
    ]
};

module.exports = accessibilityQuestions;
