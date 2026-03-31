const bddQuestions = {
    easy: [
        {
            id: 1,
            question: "What is Behavior-Driven Development (BDD)?",
            answer: `## What is BDD?

BDD is a software development approach extending TDD with natural language descriptions.

**Key Concepts:**
- Tests written in human-readable format
- Focuses on behavior, not implementation
- Bridges gap between technical and non-technical stakeholders
- Uses "Given-When-Then" syntax

**Example:**
\`\`\`gherkin
Feature: User Login
    Scenario: Successful login
        Given I am on the login page
        When I enter valid credentials
        And I click the login button
        Then I should be redirected to the dashboard
        And I should see a welcome message
\`\`\`

**Benefits:**
- Clear requirements documentation
- Shared understanding between teams
- Living documentation
- Improved collaboration

**BDD vs TDD:**
| BDD | TDD |
|-----|-----|
| Behavior-focused | Code-focused |
| Natural language | Programming language |
| Business requirement | Technical test |
| Collaborative | Developer-centric |`
        },
        {
            id: 2,
            question: "What is the Given-When-Then format?",
            answer: `## Given-When-Then

A structured way to express test scenarios.

**Format:**
- **Given**: Initial context/preconditions
- **When**: Action/event that triggers behavior
- **Then**: Expected outcome/result

**Example:**
\`\`\`gherkin
Scenario: Add item to cart
    Given I am a logged-in user
    And my cart is empty
    When I add a product to my cart
    Then my cart should contain 1 item
    And the cart total should reflect the product price
\`\`\`

**JavaScript (Cucumber):**
\`\`\`javascript
Given('I am a logged-in user', async function() {
    await loginAsUser();
});

Given('my cart is empty', async function() {
    await clearCart();
});

When('I add a product to my cart', async function() {
    await addToCart(productId);
});

Then('my cart should contain {int} item', async function(count) {
    const items = await getCartItems();
    expect(items.length).toBe(count);
});
\`\`\`

**Tips:**
- Keep steps atomic and reusable
- One action per When step
- Multiple Then assertions are OK
- Use And/But for continuation`
        },
        {
            id: 3,
            question: "What is Cucumber.js?",
            answer: `## Cucumber.js

Cucumber is a BDD testing framework that executes Gherkin specifications.

**Installation:**
\`\`\`bash
npm install --save-dev @cucumber/cucumber
\`\`\`

**Project Structure:**
\`\`\`
features/
├── login.feature          # Feature files
├── step_definitions/      # Step implementations
│   └── login.steps.js
└── support/               # Hooks and utilities
    └── hooks.js
\`\`\`

**Feature File (login.feature):**
\`\`\`gherkin
Feature: User Authentication
    As a user
    I want to log in to my account
    So that I can access my dashboard
    
    Scenario: Valid login
        Given I am on the login page
        When I enter "user@test.com" and "password123"
        And I click login
        Then I should see the dashboard
\`\`\`

**Step Definitions:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

Given('I am on the login page', async function() {
    await this.page.goto('/login');
});

When('I enter {string} and {string}', async function(email, password) {
    await this.page.fill('#email', email);
    await this.page.fill('#password', password);
});

Then('I should see the dashboard', async function() {
    expect(await this.page.url()).toContain('/dashboard');
});
\`\`\`

**Run Tests:**
\`\`\`bash
npx cucumber-js
\`\`\``
        },
        {
            id: 4,
            question: "What is a Feature file in BDD?",
            answer: `## Feature Files

Feature files describe software behavior in Gherkin syntax.

**Structure:**
\`\`\`gherkin
@tag1 @tag2
Feature: Feature Name
    As a [role]
    I want [feature]
    So that [benefit]
    
    Background:
        Given some common precondition
    
    @smoke
    Scenario: Basic scenario
        Given initial state
        When action happens
        Then expected result
    
    Scenario Outline: Parameterized scenario
        Given I have <initial> items
        When I add <added> items
        Then I should have <total> items
        
        Examples:
            | initial | added | total |
            | 0       | 1     | 1     |
            | 1       | 2     | 3     |
            | 5       | 5     | 10    |
\`\`\`

**Keywords:**
- **Feature**: High-level description
- **Scenario**: Single test case
- **Background**: Common setup for all scenarios
- **Scenario Outline**: Parameterized scenario
- **Examples**: Data table for outline

**Tags:**
\`\`\`bash
# Run only tagged scenarios
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@smoke and not @skip"
\`\`\``
        },
        {
            id: 5,
            question: "How do you write step definitions?",
            answer: `## Step Definitions

Step definitions connect Gherkin steps to code.

**Basic Steps:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');

Given('I am on the home page', async function() {
    await this.driver.get('https://example.com');
});

When('I click on {string}', async function(buttonText) {
    const button = await this.driver.findElement(By.text(buttonText));
    await button.click();
});

Then('I should see {string}', async function(text) {
    const body = await this.driver.findElement(By.tagName('body'));
    const content = await body.getText();
    expect(content).toContain(text);
});
\`\`\`

**Parameter Types:**
\`\`\`javascript
// String parameter
When('I search for {string}', async (query) => {});

// Integer parameter
Then('I should see {int} results', async (count) => {});

// Float parameter
Then('the price should be {float}', async (price) => {});

// Word (no quotes needed)
Given('I am a {word} user', async (role) => {});
\`\`\`

**Custom Parameter Types:**
\`\`\`javascript
const { defineParameterType } = require('@cucumber/cucumber');

defineParameterType({
    name: 'user',
    regexp: /admin|guest|member/,
    transformer: (s) => new User(s)
});

Given('I am logged in as {user}', async function(user) {
    // user is a User instance
});
\`\`\``
        },
        {
            id: 6,
            question: "What are BDD testing tools for JavaScript?",
            answer: `## JavaScript BDD Tools

**Cucumber.js:**
\`\`\`javascript
// Most popular BDD framework
const { Given, When, Then } = require('@cucumber/cucumber');

Given('setup', function() {});
When('action', function() {});
Then('assertion', function() {});
\`\`\`

**Jest-Cucumber:**
\`\`\`javascript
// Integrates Cucumber with Jest
import { defineFeature, loadFeature } from 'jest-cucumber';

const feature = loadFeature('./features/login.feature');

defineFeature(feature, test => {
    test('User login', ({ given, when, then }) => {
        given('I am on login page', () => {});
        when('I submit credentials', () => {});
        then('I see dashboard', () => {});
    });
});
\`\`\`

**Jasmine (BDD-style):**
\`\`\`javascript
describe('Calculator', () => {
    describe('when adding numbers', () => {
        it('should return the sum', () => {
            expect(add(1, 2)).toBe(3);
        });
    });
});
\`\`\`

**Mocha + Chai:**
\`\`\`javascript
describe('User Registration', function() {
    context('with valid data', function() {
        it('should create a new user', function() {
            expect(result).to.have.property('id');
        });
    });
});
\`\`\`

**Comparison:**
| Tool | Gherkin | Integration |
|------|---------|-------------|
| Cucumber.js | Yes | Standalone |
| Jest-Cucumber | Yes | Jest |
| Jasmine | No | Standalone |
| Mocha/Chai | No | Flexible |`
        },
        {
            id: 7,
            question: "What is the difference between BDD and TDD?",
            answer: `## BDD vs TDD

**Test-Driven Development (TDD):**
\`\`\`javascript
// Write test first
test('add function', () => {
    expect(add(1, 2)).toBe(3);
});

// Then implement
function add(a, b) {
    return a + b;
}
\`\`\`

**Behavior-Driven Development (BDD):**
\`\`\`gherkin
# Focus on behavior
Scenario: Adding numbers
    Given I have a calculator
    When I add 1 and 2
    Then the result should be 3
\`\`\`

**Key Differences:**

| Aspect | TDD | BDD |
|--------|-----|-----|
| Focus | Code correctness | Business behavior |
| Audience | Developers | All stakeholders |
| Language | Code | Natural language |
| Scope | Unit tests | Acceptance tests |
| Documentation | Code is docs | Living documentation |

**TDD Cycle:**
1. Write failing test (Red)
2. Write minimal code to pass (Green)
3. Refactor

**BDD Cycle:**
1. Define behavior (Feature)
2. Write scenarios (Given-When-Then)
3. Implement step definitions
4. Implement feature
5. Refactor

**When to Use:**
- **TDD**: Unit-level testing, algorithm development
- **BDD**: User stories, acceptance criteria, collaboration`
        },
        {
            id: 8,
            question: "What is Gherkin syntax?",
            answer: `## Gherkin Syntax

Gherkin is the language for writing BDD specifications.

**Keywords:**
\`\`\`gherkin
Feature: Shopping Cart
    
    Background:
        Given I am logged in
    
    Scenario: Add single item
        Given I have an empty cart
        When I add "Product A" to my cart
        Then my cart should contain 1 item
    
    Scenario: Add multiple items
        Given I have an empty cart
        When I add "Product A" to my cart
        And I add "Product B" to my cart
        Then my cart should contain 2 items
        But the total should not exceed my budget
\`\`\`

**Data Tables:**
\`\`\`gherkin
Scenario: Register users
    Given the following users exist:
        | name  | email           | role  |
        | John  | john@test.com   | admin |
        | Jane  | jane@test.com   | user  |
\`\`\`

**Doc Strings:**
\`\`\`gherkin
Scenario: API response
    Then I should receive:
        """json
        {
            "status": "success",
            "message": "Created"
        }
        """
\`\`\`

**Important Notes:**
- Steps must match defined patterns
- And/But continue previous step type
- Background runs before each scenario
- Tags can filter test execution`
        },
        {
            id: 9,
            question: "How do you organize BDD test files?",
            answer: `## BDD Project Organization

**Recommended Structure:**
\`\`\`
project/
├── features/
│   ├── authentication/
│   │   ├── login.feature
│   │   └── registration.feature
│   ├── shopping/
│   │   ├── cart.feature
│   │   └── checkout.feature
│   ├── step_definitions/
│   │   ├── auth.steps.js
│   │   ├── cart.steps.js
│   │   └── common.steps.js
│   └── support/
│       ├── hooks.js
│       ├── world.js
│       └── helpers/
│           ├── api.helper.js
│           └── page.helper.js
├── cucumber.js              # Configuration
└── package.json
\`\`\`

**Configuration (cucumber.js):**
\`\`\`javascript
module.exports = {
    default: {
        require: [
            'features/step_definitions/**/*.js',
            'features/support/**/*.js'
        ],
        format: ['progress', 'json:reports/cucumber.json'],
        paths: ['features/**/*.feature'],
        publishQuiet: true
    }
};
\`\`\`

**World (Shared Context):**
\`\`\`javascript
// features/support/world.js
const { setWorldConstructor } = require('@cucumber/cucumber');

class CustomWorld {
    constructor() {
        this.driver = null;
        this.page = null;
        this.context = {};
    }
}

setWorldConstructor(CustomWorld);
\`\`\``
        },
        {
            id: 10,
            question: "What are hooks in Cucumber?",
            answer: `## Cucumber Hooks

Hooks run before/after scenarios for setup and cleanup.

**Basic Hooks:**
\`\`\`javascript
const { Before, After, BeforeAll, AfterAll } = require('@cucumber/cucumber');

BeforeAll(async function() {
    // Run once before all scenarios
    await startServer();
});

AfterAll(async function() {
    // Run once after all scenarios
    await stopServer();
});

Before(async function() {
    // Run before each scenario
    this.driver = await createDriver();
});

After(async function() {
    // Run after each scenario
    await this.driver.quit();
});
\`\`\`

**Tagged Hooks:**
\`\`\`javascript
Before({ tags: '@browser' }, async function() {
    this.browser = await puppeteer.launch();
});

After({ tags: '@browser' }, async function() {
    await this.browser.close();
});

Before({ tags: '@database' }, async function() {
    await resetDatabase();
});
\`\`\`

**Access Scenario Info:**
\`\`\`javascript
Before(async function(scenario) {
    console.log('Running:', scenario.pickle.name);
    console.log('Tags:', scenario.pickle.tags);
});

After(async function(scenario) {
    if (scenario.result.status === 'FAILED') {
        await takeScreenshot();
    }
});
\`\`\`

**Step Hooks:**
\`\`\`javascript
const { BeforeStep, AfterStep } = require('@cucumber/cucumber');

BeforeStep(function() {
    // Before each step
});

AfterStep(function({ result }) {
    // After each step
    console.log('Step result:', result.status);
});
\`\`\``
        }
    ],
    medium: [
        {
            id: 11,
            question: "How do you implement Page Object Model with BDD?",
            answer: `## Page Object Model with BDD

**Page Object:**
\`\`\`javascript
// pages/LoginPage.js
class LoginPage {
    constructor(page) {
        this.page = page;
        
        // Selectors
        this.emailInput = '#email';
        this.passwordInput = '#password';
        this.submitButton = 'button[type="submit"]';
        this.errorMessage = '.error-message';
    }
    
    async navigate() {
        await this.page.goto('/login');
    }
    
    async login(email, password) {
        await this.page.fill(this.emailInput, email);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.submitButton);
    }
    
    async getErrorMessage() {
        return this.page.textContent(this.errorMessage);
    }
    
    async isLoggedIn() {
        await this.page.waitForURL('/dashboard');
        return true;
    }
}

module.exports = LoginPage;
\`\`\`

**Step Definitions:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');

let loginPage;

Given('I am on the login page', async function() {
    loginPage = new LoginPage(this.page);
    await loginPage.navigate();
});

When('I login with {string} and {string}', async function(email, password) {
    await loginPage.login(email, password);
});

Then('I should be logged in', async function() {
    const result = await loginPage.isLoggedIn();
    expect(result).toBe(true);
});

Then('I should see error {string}', async function(message) {
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(message);
});
\`\`\``
        },
        {
            id: 12,
            question: "How do you handle async operations in BDD tests?",
            answer: `## Async BDD Testing

**Async Step Definitions:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');

Given('I wait for the API response', async function() {
    this.response = await fetch('/api/data');
    this.data = await this.response.json();
});

When('I submit the form', async function() {
    await this.page.click('#submit');
    await this.page.waitForNavigation();
});

Then('the data should be loaded', async function() {
    await this.page.waitForSelector('.data-loaded');
    const text = await this.page.textContent('.data');
    expect(text).not.toBeEmpty();
});
\`\`\`

**With Timeouts:**
\`\`\`javascript
const { setDefaultTimeout } = require('@cucumber/cucumber');

// Set global timeout
setDefaultTimeout(30000); // 30 seconds

// Per-step timeout
When('I wait for slow operation', { timeout: 60000 }, async function() {
    await this.slowOperation();
});
\`\`\`

**Polling/Retry:**
\`\`\`javascript
async function waitFor(condition, timeout = 5000, interval = 100) {
    const start = Date.now();
    
    while (Date.now() - start < timeout) {
        if (await condition()) return true;
        await new Promise(r => setTimeout(r, interval));
    }
    
    throw new Error('Condition not met within timeout');
}

Then('the item should appear', async function() {
    await waitFor(async () => {
        const items = await this.page.$$('.items');
        return items.length > 0;
    });
});
\`\`\`

**Parallel Execution:**
\`\`\`bash
# Run scenarios in parallel
npx cucumber-js --parallel 4
\`\`\``
        },
        {
            id: 13,
            question: "How do you use data tables in Cucumber?",
            answer: `## Data Tables in Cucumber

**Feature File:**
\`\`\`gherkin
Scenario: Register multiple users
    Given the following users are registered:
        | email           | name  | role  |
        | john@test.com   | John  | admin |
        | jane@test.com   | Jane  | user  |
    When I view the user list
    Then I should see all users
\`\`\`

**Step Implementation:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');

Given('the following users are registered:', async function(dataTable) {
    // As array of objects
    const users = dataTable.hashes();
    // [{ email: 'john@test.com', name: 'John', role: 'admin' }, ...]
    
    for (const user of users) {
        await createUser(user);
    }
});

// Raw array access
Given('the data:', function(dataTable) {
    const rows = dataTable.raw();
    // [['email', 'name', 'role'], ['john@test.com', 'John', 'admin'], ...]
    
    const headers = rows[0];
    const data = rows.slice(1);
});

// Rows as arrays (without headers)
Given('the rows:', function(dataTable) {
    const rows = dataTable.rows();
    // [['john@test.com', 'John', 'admin'], ['jane@test.com', 'Jane', 'user']]
});
\`\`\`

**Two-Column Key-Value:**
\`\`\`gherkin
Scenario: User profile
    Given user has profile:
        | name     | John Doe        |
        | email    | john@example.com|
        | age      | 30              |
\`\`\`

\`\`\`javascript
Given('user has profile:', function(dataTable) {
    const profile = dataTable.rowsHash();
    // { name: 'John Doe', email: 'john@example.com', age: '30' }
});
\`\`\``
        },
        {
            id: 14,
            question: "How do you implement Scenario Outlines?",
            answer: `## Scenario Outlines

Parameterized scenarios with multiple test cases.

**Feature File:**
\`\`\`gherkin
Feature: Login Validation
    
    Scenario Outline: Login attempts
        Given I am on the login page
        When I enter "<email>" and "<password>"
        And I click login
        Then I should see "<result>"
        
        Examples:
            | email           | password | result               |
            | user@test.com   | correct  | Dashboard            |
            | user@test.com   | wrong    | Invalid credentials  |
            | invalid         | any      | Invalid email format |
            |                 | any      | Email required       |
\`\`\`

**Step Implementation:**
\`\`\`javascript
const { When, Then } = require('@cucumber/cucumber');

When('I enter {string} and {string}', async function(email, password) {
    await this.page.fill('#email', email);
    await this.page.fill('#password', password);
});

Then('I should see {string}', async function(text) {
    const content = await this.page.textContent('body');
    expect(content).toContain(text);
});
\`\`\`

**Multiple Example Tables:**
\`\`\`gherkin
Scenario Outline: Shopping cart
    Given I have <initial> items in cart
    When I add <add> items
    Then cart should have <total> items
    
    Examples: Adding items
        | initial | add | total |
        | 0       | 1   | 1     |
        | 5       | 3   | 8     |
    
    Examples: Empty add
        | initial | add | total |
        | 5       | 0   | 5     |
        | 0       | 0   | 0     |
\`\`\`

**Tagged Examples:**
\`\`\`gherkin
@smoke
Examples: Critical paths
    | scenario | priority |
    | login    | high     |
\`\`\``
        },
        {
            id: 15,
            question: "How do you integrate BDD with CI/CD?",
            answer: `## BDD in CI/CD

**GitHub Actions:**
\`\`\`yaml
name: BDD Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run BDD tests
        run: npm run test:bdd
      
      - name: Generate report
        if: always()
        run: npm run report:generate
      
      - name: Upload report
        uses: actions/upload-artifact@v3
        if: always()
        with:
          name: cucumber-report
          path: reports/
\`\`\`

**package.json Scripts:**
\`\`\`json
{
    "scripts": {
        "test:bdd": "cucumber-js --format json:reports/cucumber.json",
        "test:bdd:smoke": "cucumber-js --tags @smoke",
        "test:bdd:parallel": "cucumber-js --parallel 4",
        "report:generate": "cucumber-html-reporter"
    }
}
\`\`\`

**HTML Reporter:**
\`\`\`javascript
// generate-report.js
const reporter = require('cucumber-html-reporter');

reporter.generate({
    theme: 'bootstrap',
    jsonFile: 'reports/cucumber.json',
    output: 'reports/cucumber.html',
    reportSuiteAsScenarios: true,
    launchReport: false,
    metadata: {
        browser: 'Chrome',
        platform: 'Linux',
        parallel: 'Scenarios'
    }
});
\`\`\`

**Allure Integration:**
\`\`\`bash
npm install --save-dev allure-cucumberjs
npx cucumber-js --format allure-cucumberjs
npx allure generate allure-results
\`\`\``
        },
        {
            id: 16,
            question: "How do you handle test context and state sharing?",
            answer: `## Context and State Sharing

**World Object:**
\`\`\`javascript
// features/support/world.js
const { setWorldConstructor, World } = require('@cucumber/cucumber');

class CustomWorld extends World {
    constructor(options) {
        super(options);
        
        this.context = {};
        this.users = new Map();
        this.lastResponse = null;
    }
    
    saveUser(key, user) {
        this.users.set(key, user);
    }
    
    getUser(key) {
        return this.users.get(key);
    }
    
    setContext(key, value) {
        this.context[key] = value;
    }
    
    getContext(key) {
        return this.context[key];
    }
}

setWorldConstructor(CustomWorld);
\`\`\`

**Using Context in Steps:**
\`\`\`javascript
Given('I create a user {string}', async function(name) {
    const user = await createUser({ name });
    this.saveUser(name, user);
});

When('user {string} logs in', async function(name) {
    const user = this.getUser(name);
    this.lastResponse = await login(user);
});

Then('the response should contain user {string}', function(name) {
    const user = this.getUser(name);
    expect(this.lastResponse.userId).toBe(user.id);
});
\`\`\`

**Scenario Context Reset:**
\`\`\`javascript
const { Before } = require('@cucumber/cucumber');

Before(function() {
    // Reset context before each scenario
    this.context = {};
    this.users.clear();
    this.lastResponse = null;
});
\`\`\`

**Sharing Across Step Files:**
\`\`\`javascript
// Steps can access this.* from any step file
// since they all share the same World instance
\`\`\``
        },
        {
            id: 17,
            question: "How do you write reusable step definitions?",
            answer: `## Reusable Step Definitions

**Generic Steps:**
\`\`\`javascript
// common.steps.js
const { Given, When, Then } = require('@cucumber/cucumber');

// Navigation
Given('I am on the {string} page', async function(pageName) {
    const urls = {
        'home': '/',
        'login': '/login',
        'dashboard': '/dashboard',
        'profile': '/profile'
    };
    await this.page.goto(urls[pageName]);
});

// Form filling
When('I fill in {string} with {string}', async function(field, value) {
    await this.page.fill(\`[name="\${field}"]\`, value);
});

// Button clicks
When('I click the {string} button', async function(buttonText) {
    await this.page.click(\`button:has-text("\${buttonText}")\`);
});

// Text assertions
Then('I should see text {string}', async function(text) {
    await expect(this.page.locator(\`text=\${text}\`)).toBeVisible();
});

// Element visibility
Then('the {string} should be visible', async function(element) {
    await expect(this.page.locator(\`[data-testid="\${element}"]\`)).toBeVisible();
});
\`\`\`

**Table-Driven Steps:**
\`\`\`javascript
When('I fill the form:', async function(dataTable) {
    const fields = dataTable.hashes();
    for (const { field, value } of fields) {
        await this.page.fill(\`[name="\${field}"]\`, value);
    }
});
\`\`\`

**Composed Steps:**
\`\`\`javascript
Given('I am logged in as {string}', async function(userType) {
    const credentials = {
        admin: { email: 'admin@test.com', password: 'admin123' },
        user: { email: 'user@test.com', password: 'user123' }
    };
    
    await this.page.goto('/login');
    const creds = credentials[userType];
    await this.page.fill('#email', creds.email);
    await this.page.fill('#password', creds.password);
    await this.page.click('#submit');
    await this.page.waitForURL('/dashboard');
});
\`\`\``
        },
        {
            id: 18,
            question: "How do you handle test fixtures and data setup?",
            answer: `## Test Fixtures and Data Setup

**Database Seeding:**
\`\`\`javascript
// support/fixtures.js
const fixtures = {
    users: [
        { id: 1, email: 'admin@test.com', role: 'admin' },
        { id: 2, email: 'user@test.com', role: 'user' }
    ],
    products: [
        { id: 1, name: 'Product A', price: 10.00 },
        { id: 2, name: 'Product B', price: 20.00 }
    ]
};

async function seedDatabase() {
    await db.users.createMany({ data: fixtures.users });
    await db.products.createMany({ data: fixtures.products });
}

async function cleanDatabase() {
    await db.users.deleteMany({});
    await db.products.deleteMany({});
}

module.exports = { fixtures, seedDatabase, cleanDatabase };
\`\`\`

**Hooks for Setup:**
\`\`\`javascript
const { Before, After } = require('@cucumber/cucumber');
const { seedDatabase, cleanDatabase } = require('./fixtures');

Before({ tags: '@database' }, async function() {
    await cleanDatabase();
    await seedDatabase();
});

After({ tags: '@database' }, async function() {
    await cleanDatabase();
});
\`\`\`

**Factory Functions:**
\`\`\`javascript
// support/factories.js
let idCounter = 1;

function createUser(overrides = {}) {
    return {
        id: idCounter++,
        email: \`user\${idCounter}@test.com\`,
        password: 'password123',
        ...overrides
    };
}

// In steps
Given('a user exists with email {string}', async function(email) {
    const user = createUser({ email });
    await db.users.create({ data: user });
    this.setContext('user', user);
});
\`\`\`

**API-Based Setup:**
\`\`\`javascript
Given('there are {int} products', async function(count) {
    for (let i = 0; i < count; i++) {
        await api.post('/products', { name: \`Product \${i}\` });
    }
});
\`\`\``
        },
        {
            id: 19,
            question: "How do you generate BDD test reports?",
            answer: `## BDD Test Reports

**Built-in Formatters:**
\`\`\`bash
# Progress
npx cucumber-js --format progress

# Summary
npx cucumber-js --format summary

# JSON (for processing)
npx cucumber-js --format json:reports/cucumber.json

# Multiple formats
npx cucumber-js --format progress --format json:reports/report.json
\`\`\`

**Cucumber HTML Reporter:**
\`\`\`javascript
// report-generate.js
const reporter = require('cucumber-html-reporter');

const options = {
    theme: 'bootstrap',  // 'bootstrap', 'hierarchy', 'foundation', 'simple'
    jsonFile: 'reports/cucumber.json',
    output: 'reports/cucumber.html',
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: true,
    metadata: {
        'App Version': '1.0.0',
        'Test Environment': 'STAGING',
        Browser: 'Chrome 91',
        Platform: 'Windows 10',
        Executed: 'Remote'
    }
};

reporter.generate(options);
\`\`\`

**Multiple-Cucumber-HTML-Reporter:**
\`\`\`javascript
const report = require('multiple-cucumber-html-reporter');

report.generate({
    jsonDir: 'reports/',
    reportPath: 'reports/html/',
    pageTitle: 'BDD Test Results',
    displayDuration: true,
    displayReportTime: true,
    customData: {
        title: 'Run Info',
        data: [
            { label: 'Project', value: 'My Project' },
            { label: 'Release', value: '1.0.0' },
            { label: 'Cycle', value: 'Sprint 1' }
        ]
    }
});
\`\`\`

**Package.json Scripts:**
\`\`\`json
{
    "scripts": {
        "test:bdd": "cucumber-js --format json:reports/cucumber.json",
        "report": "node report-generate.js",
        "test:report": "npm run test:bdd && npm run report"
    }
}
\`\`\``
        },
        {
            id: 20,
            question: "How do you handle flaky BDD tests?",
            answer: `## Handling Flaky Tests

**Retry Mechanism:**
\`\`\`javascript
// cucumber.js
module.exports = {
    default: {
        retry: 2,  // Retry failed scenarios up to 2 times
        retryTagFilter: '@flaky'  // Only retry tagged scenarios
    }
};
\`\`\`

**Wait Strategies:**
\`\`\`javascript
const { When } = require('@cucumber/cucumber');

// Explicit waits
When('I wait for element {string}', async function(selector) {
    await this.page.waitForSelector(selector, { 
        state: 'visible',
        timeout: 10000 
    });
});

// Wait for network idle
When('I wait for page to load', async function() {
    await this.page.waitForLoadState('networkidle');
});

// Custom retry logic
async function retry(fn, retries = 3, delay = 1000) {
    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === retries - 1) throw error;
            await new Promise(r => setTimeout(r, delay));
        }
    }
}

When('I click with retry', async function() {
    await retry(() => this.page.click('#button'));
});
\`\`\`

**Isolating Tests:**
\`\`\`javascript
const { Before, After } = require('@cucumber/cucumber');

Before(async function() {
    // Fresh browser context per scenario
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function() {
    await this.context.close();
});
\`\`\`

**Screenshot on Failure:**
\`\`\`javascript
After(async function(scenario) {
    if (scenario.result.status === 'FAILED') {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
    }
});
\`\`\``
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you implement BDD for API testing?",
            answer: `## BDD API Testing

**Feature File:**
\`\`\`gherkin
Feature: User API
    
    Scenario: Create user via API
        Given I set header "Content-Type" to "application/json"
        When I send POST request to "/api/users" with body:
            """json
            {
                "name": "John Doe",
                "email": "john@example.com"
            }
            """
        Then the response status should be 201
        And the response should contain "id"
        And the response "name" should be "John Doe"
    
    Scenario: Get user list
        Given I am authenticated as admin
        When I send GET request to "/api/users"
        Then the response status should be 200
        And the response should be an array
        And the response should have at least 1 item
\`\`\`

**Step Definitions:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');
const axios = require('axios');

Given('I set header {string} to {string}', function(header, value) {
    this.headers = this.headers || {};
    this.headers[header] = value;
});

Given('I am authenticated as admin', async function() {
    const response = await axios.post('/api/login', {
        email: 'admin@test.com',
        password: 'admin123'
    });
    this.headers = { Authorization: \`Bearer \${response.data.token}\` };
});

When('I send {word} request to {string}', async function(method, url) {
    this.response = await axios({
        method: method.toLowerCase(),
        url,
        headers: this.headers
    });
});

When('I send {word} request to {string} with body:', async function(method, url, body) {
    this.response = await axios({
        method: method.toLowerCase(),
        url,
        headers: this.headers,
        data: JSON.parse(body)
    });
});

Then('the response status should be {int}', function(status) {
    expect(this.response.status).toBe(status);
});

Then('the response {string} should be {string}', function(path, value) {
    const actual = _.get(this.response.data, path);
    expect(actual).toBe(value);
});
\`\`\``
        },
        {
            id: 22,
            question: "How do you implement BDD for microservices testing?",
            answer: `## BDD for Microservices

**Feature File:**
\`\`\`gherkin
Feature: Order Service Integration
    
    Background:
        Given the inventory service is running
        And the payment service is running
        And the notification service is running
    
    Scenario: Complete order flow
        Given a product "PROD-001" exists with stock 10
        And user "user@test.com" has valid payment method
        When user places order for "PROD-001" quantity 2
        Then the order should be created successfully
        And inventory should be reduced by 2
        And payment should be processed
        And confirmation email should be sent
        
    Scenario: Order fails when out of stock
        Given a product "PROD-002" exists with stock 0
        When user places order for "PROD-002" quantity 1
        Then the order should fail with "Out of stock"
        And no payment should be processed
\`\`\`

**Service Mocking:**
\`\`\`javascript
const { Before, After } = require('@cucumber/cucumber');
const nock = require('nock');

Before({ tags: '@mock-services' }, function() {
    // Mock inventory service
    nock('http://inventory-service')
        .get('/products/PROD-001')
        .reply(200, { id: 'PROD-001', stock: 10 });
    
    // Mock payment service
    nock('http://payment-service')
        .post('/process')
        .reply(200, { transactionId: 'TXN-123' });
});

After(function() {
    nock.cleanAll();
});
\`\`\`

**Contract Testing:**
\`\`\`javascript
Given('the inventory service contract is valid', async function() {
    const contract = await loadContract('inventory-service');
    const response = await callService('/products/PROD-001');
    
    expect(response).toMatchContract(contract);
});
\`\`\`

**Event-Driven Testing:**
\`\`\`javascript
const { When, Then } = require('@cucumber/cucumber');

When('user places order', async function() {
    await publishEvent('order.created', { productId: 'PROD-001' });
});

Then('confirmation email should be sent', async function() {
    const events = await waitForEvents('email.sent', { timeout: 5000 });
    expect(events).toHaveLength(1);
});
\`\`\``
        },
        {
            id: 23,
            question: "How do you implement parallel BDD execution?",
            answer: `## Parallel BDD Execution

**Cucumber Parallel:**
\`\`\`bash
# Run scenarios in parallel
npx cucumber-js --parallel 4

# Or by features
npx cucumber-js --parallel 2 features/*.feature
\`\`\`

**Configuration:**
\`\`\`javascript
// cucumber.js
module.exports = {
    default: {
        parallel: 4,
        require: ['features/step_definitions/**/*.js'],
        requireModule: ['@babel/register']
    }
};
\`\`\`

**Isolated World per Worker:**
\`\`\`javascript
// support/world.js
const { setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

class ParallelWorld {
    async init() {
        // Each worker gets own browser
        this.browser = await chromium.launch();
        this.context = await this.browser.newContext();
        this.page = await this.context.newPage();
    }
    
    async cleanup() {
        await this.browser.close();
    }
}

setWorldConstructor(ParallelWorld);
\`\`\`

**Database Isolation:**
\`\`\`javascript
const { Before, After } = require('@cucumber/cucumber');

Before(async function() {
    // Create isolated schema per worker
    const workerId = process.env.CUCUMBER_WORKER_ID || '1';
    this.schema = \`test_\${workerId}\`;
    await db.raw(\`CREATE SCHEMA IF NOT EXISTS \${this.schema}\`);
    await db.raw(\`SET search_path TO \${this.schema}\`);
});

After(async function() {
    await db.raw(\`DROP SCHEMA \${this.schema} CASCADE\`);
});
\`\`\`

**Sharding in CI:**
\`\`\`yaml
# GitHub Actions matrix
jobs:
  test:
    strategy:
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - run: |
          npx cucumber-js --shard \${{ matrix.shard }}/4
\`\`\``
        },
        {
            id: 24,
            question: "How do you implement custom Cucumber formatters?",
            answer: `## Custom Cucumber Formatters

**Basic Formatter:**
\`\`\`javascript
// formatters/custom-formatter.js
const { Formatter, Status } = require('@cucumber/cucumber');

class CustomFormatter extends Formatter {
    constructor(options) {
        super(options);
        
        this.results = [];
        
        options.eventBroadcaster.on('envelope', (envelope) => {
            if (envelope.testCaseStarted) {
                this.onTestCaseStarted(envelope.testCaseStarted);
            }
            if (envelope.testCaseFinished) {
                this.onTestCaseFinished(envelope.testCaseFinished);
            }
            if (envelope.testRunFinished) {
                this.onTestRunFinished();
            }
        });
    }
    
    onTestCaseStarted(testCase) {
        this.log(\`Starting: \${testCase.id}\\n\`);
    }
    
    onTestCaseFinished(testCase) {
        const status = testCase.testCaseFinishedId;
        this.results.push({ id: testCase.id, status });
    }
    
    onTestRunFinished() {
        const passed = this.results.filter(r => r.status === 'PASSED').length;
        const failed = this.results.filter(r => r.status === 'FAILED').length;
        
        this.log(\`\\n=== Results ===\\n\`);
        this.log(\`Passed: \${passed}\\n\`);
        this.log(\`Failed: \${failed}\\n\`);
    }
}

module.exports = CustomFormatter;
\`\`\`

**Slack Reporter:**
\`\`\`javascript
class SlackFormatter extends Formatter {
    constructor(options) {
        super(options);
        
        this.scenarios = { passed: 0, failed: 0 };
        
        options.eventBroadcaster.on('envelope', (envelope) => {
            if (envelope.testCaseFinished) {
                this.handleResult(envelope.testCaseFinished);
            }
            if (envelope.testRunFinished) {
                this.sendSlackReport();
            }
        });
    }
    
    async sendSlackReport() {
        await fetch(process.env.SLACK_WEBHOOK, {
            method: 'POST',
            body: JSON.stringify({
                text: \`BDD Results: Passed \${this.scenarios.passed}, Failed \${this.scenarios.failed}\`
            })
        });
    }
}
\`\`\`

**Usage:**
\`\`\`bash
npx cucumber-js --format ./formatters/custom-formatter.js
\`\`\``
        },
        {
            id: 25,
            question: "How do you implement BDD visual regression testing?",
            answer: `## BDD Visual Regression

**Feature File:**
\`\`\`gherkin
Feature: Visual Regression
    
    @visual
    Scenario: Homepage looks correct
        Given I am on the "home" page
        When I take a screenshot "homepage"
        Then it should match the baseline
    
    @visual
    Scenario: Button states
        Given I am on the "components" page
        When I hover over the primary button
        And I take a screenshot "button-hover"
        Then it should match the baseline
        
    @visual @responsive
    Scenario Outline: Responsive design
        Given I set viewport to <width>x<height>
        And I am on the "home" page
        When I take a screenshot "home-<device>"
        Then it should match the baseline
        
        Examples:
            | device  | width | height |
            | mobile  | 375   | 667    |
            | tablet  | 768   | 1024   |
            | desktop | 1920  | 1080   |
\`\`\`

**Step Definitions:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');
const { toMatchImageSnapshot } = require('jest-image-snapshot');

expect.extend({ toMatchImageSnapshot });

Given('I set viewport to {int}x{int}', async function(width, height) {
    await this.page.setViewportSize({ width, height });
});

When('I take a screenshot {string}', async function(name) {
    this.screenshot = await this.page.screenshot({ fullPage: true });
    this.screenshotName = name;
});

Then('it should match the baseline', function() {
    expect(this.screenshot).toMatchImageSnapshot({
        customSnapshotIdentifier: this.screenshotName,
        failureThreshold: 0.01,
        failureThresholdType: 'percent'
    });
});

When('I hover over the primary button', async function() {
    await this.page.hover('.btn-primary');
    await this.page.waitForTimeout(300); // Wait for animation
});
\`\`\`

**Percy Integration:**
\`\`\`javascript
const { percySnapshot } = require('@percy/playwright');

When('I capture visual snapshot {string}', async function(name) {
    await percySnapshot(this.page, name);
});
\`\`\``
        },
        {
            id: 26,
            question: "How do you implement domain-specific language (DSL) steps?",
            answer: `## Domain-Specific Language Steps

**E-commerce DSL:**
\`\`\`gherkin
Feature: Shopping Experience
    
    Scenario: Complete purchase
        Given I am a "premium" customer
        And my cart contains:
            | product          | quantity | price |
            | Wireless Mouse   | 2        | 25.99 |
            | USB-C Cable      | 3        | 12.99 |
        When I apply coupon "SAVE20"
        Then my discount should be "20%"
        And my total should be "approximately $91.94"
        
        When I checkout with "credit card"
        And I use shipping address "home"
        Then I should receive order confirmation
        And estimated delivery should be within "3-5 business days"
\`\`\`

**DSL Step Implementation:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');

// Customer types
const customerTypes = {
    premium: { discount: 0.1, freeShipping: true },
    regular: { discount: 0, freeShipping: false },
    new: { discount: 0.05, firstOrderBonus: true }
};

Given('I am a {string} customer', async function(type) {
    this.customer = customerTypes[type];
    await this.api.login(testUsers[type]);
});

// Shopping cart DSL
Given('my cart contains:', async function(dataTable) {
    this.cart = [];
    for (const item of dataTable.hashes()) {
        this.cart.push({
            product: item.product,
            quantity: parseInt(item.quantity),
            price: parseFloat(item.price)
        });
        await this.api.addToCart(item.product, item.quantity);
    }
});

// Natural language assertions
Then('my total should be {string}', async function(expression) {
    const total = await this.api.getCartTotal();
    
    if (expression.startsWith('approximately')) {
        const expected = parseFloat(expression.match(/\\$([\\d.]+)/)[1]);
        expect(total).toBeCloseTo(expected, 0);
    } else {
        const expected = parseFloat(expression.replace('$', ''));
        expect(total).toBe(expected);
    }
});

Then('estimated delivery should be within {string}', async function(timeframe) {
    const delivery = await this.api.getDeliveryEstimate();
    const [min, max] = timeframe.match(/\\d+/g).map(Number);
    
    expect(delivery.days).toBeGreaterThanOrEqual(min);
    expect(delivery.days).toBeLessThanOrEqual(max);
});
\`\`\``
        },
        {
            id: 27,
            question: "How do you implement BDD for mobile testing?",
            answer: `## BDD Mobile Testing

**Feature File:**
\`\`\`gherkin
@mobile
Feature: Mobile App Login
    
    Background:
        Given the app is installed
        And I launch the app
    
    @android @ios
    Scenario: Biometric login
        Given I have biometric authentication enabled
        When I tap "Login with Biometric"
        And I authenticate with fingerprint
        Then I should be on the home screen
    
    @android
    Scenario: Android back button
        Given I am on the settings screen
        When I press the Android back button
        Then I should return to the previous screen
    
    @ios
    Scenario: iOS swipe gesture
        Given I am on the photo gallery
        When I swipe left on a photo
        Then I should see the next photo
\`\`\`

**Appium Integration:**
\`\`\`javascript
const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const webdriver = require('webdriverio');

Before({ tags: '@android' }, async function() {
    this.driver = await webdriver.remote({
        capabilities: {
            platformName: 'Android',
            automationName: 'UiAutomator2',
            app: './app-debug.apk'
        }
    });
});

Before({ tags: '@ios' }, async function() {
    this.driver = await webdriver.remote({
        capabilities: {
            platformName: 'iOS',
            automationName: 'XCUITest',
            app: './app.ipa'
        }
    });
});

When('I tap {string}', async function(buttonText) {
    const element = await this.driver.$(\`~\${buttonText}\`);
    await element.click();
});

When('I swipe left on a photo', async function() {
    const photo = await this.driver.$('~current-photo');
    await photo.touchAction([
        { action: 'press', x: 300, y: 500 },
        { action: 'moveTo', x: 50, y: 500 },
        { action: 'release' }
    ]);
});

When('I press the Android back button', async function() {
    await this.driver.back();
});
\`\`\``
        },
        {
            id: 28,
            question: "How do you implement BDD for performance testing?",
            answer: `## BDD Performance Testing

**Feature File:**
\`\`\`gherkin
@performance
Feature: Performance Requirements
    
    Scenario: Homepage load time
        Given I am on the home page
        Then the page should load within 3 seconds
        And the Largest Contentful Paint should be under 2.5 seconds
        And the First Input Delay should be under 100 milliseconds
        And the Cumulative Layout Shift should be under 0.1
    
    Scenario: API response time
        When I send 100 concurrent requests to "/api/products"
        Then 95% of responses should complete within 200ms
        And no request should exceed 1 second
        
    Scenario: Database query performance
        Given the database has 1 million records
        When I search for "test query"
        Then the query should complete within 100ms
\`\`\`

**Step Definitions:**
\`\`\`javascript
const { Given, When, Then } = require('@cucumber/cucumber');

Then('the page should load within {int} seconds', async function(seconds) {
    const metrics = await this.page.evaluate(() => 
        JSON.stringify(performance.getEntriesByType('navigation')[0])
    );
    const { loadEventEnd, startTime } = JSON.parse(metrics);
    const loadTime = loadEventEnd - startTime;
    
    expect(loadTime).toBeLessThan(seconds * 1000);
});

Then('the Largest Contentful Paint should be under {float} seconds', async function(seconds) {
    const lcp = await this.page.evaluate(() => {
        return new Promise(resolve => {
            new PerformanceObserver((list) => {
                const entries = list.getEntries();
                resolve(entries[entries.length - 1].startTime);
            }).observe({ entryTypes: ['largest-contentful-paint'] });
        });
    });
    
    expect(lcp).toBeLessThan(seconds * 1000);
});

When('I send {int} concurrent requests to {string}', async function(count, endpoint) {
    const start = Date.now();
    const promises = Array(count).fill().map(() => 
        fetch(endpoint).then(res => ({ time: Date.now() - start, status: res.status }))
    );
    
    this.responses = await Promise.all(promises);
});

Then('{int}% of responses should complete within {int}ms', function(percentile, ms) {
    const sorted = this.responses.map(r => r.time).sort((a, b) => a - b);
    const index = Math.floor((percentile / 100) * sorted.length);
    const p95 = sorted[index];
    
    expect(p95).toBeLessThan(ms);
});
\`\`\``
        },
        {
            id: 29,
            question: "How do you implement BDD for security testing?",
            answer: `## BDD Security Testing

**Feature File:**
\`\`\`gherkin
@security
Feature: Security Requirements
    
    Scenario: SQL Injection Prevention
        Given I am on the login page
        When I enter "admin'--" as username
        And I enter "password" as password
        And I submit the form
        Then I should see "Invalid credentials"
        And no database error should be exposed
    
    Scenario: XSS Prevention
        Given I am on the comment form
        When I submit "<script>alert('xss')</script>" as comment
        Then the comment should be sanitized
        And no script tags should be rendered
    
    Scenario: Authentication Security
        Given I have made 5 failed login attempts
        When I try to login again
        Then my account should be temporarily locked
        And I should see "Account locked. Try again in 15 minutes"
    
    Scenario: Secure Headers
        When I request any page
        Then the response should include security headers:
            | header                    | value                          |
            | X-Content-Type-Options    | nosniff                        |
            | X-Frame-Options           | DENY                           |
            | Strict-Transport-Security | max-age=31536000               |
            | Content-Security-Policy   | default-src 'self'             |
\`\`\`

**Step Definitions:**
\`\`\`javascript
const { When, Then } = require('@cucumber/cucumber');

Then('no database error should be exposed', async function() {
    const body = await this.page.textContent('body');
    
    const dbErrors = [
        'SQL syntax',
        'mysql_',
        'ORA-',
        'PostgreSQL',
        'sqlite'
    ];
    
    for (const error of dbErrors) {
        expect(body).not.toContain(error);
    }
});

Then('no script tags should be rendered', async function() {
    const scripts = await this.page.$$('script:not([src])');
    for (const script of scripts) {
        const content = await script.textContent();
        expect(content).not.toContain('alert');
    }
});

Then('the response should include security headers:', async function(dataTable) {
    const response = await this.page.goto('/');
    const headers = response.headers();
    
    for (const row of dataTable.hashes()) {
        expect(headers[row.header.toLowerCase()]).toContain(row.value);
    }
});

// OWASP ZAP integration
When('I scan the application for vulnerabilities', async function() {
    const { ZapClient } = require('zaproxy');
    const zap = new ZapClient({ apiKey: process.env.ZAP_API_KEY });
    
    await zap.spider.scan(this.appUrl);
    await zap.ascan.scan(this.appUrl);
    
    this.alerts = await zap.core.alerts();
});
\`\`\``
        },
        {
            id: 30,
            question: "How do you implement living documentation with BDD?",
            answer: `## Living Documentation

**Pickles Documentation Generator:**
\`\`\`bash
npm install -g pickles-js
pickles --feature-directory=./features --output-directory=./docs
\`\`\`

**Custom Documentation Generator:**
\`\`\`javascript
// generate-docs.js
const fs = require('fs');
const Gherkin = require('@cucumber/gherkin');
const Messages = require('@cucumber/messages');

const uuidFn = Messages.IdGenerator.uuid();
const builder = new Gherkin.AstBuilder(uuidFn);
const matcher = new Gherkin.GherkinClassicTokenMatcher();
const parser = new Gherkin.Parser(builder, matcher);

function generateDocs(featureDir) {
    const docs = [];
    
    for (const file of fs.readdirSync(featureDir)) {
        if (file.endsWith('.feature')) {
            const content = fs.readFileSync(\`\${featureDir}/\${file}\`, 'utf-8');
            const gherkinDocument = parser.parse(content);
            
            docs.push({
                name: gherkinDocument.feature.name,
                description: gherkinDocument.feature.description,
                scenarios: gherkinDocument.feature.children.map(child => ({
                    name: child.scenario.name,
                    steps: child.scenario.steps.map(s => \`\${s.keyword}\${s.text}\`)
                }))
            });
        }
    }
    
    return docs;
}

// Generate markdown
function toMarkdown(docs) {
    let md = '# Feature Documentation\\n\\n';
    
    for (const feature of docs) {
        md += \`## \${feature.name}\\n\\n\`;
        md += \`\${feature.description}\\n\\n\`;
        
        for (const scenario of feature.scenarios) {
            md += \`### \${scenario.name}\\n\\n\`;
            md += scenario.steps.map(s => \`- \${s}\`).join('\\n');
            md += '\\n\\n';
        }
    }
    
    return md;
}
\`\`\`

**Serenity BDD Integration:**
\`\`\`javascript
// Generates rich living documentation
const serenity = require('@serenity-js/core');
const { Actors } = require('./actors');

// Automatically generates reports with:
// - Feature documentation
// - Test results
// - Screenshots
// - Requirements coverage
// - Trends over time
\`\`\`

**Documentation CI Pipeline:**
\`\`\`yaml
name: Generate Docs
on: [push]

jobs:
  docs:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Generate living docs
        run: npm run generate:docs
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./docs
\`\`\``
        }
    ]
};

module.exports = bddQuestions;
