const jestQuestions = {
    easy: [
        {
            id: 1,
            question: "What is Jest and why use it for testing?",
            answer: `## What is Jest?

Jest is a JavaScript testing framework developed by Facebook.

**Key Features:**
- Zero config for most projects
- Snapshot testing
- Built-in code coverage
- Mocking capabilities
- Parallel test execution
- Watch mode

**Installation:**
\`\`\`bash
npm install --save-dev jest
\`\`\`

**Basic Test:**
\`\`\`javascript
// sum.js
function sum(a, b) {
    return a + b;
}
module.exports = sum;

// sum.test.js
const sum = require('./sum');

test('adds 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3);
});
\`\`\`

**Run Tests:**
\`\`\`bash
npx jest
# or
npm test
\`\`\`

**Why Jest:**
- All-in-one solution
- Great developer experience
- Fast execution
- Excellent documentation
- Large community`
        },
        {
            id: 2,
            question: "What are the common Jest matchers?",
            answer: `## Jest Matchers

**Equality:**
\`\`\`javascript
expect(value).toBe(exact);         // Strict equality (===)
expect(value).toEqual(object);     // Deep equality
expect(value).toStrictEqual(obj);  // Deep + type checking
\`\`\`

**Truthiness:**
\`\`\`javascript
expect(value).toBeNull();
expect(value).toBeUndefined();
expect(value).toBeDefined();
expect(value).toBeTruthy();
expect(value).toBeFalsy();
\`\`\`

**Numbers:**
\`\`\`javascript
expect(value).toBeGreaterThan(3);
expect(value).toBeGreaterThanOrEqual(3);
expect(value).toBeLessThan(5);
expect(value).toBeLessThanOrEqual(5);
expect(0.1 + 0.2).toBeCloseTo(0.3);  // Floating point
\`\`\`

**Strings:**
\`\`\`javascript
expect('team').toMatch(/ea/);
expect('team').toContain('ea');
\`\`\`

**Arrays:**
\`\`\`javascript
expect(['a', 'b']).toContain('a');
expect([1, 2]).toHaveLength(2);
\`\`\`

**Objects:**
\`\`\`javascript
expect(obj).toHaveProperty('name');
expect(obj).toMatchObject({ name: 'John' });
\`\`\`

**Exceptions:**
\`\`\`javascript
expect(() => throw new Error()).toThrow();
expect(() => throw new Error('fail')).toThrow('fail');
\`\`\`

**Negation:**
\`\`\`javascript
expect(value).not.toBe(other);
\`\`\``
        },
        {
            id: 3,
            question: "How do you organize tests with describe and it/test?",
            answer: `## Test Organization

**Basic Structure:**
\`\`\`javascript
describe('Calculator', () => {
    describe('add', () => {
        test('adds positive numbers', () => {
            expect(add(1, 2)).toBe(3);
        });
        
        test('adds negative numbers', () => {
            expect(add(-1, -2)).toBe(-3);
        });
        
        it('handles zero', () => {  // 'it' is alias for 'test'
            expect(add(0, 5)).toBe(5);
        });
    });
    
    describe('subtract', () => {
        test('subtracts numbers', () => {
            expect(subtract(5, 3)).toBe(2);
        });
    });
});
\`\`\`

**Setup and Teardown:**
\`\`\`javascript
describe('UserService', () => {
    let service;
    
    beforeAll(() => {
        // Run once before all tests
        initializeDatabase();
    });
    
    afterAll(() => {
        // Run once after all tests
        closeDatabase();
    });
    
    beforeEach(() => {
        // Run before each test
        service = new UserService();
    });
    
    afterEach(() => {
        // Run after each test
        service.cleanup();
    });
    
    test('creates user', () => {
        // Uses fresh service instance
    });
});
\`\`\`

**Skip and Focus:**
\`\`\`javascript
test.skip('skipped test', () => {});
test.only('only this runs', () => {});
describe.skip('skipped suite', () => {});
\`\`\``
        },
        {
            id: 4,
            question: "How do you test asynchronous code in Jest?",
            answer: `## Testing Async Code

**Callbacks (done):**
\`\`\`javascript
test('callback test', (done) => {
    fetchData((data) => {
        expect(data).toBe('data');
        done();
    });
});
\`\`\`

**Promises (return):**
\`\`\`javascript
test('promise test', () => {
    return fetchData().then(data => {
        expect(data).toBe('data');
    });
});
\`\`\`

**Async/Await:**
\`\`\`javascript
test('async/await test', async () => {
    const data = await fetchData();
    expect(data).toBe('data');
});
\`\`\`

**Resolves/Rejects:**
\`\`\`javascript
test('resolves', () => {
    return expect(fetchData()).resolves.toBe('data');
});

test('rejects', () => {
    return expect(fetchBadData()).rejects.toThrow('error');
});

// With async/await
test('resolves async', async () => {
    await expect(fetchData()).resolves.toBe('data');
});
\`\`\`

**Error Handling:**
\`\`\`javascript
test('throws error', async () => {
    expect.assertions(1);  // Verify assertion was called
    
    try {
        await fetchBadData();
    } catch (e) {
        expect(e.message).toBe('error');
    }
});
\`\`\``
        },
        {
            id: 5,
            question: "What is mocking in Jest?",
            answer: `## Jest Mocking

**Mock Functions:**
\`\`\`javascript
const mockFn = jest.fn();

// Call mock
mockFn('arg1', 'arg2');

// Assertions
expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
expect(mockFn).toHaveBeenCalledTimes(1);
\`\`\`

**Return Values:**
\`\`\`javascript
const mock = jest.fn();

// Single return
mock.mockReturnValue(42);

// Return once
mock.mockReturnValueOnce(1);
mock.mockReturnValueOnce(2);
mock(); // 1
mock(); // 2
mock(); // undefined

// Resolve promise
mock.mockResolvedValue({ data: 'test' });
mock.mockRejectedValue(new Error('fail'));
\`\`\`

**Implementation:**
\`\`\`javascript
const mock = jest.fn((x) => x * 2);
mock(5); // 10

// Or
mock.mockImplementation((x) => x + 1);
\`\`\`

**Mock Properties:**
\`\`\`javascript
const mock = jest.fn();
mock('a');
mock('b');

mock.mock.calls;        // [['a'], ['b']]
mock.mock.results;      // [{ value: undefined }, ...]
mock.mock.lastCall;     // ['b']
\`\`\`

**Clear/Reset:**
\`\`\`javascript
mock.mockClear();  // Clear calls
mock.mockReset();  // Clear + reset return values
mock.mockRestore(); // Restore original (for spies)
\`\`\``
        },
        {
            id: 6,
            question: "How do you mock modules in Jest?",
            answer: `## Module Mocking

**Auto-mock:**
\`\`\`javascript
// Jest automatically mocks all exports
jest.mock('./myModule');

const myModule = require('./myModule');
myModule.someFunction(); // Returns undefined
\`\`\`

**Manual Mock:**
\`\`\`javascript
jest.mock('./api', () => ({
    fetchUser: jest.fn(() => Promise.resolve({ name: 'Test' })),
    saveUser: jest.fn(() => Promise.resolve(true))
}));

const { fetchUser } = require('./api');
const user = await fetchUser();
expect(user.name).toBe('Test');
\`\`\`

**Partial Mock:**
\`\`\`javascript
jest.mock('./utils', () => ({
    ...jest.requireActual('./utils'),  // Keep original
    formatDate: jest.fn(() => '2024-01-01')  // Override one
}));
\`\`\`

**ES Modules:**
\`\`\`javascript
// __mocks__/axios.js  (manual mock file)
export default {
    get: jest.fn(() => Promise.resolve({ data: {} }))
};

// In test
import axios from 'axios';
jest.mock('axios');

axios.get.mockResolvedValue({ data: { id: 1 } });
\`\`\`

**Mock File Location:**
\`\`\`
├── __mocks__/
│   └── axios.js      // Mock for node_modules
├── src/
│   ├── __mocks__/
│   │   └── api.js    // Mock for local module
│   └── api.js
\`\`\``
        },
        {
            id: 7,
            question: "What are Jest spies?",
            answer: `## Jest Spies

Spies track calls to existing functions without changing behavior.

**spyOn:**
\`\`\`javascript
const obj = {
    method: (x) => x * 2
};

const spy = jest.spyOn(obj, 'method');

obj.method(5); // Still returns 10

expect(spy).toHaveBeenCalled();
expect(spy).toHaveBeenCalledWith(5);
expect(spy).toHaveReturnedWith(10);
\`\`\`

**Override Implementation:**
\`\`\`javascript
const spy = jest.spyOn(obj, 'method');
spy.mockImplementation((x) => x + 1);

obj.method(5); // Now returns 6

// Restore original
spy.mockRestore();
\`\`\`

**Spy on Module:**
\`\`\`javascript
import * as utils from './utils';

const spy = jest.spyOn(utils, 'formatDate');
spy.mockReturnValue('2024-01-01');

utils.formatDate(); // '2024-01-01'

spy.mockRestore();
\`\`\`

**Common Use Cases:**
\`\`\`javascript
// Spy on console
const consoleSpy = jest.spyOn(console, 'log');
myFunction();
expect(consoleSpy).toHaveBeenCalledWith('message');
consoleSpy.mockRestore();

// Spy on Date
jest.spyOn(Date, 'now').mockReturnValue(1234567890);

// Spy on Math.random
jest.spyOn(Math, 'random').mockReturnValue(0.5);
\`\`\``
        },
        {
            id: 8,
            question: "What is snapshot testing?",
            answer: `## Snapshot Testing

Snapshots capture output and compare against future runs.

**Basic Snapshot:**
\`\`\`javascript
test('renders correctly', () => {
    const tree = renderer.create(<Button>Click</Button>).toJSON();
    expect(tree).toMatchSnapshot();
});
\`\`\`

**Inline Snapshot:**
\`\`\`javascript
test('inline snapshot', () => {
    expect({ name: 'John', age: 30 }).toMatchInlineSnapshot(\`
        Object {
            "age": 30,
            "name": "John",
        }
    \`);
});
\`\`\`

**Property Matchers:**
\`\`\`javascript
test('with dynamic values', () => {
    const user = {
        id: Math.random(),
        name: 'John',
        createdAt: new Date()
    };
    
    expect(user).toMatchSnapshot({
        id: expect.any(Number),
        createdAt: expect.any(Date)
    });
});
\`\`\`

**Update Snapshots:**
\`\`\`bash
jest --updateSnapshot
jest -u
\`\`\`

**Best Practices:**
- Commit snapshot files
- Keep snapshots small
- Review snapshot changes
- Use inline for small outputs
- Don't snapshot volatile data`
        },
        {
            id: 9,
            question: "How do you run Jest in watch mode?",
            answer: `## Jest Watch Mode

**Start Watch Mode:**
\`\`\`bash
jest --watch     # Watch files changed since last commit
jest --watchAll  # Watch all files
\`\`\`

**Watch Commands:**
\`\`\`
Watch Usage:
 › Press p to filter by filename regex
 › Press t to filter by test name regex
 › Press q to quit watch mode
 › Press Enter to run all tests
 › Press f to run only failed tests
 › Press o to only run tests related to changed files
 › Press u to update failing snapshots
\`\`\`

**package.json Scripts:**
\`\`\`json
{
    "scripts": {
        "test": "jest",
        "test:watch": "jest --watch",
        "test:coverage": "jest --coverage"
    }
}
\`\`\`

**Filter Tests:**
\`\`\`bash
# Run specific file
jest user.test.js

# Run tests matching pattern
jest --testPathPattern="user"
jest -t "should create user"

# Run changed files only
jest --onlyChanged
jest -o
\`\`\`

**Configuration:**
\`\`\`javascript
// jest.config.js
module.exports = {
    watchPlugins: [
        'jest-watch-typeahead/filename',
        'jest-watch-typeahead/testname'
    ]
};
\`\`\``
        },
        {
            id: 10,
            question: "How do you check code coverage with Jest?",
            answer: `## Code Coverage

**Run with Coverage:**
\`\`\`bash
jest --coverage
\`\`\`

**Coverage Report:**
\`\`\`
----------|---------|----------|---------|---------|
File      | % Stmts | % Branch | % Funcs | % Lines |
----------|---------|----------|---------|---------|
All files |   85.71 |    66.67 |     100 |   85.71 |
 sum.js   |     100 |      100 |     100 |     100 |
 utils.js |   71.43 |    33.33 |     100 |   71.43 |
----------|---------|----------|---------|---------|
\`\`\`

**Configuration:**
\`\`\`javascript
// jest.config.js
module.exports = {
    collectCoverage: true,
    coverageDirectory: 'coverage',
    collectCoverageFrom: [
        'src/**/*.{js,jsx}',
        '!src/index.js',
        '!src/**/*.test.js'
    ],
    coverageThreshold: {
        global: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80
        },
        './src/critical/': {
            lines: 100
        }
    },
    coverageReporters: ['text', 'lcov', 'html']
};
\`\`\`

**Coverage Types:**
- **Statements**: Lines of code executed
- **Branches**: if/else, ternary paths
- **Functions**: Functions called
- **Lines**: Lines covered

**View HTML Report:**
\`\`\`bash
open coverage/lcov-report/index.html
\`\`\``
        }
    ],
    medium: [
        {
            id: 11,
            question: "How do you test React components with Jest and React Testing Library?",
            answer: `## Testing React Components

**Setup:**
\`\`\`bash
npm install --save-dev @testing-library/react @testing-library/jest-dom
\`\`\`

**Basic Component Test:**
\`\`\`javascript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

test('renders counter', () => {
    render(<Counter />);
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
});

test('increments counter', async () => {
    render(<Counter />);
    const button = screen.getByRole('button', { name: /increment/i });
    
    await userEvent.click(button);
    
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
\`\`\`

**Queries:**
\`\`\`javascript
// By text
screen.getByText('Hello');
screen.queryByText('Maybe'); // null if not found
screen.findByText('Async');  // async, waits

// By role
screen.getByRole('button');
screen.getByRole('heading', { level: 2 });

// By label
screen.getByLabelText('Username');

// By placeholder
screen.getByPlaceholderText('Enter name');

// By test ID
screen.getByTestId('submit-button');
\`\`\`

**User Events:**
\`\`\`javascript
const user = userEvent.setup();

await user.click(button);
await user.type(input, 'hello');
await user.clear(input);
await user.selectOptions(select, 'option1');
await user.hover(element);
\`\`\``
        },
        {
            id: 12,
            question: "How do you test asynchronous React components?",
            answer: `## Testing Async Components

**waitFor:**
\`\`\`javascript
import { render, screen, waitFor } from '@testing-library/react';

test('loads data', async () => {
    render(<DataComponent />);
    
    // Wait for element to appear
    await waitFor(() => {
        expect(screen.getByText('Data loaded')).toBeInTheDocument();
    });
});
\`\`\`

**findBy Queries:**
\`\`\`javascript
test('findBy waits automatically', async () => {
    render(<AsyncComponent />);
    
    // findBy returns a promise
    const element = await screen.findByText('Loaded');
    expect(element).toBeInTheDocument();
});
\`\`\`

**Mock API Calls:**
\`\`\`javascript
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
    rest.get('/api/user', (req, res, ctx) => {
        return res(ctx.json({ name: 'John' }));
    })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('fetches user data', async () => {
    render(<UserProfile />);
    
    expect(await screen.findByText('John')).toBeInTheDocument();
});
\`\`\`

**Testing Loading States:**
\`\`\`javascript
test('shows loading then data', async () => {
    render(<DataComponent />);
    
    // Initially loading
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    
    // Wait for data
    await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });
    
    expect(screen.getByText('Data loaded')).toBeInTheDocument();
});
\`\`\``
        },
        {
            id: 13,
            question: "How do you mock timers in Jest?",
            answer: `## Timer Mocks

**Enable Fake Timers:**
\`\`\`javascript
beforeEach(() => {
    jest.useFakeTimers();
});

afterEach(() => {
    jest.useRealTimers();
});
\`\`\`

**Advance Timers:**
\`\`\`javascript
test('setTimeout', () => {
    const callback = jest.fn();
    setTimeout(callback, 1000);
    
    expect(callback).not.toHaveBeenCalled();
    
    // Advance time by 1 second
    jest.advanceTimersByTime(1000);
    
    expect(callback).toHaveBeenCalled();
});
\`\`\`

**Run All Timers:**
\`\`\`javascript
test('runAllTimers', () => {
    const callback = jest.fn();
    setTimeout(callback, 5000);
    setInterval(callback, 1000);
    
    jest.runAllTimers();
    // All timers executed
});
\`\`\`

**Run Pending Timers:**
\`\`\`javascript
test('runOnlyPendingTimers', () => {
    const callback = jest.fn();
    setTimeout(() => {
        callback();
        setTimeout(callback, 1000); // Nested
    }, 1000);
    
    jest.runOnlyPendingTimers();
    expect(callback).toHaveBeenCalledTimes(1);
});
\`\`\`

**Modern Fake Timers:**
\`\`\`javascript
jest.useFakeTimers({ legacyFakeTimers: false });

// Advances timers and flushes promises
await jest.advanceTimersByTimeAsync(1000);

// Run all timers and promises
await jest.runAllTimersAsync();
\`\`\``
        },
        {
            id: 14,
            question: "How do you test error boundaries and error handling?",
            answer: `## Testing Errors

**Testing thrown errors:**
\`\`\`javascript
function divide(a, b) {
    if (b === 0) throw new Error('Cannot divide by zero');
    return a / b;
}

test('throws on divide by zero', () => {
    expect(() => divide(1, 0)).toThrow();
    expect(() => divide(1, 0)).toThrow('Cannot divide by zero');
    expect(() => divide(1, 0)).toThrow(/divide by zero/);
});
\`\`\`

**Async Error Testing:**
\`\`\`javascript
async function fetchData() {
    throw new Error('Network error');
}

test('rejects with error', async () => {
    await expect(fetchData()).rejects.toThrow('Network error');
});
\`\`\`

**React Error Boundary:**
\`\`\`javascript
import { render, screen } from '@testing-library/react';

const ThrowError = () => {
    throw new Error('Test error');
};

test('error boundary catches errors', () => {
    // Suppress console.error for this test
    const spy = jest.spyOn(console, 'error');
    spy.mockImplementation(() => {});
    
    render(
        <ErrorBoundary fallback={<div>Error occurred</div>}>
            <ThrowError />
        </ErrorBoundary>
    );
    
    expect(screen.getByText('Error occurred')).toBeInTheDocument();
    
    spy.mockRestore();
});
\`\`\`

**Console Error Handling:**
\`\`\`javascript
test('logs error', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    
    logError('Something went wrong');
    
    expect(consoleSpy).toHaveBeenCalledWith('Something went wrong');
    
    consoleSpy.mockRestore();
});
\`\`\``
        },
        {
            id: 15,
            question: "How do you test hooks with Jest?",
            answer: `## Testing Custom Hooks

**Using renderHook:**
\`\`\`javascript
import { renderHook, act } from '@testing-library/react';
import useCounter from './useCounter';

test('useCounter increments', () => {
    const { result } = renderHook(() => useCounter());
    
    expect(result.current.count).toBe(0);
    
    act(() => {
        result.current.increment();
    });
    
    expect(result.current.count).toBe(1);
});
\`\`\`

**With Initial Props:**
\`\`\`javascript
test('useCounter with initial value', () => {
    const { result } = renderHook(
        ({ initial }) => useCounter(initial),
        { initialProps: { initial: 10 } }
    );
    
    expect(result.current.count).toBe(10);
});
\`\`\`

**Rerender with New Props:**
\`\`\`javascript
test('rerender hook', () => {
    const { result, rerender } = renderHook(
        ({ value }) => useDouble(value),
        { initialProps: { value: 5 } }
    );
    
    expect(result.current).toBe(10);
    
    rerender({ value: 10 });
    
    expect(result.current).toBe(20);
});
\`\`\`

**Async Hooks:**
\`\`\`javascript
test('async hook', async () => {
    const { result } = renderHook(() => useFetchUser());
    
    // Initial state
    expect(result.current.loading).toBe(true);
    
    // Wait for async operation
    await waitFor(() => {
        expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.user).toEqual({ name: 'John' });
});
\`\`\``
        },
        {
            id: 16,
            question: "How do you test Redux connected components?",
            answer: `## Testing Redux Components

**Custom Render with Provider:**
\`\`\`javascript
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

function renderWithRedux(
    ui,
    {
        preloadedState = {},
        store = configureStore({
            reducer: rootReducer,
            preloadedState
        }),
        ...renderOptions
    } = {}
) {
    function Wrapper({ children }) {
        return <Provider store={store}>{children}</Provider>;
    }
    return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}
\`\`\`

**Testing Component:**
\`\`\`javascript
test('displays counter value', () => {
    renderWithRedux(<Counter />, {
        preloadedState: { counter: { value: 5 } }
    });
    
    expect(screen.getByText('Count: 5')).toBeInTheDocument();
});

test('dispatches increment', async () => {
    const { store } = renderWithRedux(<Counter />);
    
    await userEvent.click(screen.getByText('Increment'));
    
    expect(store.getState().counter.value).toBe(1);
});
\`\`\`

**Testing Selectors:**
\`\`\`javascript
import { selectFilteredTodos } from './selectors';

test('selectFilteredTodos', () => {
    const state = {
        todos: [
            { id: 1, completed: true },
            { id: 2, completed: false }
        ],
        filter: 'completed'
    };
    
    expect(selectFilteredTodos(state)).toEqual([
        { id: 1, completed: true }
    ]);
});
\`\`\`

**Testing Thunks:**
\`\`\`javascript
test('fetchUser thunk', async () => {
    const store = configureStore({ reducer: rootReducer });
    
    await store.dispatch(fetchUser(1));
    
    expect(store.getState().user).toEqual({ id: 1, name: 'John' });
});
\`\`\``
        },
        {
            id: 17,
            question: "How do you use jest.mock for ES6 classes?",
            answer: `## Mocking ES6 Classes

**Auto Mock:**
\`\`\`javascript
// UserService.js
class UserService {
    getUser(id) { /* API call */ }
    saveUser(user) { /* API call */ }
}

// Test file
jest.mock('./UserService');
const UserService = require('./UserService');

test('auto-mocked class', () => {
    const service = new UserService();
    service.getUser.mockResolvedValue({ id: 1, name: 'John' });
    
    // All methods are jest.fn() by default
});
\`\`\`

**Manual Mock:**
\`\`\`javascript
jest.mock('./UserService', () => {
    return jest.fn().mockImplementation(() => ({
        getUser: jest.fn().mockResolvedValue({ id: 1 }),
        saveUser: jest.fn().mockResolvedValue(true)
    }));
});
\`\`\`

**Mock Specific Methods:**
\`\`\`javascript
import UserService from './UserService';

jest.mock('./UserService');

beforeEach(() => {
    UserService.mockClear();
    UserService.prototype.getUser = jest.fn()
        .mockResolvedValue({ id: 1, name: 'John' });
});
\`\`\`

**Mock with Factory:**
\`\`\`javascript
const mockGetUser = jest.fn();
const mockSaveUser = jest.fn();

jest.mock('./UserService', () => {
    return jest.fn().mockImplementation(() => ({
        getUser: mockGetUser,
        saveUser: mockSaveUser
    }));
});

// In test
mockGetUser.mockResolvedValue({ id: 1 });

const service = new UserService();
await service.getUser(1);

expect(mockGetUser).toHaveBeenCalledWith(1);
\`\`\``
        },
        {
            id: 18,
            question: "How do you test component interactions and forms?",
            answer: `## Testing Forms and Interactions

**Form Submission:**
\`\`\`javascript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('submits form with values', async () => {
    const handleSubmit = jest.fn();
    render(<LoginForm onSubmit={handleSubmit} />);
    
    const user = userEvent.setup();
    
    // Fill form
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    
    // Submit
    await user.click(screen.getByRole('button', { name: /submit/i }));
    
    expect(handleSubmit).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123'
    });
});
\`\`\`

**Select and Options:**
\`\`\`javascript
test('selects option', async () => {
    render(<SelectComponent />);
    const user = userEvent.setup();
    
    await user.selectOptions(
        screen.getByRole('combobox'),
        ['option1', 'option2']
    );
    
    expect(screen.getByRole('option', { name: 'Option 1' }).selected)
        .toBe(true);
});
\`\`\`

**Checkbox and Radio:**
\`\`\`javascript
test('toggles checkbox', async () => {
    render(<Settings />);
    const user = userEvent.setup();
    
    const checkbox = screen.getByRole('checkbox', { name: /agree/i });
    
    expect(checkbox).not.toBeChecked();
    
    await user.click(checkbox);
    
    expect(checkbox).toBeChecked();
});
\`\`\`

**Validation Testing:**
\`\`\`javascript
test('shows validation error', async () => {
    render(<EmailInput />);
    const user = userEvent.setup();
    
    const input = screen.getByRole('textbox');
    
    await user.type(input, 'invalid-email');
    await user.tab(); // Blur to trigger validation
    
    expect(screen.getByText('Invalid email')).toBeInTheDocument();
});
\`\`\``
        },
        {
            id: 19,
            question: "How do you configure Jest for different environments?",
            answer: `## Jest Configuration

**jest.config.js:**
\`\`\`javascript
module.exports = {
    // Test environment
    testEnvironment: 'jsdom',  // or 'node'
    
    // Setup files
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
    
    // Module paths
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '\\\\.(css|less|scss)$': 'identity-obj-proxy',
        '\\\\.(jpg|png|svg)$': '<rootDir>/__mocks__/fileMock.js'
    },
    
    // Transform
    transform: {
        '^.+\\\\.(js|jsx|ts|tsx)$': 'babel-jest'
    },
    
    // Ignore patterns
    testPathIgnorePatterns: ['/node_modules/', '/dist/'],
    transformIgnorePatterns: ['node_modules/(?!(pkg-to-transform)/)'],
    
    // Coverage
    collectCoverageFrom: ['src/**/*.{js,jsx}'],
    coverageThreshold: {
        global: { branches: 80, functions: 80, lines: 80 }
    },
    
    // Test matching
    testMatch: ['**/*.test.js', '**/*.spec.js'],
    
    // Reporters
    reporters: ['default', 'jest-junit']
};
\`\`\`

**Setup File (jest.setup.js):**
\`\`\`javascript
import '@testing-library/jest-dom';

// Global mocks
jest.mock('./analytics');

// Extend expect
expect.extend({
    toBeWithinRange(received, floor, ceiling) {
        const pass = received >= floor && received <= ceiling;
        return {
            pass,
            message: () => \`expected \${received} to be within \${floor}-\${ceiling}\`
        };
    }
});
\`\`\`

**Per-File Environment:**
\`\`\`javascript
/**
 * @jest-environment node
 */
test('server-side test', () => {
    // Runs in Node environment
});
\`\`\``
        },
        {
            id: 20,
            question: "How do you run tests in parallel and debug Jest tests?",
            answer: `## Parallel Testing and Debugging

**Parallel Execution:**
\`\`\`bash
# Default: Jest runs tests in parallel
jest

# Run serially (for debugging)
jest --runInBand

# Limit workers
jest --maxWorkers=2
jest --maxWorkers=50%  # 50% of CPUs
\`\`\`

**Debugging in VS Code:**
\`\`\`json
// .vscode/launch.json
{
    "type": "node",
    "request": "launch",
    "name": "Debug Jest Tests",
    "program": "\${workspaceFolder}/node_modules/jest/bin/jest",
    "args": ["--runInBand", "\${fileBasenameNoExtension}"],
    "console": "integratedTerminal",
    "internalConsoleOptions": "neverOpen"
}
\`\`\`

**Debug Single Test:**
\`\`\`javascript
test.only('debug this test', () => {
    debugger; // Breakpoint
    expect(1 + 1).toBe(2);
});
\`\`\`

**Using Node Inspector:**
\`\`\`bash
node --inspect-brk node_modules/.bin/jest --runInBand
\`\`\`

**Verbose Output:**
\`\`\`bash
jest --verbose

# Show individual test results
jest --testResultsProcessor="jest-junit"
\`\`\`

**Performance Profiling:**
\`\`\`bash
# Bail on first failure
jest --bail

# Find slow tests
jest --detectOpenHandles

# Cache info
jest --showConfig
jest --clearCache
\`\`\``
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you implement custom Jest matchers?",
            answer: `## Custom Jest Matchers

**Basic Custom Matcher:**
\`\`\`javascript
expect.extend({
    toBeWithinRange(received, floor, ceiling) {
        const pass = received >= floor && received <= ceiling;
        
        if (pass) {
            return {
                message: () =>
                    \`expected \${received} not to be within range \${floor} - \${ceiling}\`,
                pass: true
            };
        }
        
        return {
            message: () =>
                \`expected \${received} to be within range \${floor} - \${ceiling}\`,
            pass: false
        };
    }
});

// Usage
expect(100).toBeWithinRange(90, 110);
expect(101).not.toBeWithinRange(0, 100);
\`\`\`

**Async Matcher:**
\`\`\`javascript
expect.extend({
    async toBeValidUser(received) {
        const user = await fetchUser(received);
        const pass = user && user.isValid;
        
        return {
            pass,
            message: () => pass
                ? \`expected user \${received} not to be valid\`
                : \`expected user \${received} to be valid\`
        };
    }
});

// Usage
await expect(userId).toBeValidUser();
\`\`\`

**TypeScript Support:**
\`\`\`typescript
declare global {
    namespace jest {
        interface Matchers<R> {
            toBeWithinRange(floor: number, ceiling: number): R;
            toBeValidUser(): Promise<R>;
        }
    }
}

export {}; // Make this a module
\`\`\`

**Using this.utils:**
\`\`\`javascript
expect.extend({
    toContainObject(received, argument) {
        const { printReceived, printExpected, matcherHint } = this.utils;
        
        const pass = this.equals(
            received,
            expect.arrayContaining([expect.objectContaining(argument)])
        );
        
        return {
            pass,
            message: () => matcherHint(pass ? '.not.toContainObject' : '.toContainObject')
                + '\\n\\n'
                + \`Expected: \${pass ? 'not ' : ''}\${printExpected(argument)}\\n\`
                + \`Received: \${printReceived(received)}\`
        };
    }
});
\`\`\``
        },
        {
            id: 22,
            question: "How do you test WebSocket and Server-Sent Events?",
            answer: `## Testing WebSocket and SSE

**Mock WebSocket:**
\`\`\`javascript
class MockWebSocket {
    constructor(url) {
        this.url = url;
        this.readyState = WebSocket.CONNECTING;
        this.onopen = null;
        this.onmessage = null;
        this.onclose = null;
        this.onerror = null;
        
        setTimeout(() => {
            this.readyState = WebSocket.OPEN;
            this.onopen?.({});
        }, 0);
    }
    
    send(data) {
        this.lastMessage = data;
    }
    
    close() {
        this.readyState = WebSocket.CLOSED;
        this.onclose?.({});
    }
    
    // Test helper
    mockReceive(data) {
        this.onmessage?.({ data: JSON.stringify(data) });
    }
}

global.WebSocket = MockWebSocket;

// Test
test('handles WebSocket messages', async () => {
    const onMessage = jest.fn();
    const client = new WebSocketClient('/ws', onMessage);
    
    await new Promise(r => setTimeout(r, 10)); // Wait for connection
    
    client.ws.mockReceive({ type: 'update', data: 'test' });
    
    expect(onMessage).toHaveBeenCalledWith({ type: 'update', data: 'test' });
});
\`\`\`

**Mock Server-Sent Events:**
\`\`\`javascript
class MockEventSource {
    constructor(url) {
        this.url = url;
        this.readyState = EventSource.CONNECTING;
        setTimeout(() => {
            this.readyState = EventSource.OPEN;
            this.onopen?.({});
        }, 0);
    }
    
    close() {
        this.readyState = EventSource.CLOSED;
    }
    
    mockEvent(event) {
        this.onmessage?.({ data: JSON.stringify(event) });
    }
    
    mockError(error) {
        this.onerror?.(error);
    }
}

global.EventSource = MockEventSource;

// Test
test('handles SSE events', async () => {
    render(<RealTimeComponent />);
    
    const eventSource = EventSource.mock.instances[0];
    
    act(() => {
        eventSource.mockEvent({ message: 'Hello' });
    });
    
    expect(screen.getByText('Hello')).toBeInTheDocument();
});
\`\`\``
        },
        {
            id: 23,
            question: "How do you test performance and memory leaks?",
            answer: `## Performance and Memory Testing

**Performance Benchmarks:**
\`\`\`javascript
test('function performance', () => {
    const start = performance.now();
    
    for (let i = 0; i < 10000; i++) {
        myFunction();
    }
    
    const duration = performance.now() - start;
    
    expect(duration).toBeLessThan(1000); // Less than 1 second
});
\`\`\`

**Memory Usage:**
\`\`\`javascript
test('memory usage', () => {
    const before = process.memoryUsage().heapUsed;
    
    // Create objects
    const results = [];
    for (let i = 0; i < 10000; i++) {
        results.push(createObject());
    }
    
    const after = process.memoryUsage().heapUsed;
    const used = (after - before) / 1024 / 1024;
    
    expect(used).toBeLessThan(50); // Less than 50MB
    
    // Allow garbage collection
    results.length = 0;
});
\`\`\`

**Detecting Memory Leaks:**
\`\`\`javascript
import { render, cleanup } from '@testing-library/react';

test('no memory leaks on unmount', () => {
    const initialHeap = process.memoryUsage().heapUsed;
    
    for (let i = 0; i < 100; i++) {
        const { unmount } = render(<HeavyComponent />);
        unmount();
    }
    
    // Force GC (Node with --expose-gc flag)
    if (global.gc) global.gc();
    
    const finalHeap = process.memoryUsage().heapUsed;
    const growth = (finalHeap - initialHeap) / 1024 / 1024;
    
    expect(growth).toBeLessThan(10); // Less than 10MB growth
});
\`\`\`

**Timer Leak Detection:**
\`\`\`javascript
jest.useFakeTimers();

test('cleans up timers', () => {
    const { unmount } = render(<PollingComponent />);
    
    expect(jest.getTimerCount()).toBeGreaterThan(0);
    
    unmount();
    
    expect(jest.getTimerCount()).toBe(0);
});
\`\`\``
        },
        {
            id: 24,
            question: "How do you implement test factories and fixtures?",
            answer: `## Test Factories and Fixtures

**Factory Function:**
\`\`\`javascript
// factories/user.js
let idCounter = 1;

function createUser(overrides = {}) {
    return {
        id: idCounter++,
        email: \`user\${idCounter}@example.com\`,
        name: 'Test User',
        role: 'user',
        createdAt: new Date().toISOString(),
        ...overrides
    };
}

function createAdmin(overrides = {}) {
    return createUser({
        role: 'admin',
        permissions: ['read', 'write', 'delete'],
        ...overrides
    });
}

// Usage
test('user test', () => {
    const user = createUser({ name: 'John' });
    const admin = createAdmin();
});
\`\`\`

**Factory with Builder Pattern:**
\`\`\`javascript
class UserBuilder {
    constructor() {
        this.user = {
            id: Math.random().toString(36),
            email: 'default@example.com',
            name: 'Default User',
            active: true
        };
    }
    
    withEmail(email) {
        this.user.email = email;
        return this;
    }
    
    withName(name) {
        this.user.name = name;
        return this;
    }
    
    inactive() {
        this.user.active = false;
        return this;
    }
    
    build() {
        return { ...this.user };
    }
}

// Usage
const user = new UserBuilder()
    .withEmail('john@test.com')
    .withName('John')
    .inactive()
    .build();
\`\`\`

**Fixtures:**
\`\`\`javascript
// fixtures/products.js
export const singleProduct = {
    id: 1,
    name: 'Test Product',
    price: 99.99
};

export const productList = [
    { id: 1, name: 'Product 1', price: 10 },
    { id: 2, name: 'Product 2', price: 20 },
    { id: 3, name: 'Product 3', price: 30 }
];

// test
import { productList } from '../fixtures/products';

test('renders products', () => {
    render(<ProductList products={productList} />);
});
\`\`\``
        },
        {
            id: 25,
            question: "How do you test internationalization (i18n)?",
            answer: `## Testing Internationalization

**Mock i18n Provider:**
\`\`\`javascript
import { I18nextProvider } from 'react-i18next';
import i18n from 'i18next';

const i18nForTests = i18n.createInstance({
    lng: 'en',
    fallbackLng: 'en',
    resources: {
        en: {
            translation: {
                greeting: 'Hello',
                welcome: 'Welcome, {{name}}'
            }
        },
        es: {
            translation: {
                greeting: 'Hola',
                welcome: 'Bienvenido, {{name}}'
            }
        }
    }
});

i18nForTests.init();

function renderWithI18n(ui, { language = 'en' } = {}) {
    i18nForTests.changeLanguage(language);
    return render(
        <I18nextProvider i18n={i18nForTests}>
            {ui}
        </I18nextProvider>
    );
}
\`\`\`

**Test Different Locales:**
\`\`\`javascript
test('displays greeting in English', () => {
    renderWithI18n(<Greeting />, { language: 'en' });
    expect(screen.getByText('Hello')).toBeInTheDocument();
});

test('displays greeting in Spanish', () => {
    renderWithI18n(<Greeting />, { language: 'es' });
    expect(screen.getByText('Hola')).toBeInTheDocument();
});

test('interpolates variables', () => {
    renderWithI18n(<Welcome name="John" />, { language: 'en' });
    expect(screen.getByText('Welcome, John')).toBeInTheDocument();
});
\`\`\`

**Testing Date/Number Formatting:**
\`\`\`javascript
test('formats date correctly', () => {
    const date = new Date('2024-01-15');
    
    render(<DateDisplay date={date} locale="en-US" />);
    expect(screen.getByText('January 15, 2024')).toBeInTheDocument();
});

test('formats currency', () => {
    render(<Price amount={1234.56} locale="de-DE" />);
    expect(screen.getByText('1.234,56 €')).toBeInTheDocument();
});
\`\`\``
        },
        {
            id: 26,
            question: "How do you test accessibility?",
            answer: `## Accessibility Testing

**jest-axe Integration:**
\`\`\`javascript
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

test('no accessibility violations', async () => {
    const { container } = render(<MyComponent />);
    
    const results = await axe(container);
    
    expect(results).toHaveNoViolations();
});
\`\`\`

**Testing ARIA:**
\`\`\`javascript
test('has correct ARIA attributes', () => {
    render(<Modal title="Confirm" isOpen={true} />);
    
    const dialog = screen.getByRole('dialog');
    
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby');
    
    const closeButton = screen.getByRole('button', { name: /close/i });
    expect(closeButton).toHaveAttribute('aria-label');
});
\`\`\`

**Keyboard Navigation:**
\`\`\`javascript
test('supports keyboard navigation', async () => {
    render(<Menu />);
    const user = userEvent.setup();
    
    const firstItem = screen.getByRole('menuitem', { name: 'Home' });
    firstItem.focus();
    
    // Tab to next item
    await user.tab();
    expect(screen.getByRole('menuitem', { name: 'About' })).toHaveFocus();
    
    // Arrow key navigation
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Contact' })).toHaveFocus();
});
\`\`\`

**Focus Management:**
\`\`\`javascript
test('focuses first input on mount', () => {
    render(<Form />);
    
    expect(screen.getByLabelText('Name')).toHaveFocus();
});

test('traps focus in modal', async () => {
    render(<Modal isOpen={true} />);
    const user = userEvent.setup();
    
    // Tab through all focusable elements
    const focusableElements = screen.getAllByRole('button');
    
    for (const element of focusableElements) {
        await user.tab();
    }
    
    // Should cycle back to first element
    await user.tab();
    expect(focusableElements[0]).toHaveFocus();
});
\`\`\``
        },
        {
            id: 27,
            question: "How do you test file uploads and downloads?",
            answer: `## Testing File Operations

**File Upload:**
\`\`\`javascript
test('handles file upload', async () => {
    const onUpload = jest.fn();
    render(<FileUploader onUpload={onUpload} />);
    
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    const input = screen.getByLabelText(/upload file/i);
    
    await userEvent.upload(input, file);
    
    expect(onUpload).toHaveBeenCalledWith(expect.objectContaining({
        name: 'hello.txt',
        type: 'text/plain'
    }));
});

test('validates file type', async () => {
    render(<ImageUploader />);
    
    const invalidFile = new File(['data'], 'file.pdf', { type: 'application/pdf' });
    const input = screen.getByLabelText(/upload image/i);
    
    await userEvent.upload(input, invalidFile);
    
    expect(screen.getByText('Only images allowed')).toBeInTheDocument();
});

test('handles multiple files', async () => {
    const onUpload = jest.fn();
    render(<MultiFileUploader onUpload={onUpload} />);
    
    const files = [
        new File(['file1'], 'file1.txt', { type: 'text/plain' }),
        new File(['file2'], 'file2.txt', { type: 'text/plain' })
    ];
    
    const input = screen.getByLabelText(/upload files/i);
    await userEvent.upload(input, files);
    
    expect(onUpload).toHaveBeenCalledWith(files);
});
\`\`\`

**File Download:**
\`\`\`javascript
test('triggers download', async () => {
    // Mock createObjectURL
    global.URL.createObjectURL = jest.fn(() => 'blob:test');
    global.URL.revokeObjectURL = jest.fn();
    
    // Mock click on anchor
    const clickSpy = jest.spyOn(HTMLAnchorElement.prototype, 'click')
        .mockImplementation(() => {});
    
    render(<DownloadButton data="test data" filename="test.txt" />);
    
    await userEvent.click(screen.getByText('Download'));
    
    expect(clickSpy).toHaveBeenCalled();
    expect(URL.createObjectURL).toHaveBeenCalled();
    
    clickSpy.mockRestore();
});
\`\`\``
        },
        {
            id: 28,
            question: "How do you test with MSW (Mock Service Worker)?",
            answer: `## Mock Service Worker Testing

**Setup MSW:**
\`\`\`javascript
// src/mocks/handlers.js
import { rest } from 'msw';

export const handlers = [
    rest.get('/api/users', (req, res, ctx) => {
        return res(
            ctx.status(200),
            ctx.json([
                { id: 1, name: 'John' },
                { id: 2, name: 'Jane' }
            ])
        );
    }),
    
    rest.post('/api/users', async (req, res, ctx) => {
        const body = await req.json();
        return res(
            ctx.status(201),
            ctx.json({ id: 3, ...body })
        );
    }),
    
    rest.get('/api/users/:id', (req, res, ctx) => {
        const { id } = req.params;
        return res(ctx.json({ id: Number(id), name: 'User' }));
    })
];

// src/mocks/server.js
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);
\`\`\`

**Configure Jest:**
\`\`\`javascript
// jest.setup.js
import { server } from './mocks/server';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
\`\`\`

**Test with MSW:**
\`\`\`javascript
import { server } from './mocks/server';
import { rest } from 'msw';

test('loads and displays users', async () => {
    render(<UserList />);
    
    expect(await screen.findByText('John')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
});

test('handles server error', async () => {
    server.use(
        rest.get('/api/users', (req, res, ctx) => {
            return res(ctx.status(500));
        })
    );
    
    render(<UserList />);
    
    expect(await screen.findByText('Error loading users')).toBeInTheDocument();
});

test('handles network error', async () => {
    server.use(
        rest.get('/api/users', (req, res) => {
            return res.networkError('Connection refused');
        })
    );
    
    render(<UserList />);
    
    expect(await screen.findByText('Network error')).toBeInTheDocument();
});
\`\`\``
        },
        {
            id: 29,
            question: "How do you implement visual regression testing with Jest?",
            answer: `## Visual Regression Testing

**Jest Image Snapshot:**
\`\`\`javascript
// Setup
// npm install --save-dev jest-image-snapshot

import { toMatchImageSnapshot } from 'jest-image-snapshot';

expect.extend({ toMatchImageSnapshot });
\`\`\`

**With Puppeteer:**
\`\`\`javascript
import puppeteer from 'puppeteer';

describe('Visual Tests', () => {
    let browser;
    let page;
    
    beforeAll(async () => {
        browser = await puppeteer.launch();
        page = await browser.newPage();
    });
    
    afterAll(async () => {
        await browser.close();
    });
    
    test('homepage looks correct', async () => {
        await page.goto('http://localhost:3000');
        await page.waitForSelector('#app');
        
        const screenshot = await page.screenshot();
        
        expect(screenshot).toMatchImageSnapshot({
            failureThreshold: 0.01,
            failureThresholdType: 'percent'
        });
    });
    
    test('button states', async () => {
        await page.goto('http://localhost:3000/buttons');
        
        // Default state
        const defaultScreenshot = await page.screenshot();
        expect(defaultScreenshot).toMatchImageSnapshot();
        
        // Hover state
        await page.hover('button');
        const hoverScreenshot = await page.screenshot();
        expect(hoverScreenshot).toMatchImageSnapshot({
            customSnapshotIdentifier: 'button-hover'
        });
    });
});
\`\`\`

**With Storybook:**
\`\`\`javascript
// Using @storybook/test-runner
import { toMatchImageSnapshot } from 'jest-image-snapshot';

expect.extend({ toMatchImageSnapshot });

describe('Storybook Visual Tests', () => {
    test('Button component', async () => {
        const page = await browser.newPage();
        await page.goto(
            'http://localhost:6006/iframe.html?id=components-button--primary'
        );
        
        const screenshot = await page.screenshot();
        expect(screenshot).toMatchImageSnapshot();
    });
});
\`\`\`

**Update Snapshots:**
\`\`\`bash
jest --updateSnapshot
# or for specific test
jest VisualTests --updateSnapshot
\`\`\``
        },
        {
            id: 30,
            question: "How do you optimize Jest test performance?",
            answer: `## Jest Performance Optimization

**Configuration:**
\`\`\`javascript
// jest.config.js
module.exports = {
    // Cache transforms
    cache: true,
    cacheDirectory: '<rootDir>/.jest-cache',
    
    // Only run affected tests
    maxWorkers: '50%',
    
    // Skip test files matching pattern
    testPathIgnorePatterns: ['/node_modules/', '/e2e/'],
    
    // Transform optimization
    transformIgnorePatterns: ['node_modules/(?!(pkg-to-transform)/)'],
    
    // Module resolution cache
    moduleFileExtensions: ['js', 'jsx'], // Order matters
    
    // Coverage collection
    collectCoverageFrom: ['src/**/*.js'],
    coveragePathIgnorePatterns: ['/__tests__/', '/node_modules/']
};
\`\`\`

**Test Optimization:**
\`\`\`javascript
// Use beforeAll instead of beforeEach when possible
beforeAll(() => {
    // Expensive setup once
});

// Clean up properly
afterEach(() => {
    cleanup();
    jest.clearAllMocks();
});

// Skip unnecessary renders
test('calculates correctly', () => {
    // Test logic without rendering
    expect(calculateTotal([1, 2, 3])).toBe(6);
});
\`\`\`

**Parallelization:**
\`\`\`bash
# Run in band for debugging
jest --runInBand

# Optimize workers
jest --maxWorkers=4

# Shard tests
jest --shard=1/3
jest --shard=2/3
jest --shard=3/3
\`\`\`

**Mock Optimization:**
\`\`\`javascript
// Mock heavy modules at top level
jest.mock('heavy-library', () => ({
    default: jest.fn()
}));

// Reset mocks efficiently
afterEach(() => {
    jest.clearAllMocks();  // Clear call history
    // NOT jest.resetAllMocks() unless needed
});
\`\`\`

**CI Optimization:**
\`\`\`yaml
# GitHub Actions
- name: Run Tests
  run: |
    npx jest --ci --maxWorkers=2 --coverage --changedSince=main
  env:
    CI: true
\`\`\``
        }
    ]
};

module.exports = jestQuestions;
