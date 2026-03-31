const generatorQuestions = {
    easy: [
        {
            id: 1,
            question: "What is a generator function in JavaScript?",
            answer: `## Generator Functions

A generator is a function that can be paused and resumed, yielding multiple values over time.

**Syntax:**
\`\`\`javascript
function* generatorFunction() {
    yield 1;
    yield 2;
    yield 3;
}

// Create generator object
const gen = generatorFunction();

// Iterate
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }
\`\`\`

**Key Characteristics:**
- Defined with \`function*\` syntax
- Uses \`yield\` to pause and return values
- Returns an iterator object
- Maintains state between calls
- Lazy evaluation (values produced on demand)`
        },
        {
            id: 2,
            question: "What is the difference between yield and return?",
            answer: `## yield vs return

**yield:**
\`\`\`javascript
function* generator() {
    yield 1;  // Pauses, can continue
    yield 2;  // Pauses, can continue
    yield 3;  // Pauses, can continue
}

const gen = generator();
gen.next(); // { value: 1, done: false }
gen.next(); // { value: 2, done: false }
gen.next(); // { value: 3, done: false }
gen.next(); // { value: undefined, done: true }
\`\`\`

**return:**
\`\`\`javascript
function* generator() {
    yield 1;
    return 2;  // Ends generator
    yield 3;   // Never reached
}

const gen = generator();
gen.next(); // { value: 1, done: false }
gen.next(); // { value: 2, done: true }
gen.next(); // { value: undefined, done: true }
\`\`\`

**Key Differences:**
| Feature | yield | return |
|---------|-------|--------|
| Pauses execution | Yes | No |
| Can continue | Yes | No |
| Sets done | false | true |
| Multiple times | Yes | Once |`
        },
        {
            id: 3,
            question: "How do you iterate over a generator?",
            answer: `## Iterating Over Generators

**Using next():**
\`\`\`javascript
function* colors() {
    yield 'red';
    yield 'green';
    yield 'blue';
}

const gen = colors();
let result = gen.next();
while (!result.done) {
    console.log(result.value);
    result = gen.next();
}
\`\`\`

**Using for...of:**
\`\`\`javascript
function* colors() {
    yield 'red';
    yield 'green';
    yield 'blue';
}

for (const color of colors()) {
    console.log(color);
}
// red, green, blue
\`\`\`

**Using spread operator:**
\`\`\`javascript
const colorsArray = [...colors()];
// ['red', 'green', 'blue']
\`\`\`

**Using Array.from:**
\`\`\`javascript
const colorsArray = Array.from(colors());
// ['red', 'green', 'blue']
\`\`\`

**Destructuring:**
\`\`\`javascript
const [first, second] = colors();
// first = 'red', second = 'green'
\`\`\``
        },
        {
            id: 4,
            question: "What is the yield* expression?",
            answer: `## yield* (Delegating Yield)

\`yield*\` delegates to another generator or iterable.

**Delegating to Another Generator:**
\`\`\`javascript
function* inner() {
    yield 'a';
    yield 'b';
}

function* outer() {
    yield 1;
    yield* inner();  // Delegate
    yield 2;
}

const gen = outer();
console.log([...gen]); // [1, 'a', 'b', 2]
\`\`\`

**Delegating to Arrays:**
\`\`\`javascript
function* generator() {
    yield* [1, 2, 3];
    yield* 'abc';  // Strings are iterable
}

console.log([...generator()]); // [1, 2, 3, 'a', 'b', 'c']
\`\`\`

**Recursive Generators:**
\`\`\`javascript
function* flatten(arr) {
    for (const item of arr) {
        if (Array.isArray(item)) {
            yield* flatten(item);
        } else {
            yield item;
        }
    }
}

const nested = [1, [2, [3, 4]], 5];
console.log([...flatten(nested)]); // [1, 2, 3, 4, 5]
\`\`\``
        },
        {
            id: 5,
            question: "How do you pass values into generators?",
            answer: `## Passing Values to Generators

Values passed to \`next()\` become the result of the paused \`yield\`.

**Basic Example:**
\`\`\`javascript
function* conversation() {
    const name = yield 'What is your name?';
    const age = yield \`Hello \${name}! How old are you?\`;
    yield \`\${name} is \${age} years old.\`;
}

const gen = conversation();
console.log(gen.next().value);      // 'What is your name?'
console.log(gen.next('Alice').value); // 'Hello Alice! How old are you?'
console.log(gen.next(25).value);    // 'Alice is 25 years old.'
\`\`\`

**Important Notes:**
\`\`\`javascript
function* demo() {
    console.log('Started');
    const a = yield 1;        // First next() starts, returns 1
    console.log('a:', a);     // Second next() resumes, a = passed value
    const b = yield 2;
    console.log('b:', b);
}

const gen = demo();
gen.next();      // 'Started', returns { value: 1, done: false }
gen.next('X');   // 'a: X', returns { value: 2, done: false }
gen.next('Y');   // 'b: Y', returns { value: undefined, done: true }
\`\`\`

The first \`next()\` call starts the generator; any value passed is ignored.`
        },
        {
            id: 6,
            question: "What are the use cases for generators?",
            answer: `## Generator Use Cases

**1. Lazy Evaluation:**
\`\`\`javascript
function* infiniteNumbers() {
    let n = 0;
    while (true) {
        yield n++;
    }
}

const gen = infiniteNumbers();
gen.next().value; // 0
gen.next().value; // 1
// Numbers generated only when needed
\`\`\`

**2. Custom Iterators:**
\`\`\`javascript
const range = {
    *[Symbol.iterator]() {
        for (let i = this.start; i <= this.end; i++) {
            yield i;
        }
    },
    start: 1,
    end: 5
};

console.log([...range]); // [1, 2, 3, 4, 5]
\`\`\`

**3. Async Flow Control (with libraries):**
\`\`\`javascript
// Used by Redux Saga
function* fetchUserSaga() {
    const user = yield call(fetchUser);
    yield put({ type: 'USER_LOADED', user });
}
\`\`\`

**4. State Machines:**
\`\`\`javascript
function* trafficLight() {
    while (true) {
        yield 'green';
        yield 'yellow';
        yield 'red';
    }
}
\`\`\`

**5. Data Streaming:**
\`\`\`javascript
function* parseCSVLines(text) {
    const lines = text.split('\\n');
    for (const line of lines) {
        yield line.split(',');
    }
}
\`\`\``
        },
        {
            id: 7,
            question: "What is the difference between generators and iterators?",
            answer: `## Generators vs Iterators

**Iterator:**
An object with a \`next()\` method that returns \`{ value, done }\`.

\`\`\`javascript
// Manual iterator
const iterator = {
    current: 0,
    last: 3,
    next() {
        if (this.current <= this.last) {
            return { value: this.current++, done: false };
        }
        return { value: undefined, done: true };
    }
};

iterator.next(); // { value: 0, done: false }
iterator.next(); // { value: 1, done: false }
\`\`\`

**Generator:**
A function that creates an iterator automatically.

\`\`\`javascript
// Generator function
function* generator() {
    yield 0;
    yield 1;
    yield 2;
    yield 3;
}

const gen = generator(); // Returns an iterator
gen.next(); // { value: 0, done: false }
\`\`\`

**Key Differences:**
| Feature | Iterator | Generator |
|---------|----------|-----------|
| Creation | Manual object | \`function*\` |
| State management | Explicit | Automatic |
| Syntax | Verbose | Concise |
| Bidirectional | No | Yes (pass to next) |

Generators are a convenient way to create iterators.`
        },
        {
            id: 8,
            question: "How do you handle errors in generators?",
            answer: `## Error Handling in Generators

**Using try/catch inside:**
\`\`\`javascript
function* generator() {
    try {
        yield 1;
        yield 2;
    } catch (error) {
        console.log('Caught:', error.message);
    }
    yield 3;
}

const gen = generator();
gen.next();              // { value: 1, done: false }
gen.throw(new Error('Oops!')); // 'Caught: Oops!', { value: 3, done: false }
\`\`\`

**Throwing from outside:**
\`\`\`javascript
function* generator() {
    yield 1;
    yield 2;
}

const gen = generator();
gen.next();         // { value: 1, done: false }

try {
    gen.throw(new Error('Error'));
} catch (e) {
    console.log('External catch:', e.message);
}
// Generator is now done
\`\`\`

**Using return() to close:**
\`\`\`javascript
function* generator() {
    try {
        yield 1;
        yield 2;
    } finally {
        console.log('Cleanup!');
    }
}

const gen = generator();
gen.next();   // { value: 1, done: false }
gen.return('Done'); // 'Cleanup!', { value: 'Done', done: true }
\`\`\``
        },
        {
            id: 9,
            question: "What is Symbol.iterator and how does it relate to generators?",
            answer: `## Symbol.iterator

\`Symbol.iterator\` defines how an object is iterated.

**Making Objects Iterable:**
\`\`\`javascript
const myObject = {
    data: ['a', 'b', 'c'],
    
    *[Symbol.iterator]() {
        for (const item of this.data) {
            yield item;
        }
    }
};

for (const item of myObject) {
    console.log(item); // 'a', 'b', 'c'
}

console.log([...myObject]); // ['a', 'b', 'c']
\`\`\`

**Custom Range Object:**
\`\`\`javascript
const range = {
    from: 1,
    to: 5,
    
    *[Symbol.iterator]() {
        for (let i = this.from; i <= this.to; i++) {
            yield i;
        }
    }
};

console.log([...range]); // [1, 2, 3, 4, 5]
\`\`\`

**Class with Iterator:**
\`\`\`javascript
class Collection {
    constructor(items) {
        this.items = items;
    }
    
    *[Symbol.iterator]() {
        yield* this.items;
    }
}

const collection = new Collection([1, 2, 3]);
for (const item of collection) {
    console.log(item);
}
\`\`\``
        },
        {
            id: 10,
            question: "How do generators work with async/await?",
            answer: `## Generators and Async/Await

Async/await was inspired by generators. Both pause execution.

**Generators (manual):**
\`\`\`javascript
function* fetchData() {
    const user = yield fetch('/api/user');
    const posts = yield fetch(\`/api/posts/\${user.id}\`);
    return posts;
}

// Needs runner to handle promises
function run(generator) {
    const gen = generator();
    
    function handle(result) {
        if (result.done) return Promise.resolve(result.value);
        return Promise.resolve(result.value)
            .then(res => res.json())
            .then(data => handle(gen.next(data)));
    }
    
    return handle(gen.next());
}
\`\`\`

**Async/Await (built-in):**
\`\`\`javascript
async function fetchData() {
    const userRes = await fetch('/api/user');
    const user = await userRes.json();
    
    const postsRes = await fetch(\`/api/posts/\${user.id}\`);
    const posts = await postsRes.json();
    
    return posts;
}
\`\`\`

**Async Generators (ES2018):**
\`\`\`javascript
async function* asyncGenerator() {
    yield await Promise.resolve(1);
    yield await Promise.resolve(2);
}

for await (const value of asyncGenerator()) {
    console.log(value); // 1, 2
}
\`\`\`

Async/await is essentially syntactic sugar over generators + promises.`
        }
    ],
    medium: [
        {
            id: 11,
            question: "How do you implement an infinite sequence generator?",
            answer: `## Infinite Sequence Generators

**Fibonacci Sequence:**
\`\`\`javascript
function* fibonacci() {
    let [prev, curr] = [0, 1];
    while (true) {
        yield curr;
        [prev, curr] = [curr, prev + curr];
    }
}

const fib = fibonacci();
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1
console.log(fib.next().value); // 2
console.log(fib.next().value); // 3
console.log(fib.next().value); // 5

// Take first 10
function take(gen, n) {
    const result = [];
    for (let i = 0; i < n; i++) {
        result.push(gen.next().value);
    }
    return result;
}

console.log(take(fibonacci(), 10));
// [1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
\`\`\`

**Prime Numbers:**
\`\`\`javascript
function* primes() {
    const found = [];
    let n = 2;
    
    while (true) {
        if (found.every(p => n % p !== 0)) {
            found.push(n);
            yield n;
        }
        n++;
    }
}

console.log(take(primes(), 5)); // [2, 3, 5, 7, 11]
\`\`\`

**ID Generator:**
\`\`\`javascript
function* idGenerator(prefix = 'id') {
    let id = 1;
    while (true) {
        yield \`\${prefix}_\${id++}\`;
    }
}

const genId = idGenerator('user');
genId.next().value; // 'user_1'
genId.next().value; // 'user_2'
\`\`\``
        },
        {
            id: 12,
            question: "How do you create generator-based utility functions?",
            answer: `## Generator Utilities

**Take N Items:**
\`\`\`javascript
function* take(iterable, n) {
    let count = 0;
    for (const item of iterable) {
        if (count >= n) break;
        yield item;
        count++;
    }
}

console.log([...take([1, 2, 3, 4, 5], 3)]); // [1, 2, 3]
\`\`\`

**Filter:**
\`\`\`javascript
function* filter(iterable, predicate) {
    for (const item of iterable) {
        if (predicate(item)) {
            yield item;
        }
    }
}

const evens = filter([1, 2, 3, 4, 5], n => n % 2 === 0);
console.log([...evens]); // [2, 4]
\`\`\`

**Map:**
\`\`\`javascript
function* map(iterable, transform) {
    for (const item of iterable) {
        yield transform(item);
    }
}

const doubled = map([1, 2, 3], n => n * 2);
console.log([...doubled]); // [2, 4, 6]
\`\`\`

**Chaining:**
\`\`\`javascript
function* range(start, end) {
    for (let i = start; i <= end; i++) {
        yield i;
    }
}

// Chain operations lazily
const result = [...take(
    filter(
        map(range(1, 100), n => n * 2),
        n => n > 10
    ),
    5
)];
console.log(result); // [12, 14, 16, 18, 20]
\`\`\``
        },
        {
            id: 13,
            question: "How do you implement a state machine with generators?",
            answer: `## State Machine with Generators

**Traffic Light:**
\`\`\`javascript
function* trafficLight() {
    while (true) {
        yield { state: 'green', duration: 30 };
        yield { state: 'yellow', duration: 5 };
        yield { state: 'red', duration: 30 };
    }
}

const light = trafficLight();
console.log(light.next().value); // { state: 'green', duration: 30 }
console.log(light.next().value); // { state: 'yellow', duration: 5 }
console.log(light.next().value); // { state: 'red', duration: 30 }
console.log(light.next().value); // { state: 'green', duration: 30 }
\`\`\`

**Game State Machine:**
\`\`\`javascript
function* gameStateMachine() {
    while (true) {
        // Menu state
        const startGame = yield { state: 'menu', options: ['start', 'options'] };
        
        if (startGame === 'start') {
            // Playing state
            while (true) {
                const action = yield { state: 'playing' };
                
                if (action === 'pause') {
                    const resume = yield { state: 'paused' };
                    if (resume === 'quit') break;
                } else if (action === 'gameOver') {
                    yield { state: 'gameOver' };
                    break;
                }
            }
        }
    }
}

const game = gameStateMachine();
game.next();           // { state: 'menu', ... }
game.next('start');    // { state: 'playing' }
game.next('pause');    // { state: 'paused' }
game.next('resume');   // { state: 'playing' }
game.next('gameOver'); // { state: 'gameOver' }
\`\`\``
        },
        {
            id: 14,
            question: "How do you implement coroutines with generators?",
            answer: `## Coroutines with Generators

Coroutines are functions that can cooperatively yield control.

**Basic Coroutine:**
\`\`\`javascript
function* coroutine() {
    console.log('Step 1');
    yield;
    console.log('Step 2');
    yield;
    console.log('Step 3');
}

const co = coroutine();
co.next(); // 'Step 1'
// Do other work...
co.next(); // 'Step 2'
// Do other work...
co.next(); // 'Step 3'
\`\`\`

**Producer-Consumer Pattern:**
\`\`\`javascript
function* producer() {
    let id = 0;
    while (true) {
        const item = { id: ++id, data: Math.random() };
        console.log('Produced:', item.id);
        yield item;
    }
}

function* consumer(prod) {
    for (const item of prod) {
        console.log('Consumed:', item.id);
        yield; // Pause to allow scheduling
    }
}

function runCoroutines(prod, cons, count) {
    const p = prod();
    const c = cons(p);
    
    for (let i = 0; i < count; i++) {
        c.next();
    }
}

runCoroutines(producer, consumer, 3);
// Produced: 1, Consumed: 1
// Produced: 2, Consumed: 2
// Produced: 3, Consumed: 3
\`\`\`

**Cooperative Multitasking:**
\`\`\`javascript
function scheduler(tasks) {
    const queue = tasks.map(t => t());
    
    while (queue.length > 0) {
        const task = queue.shift();
        const { done } = task.next();
        if (!done) {
            queue.push(task);
        }
    }
}
\`\`\``
        },
        {
            id: 15,
            question: "How do async generators work?",
            answer: `## Async Generators

Async generators combine \`async\` and \`function*\`.

**Basic Async Generator:**
\`\`\`javascript
async function* asyncGenerator() {
    yield await Promise.resolve(1);
    yield await Promise.resolve(2);
    yield await Promise.resolve(3);
}

// Using for await...of
async function main() {
    for await (const value of asyncGenerator()) {
        console.log(value); // 1, 2, 3
    }
}
\`\`\`

**Real-World: Paginated API:**
\`\`\`javascript
async function* fetchAllPages(url) {
    let nextUrl = url;
    
    while (nextUrl) {
        const response = await fetch(nextUrl);
        const data = await response.json();
        
        yield* data.items;
        
        nextUrl = data.nextPage;
    }
}

// Usage
async function processAllItems() {
    for await (const item of fetchAllPages('/api/items')) {
        console.log(item);
    }
}
\`\`\`

**Streaming Data:**
\`\`\`javascript
async function* readStream(stream) {
    const reader = stream.getReader();
    
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            yield value;
        }
    } finally {
        reader.releaseLock();
    }
}

async function fetchAndStream(url) {
    const response = await fetch(url);
    for await (const chunk of readStream(response.body)) {
        console.log('Received chunk:', chunk.length, 'bytes');
    }
}
\`\`\``
        },
        {
            id: 16,
            question: "How do you implement tree traversal with generators?",
            answer: `## Tree Traversal with Generators

**Binary Tree:**
\`\`\`javascript
class TreeNode {
    constructor(value, left = null, right = null) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
    
    // In-order traversal
    *inOrder() {
        if (this.left) yield* this.left.inOrder();
        yield this.value;
        if (this.right) yield* this.right.inOrder();
    }
    
    // Pre-order traversal
    *preOrder() {
        yield this.value;
        if (this.left) yield* this.left.preOrder();
        if (this.right) yield* this.right.preOrder();
    }
    
    // Post-order traversal
    *postOrder() {
        if (this.left) yield* this.left.postOrder();
        if (this.right) yield* this.right.postOrder();
        yield this.value;
    }
    
    // Level-order (BFS)
    *levelOrder() {
        const queue = [this];
        while (queue.length > 0) {
            const node = queue.shift();
            yield node.value;
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }
}

const tree = new TreeNode(4,
    new TreeNode(2, new TreeNode(1), new TreeNode(3)),
    new TreeNode(6, new TreeNode(5), new TreeNode(7))
);

console.log([...tree.inOrder()]);   // [1, 2, 3, 4, 5, 6, 7]
console.log([...tree.preOrder()]);  // [4, 2, 1, 3, 6, 5, 7]
console.log([...tree.levelOrder()]); // [4, 2, 6, 1, 3, 5, 7]
\`\`\`

**N-ary Tree:**
\`\`\`javascript
function* traverseTree(node) {
    yield node.value;
    for (const child of node.children || []) {
        yield* traverseTree(child);
    }
}
\`\`\``
        },
        {
            id: 17,
            question: "How do you handle backpressure with generators?",
            answer: `## Backpressure with Generators

Generators naturally support backpressure by pausing until \`next()\` is called.

**Pull-Based Flow:**
\`\`\`javascript
function* dataProducer() {
    let id = 0;
    while (true) {
        console.log(\`Producing item \${id}\`);
        yield { id: id++, timestamp: Date.now() };
    }
}

// Consumer controls the pace
async function slowConsumer(producer) {
    for (const item of producer) {
        console.log('Processing:', item.id);
        await new Promise(r => setTimeout(r, 1000)); // Slow processing
    }
}

// Only produces when consumer is ready
slowConsumer(dataProducer());
\`\`\`

**Async Generator with Controlled Flow:**
\`\`\`javascript
async function* throttledGenerator(source, delayMs) {
    for await (const item of source) {
        yield item;
        await new Promise(r => setTimeout(r, delayMs));
    }
}

async function* fastProducer() {
    for (let i = 0; i < 100; i++) {
        yield i;
    }
}

// Throttle to one item per second
async function consume() {
    for await (const item of throttledGenerator(fastProducer(), 1000)) {
        console.log('Received:', item);
    }
}
\`\`\`

**Buffered Generator:**
\`\`\`javascript
async function* bufferGenerator(source, size) {
    const buffer = [];
    
    for await (const item of source) {
        buffer.push(item);
        
        if (buffer.length >= size) {
            yield buffer.splice(0, size);
        }
    }
    
    if (buffer.length > 0) {
        yield buffer;
    }
}
\`\`\``
        },
        {
            id: 18,
            question: "How do generators help with memory efficiency?",
            answer: `## Memory Efficiency with Generators

Generators process items one at a time, not holding entire collections.

**Problem: Array Methods:**
\`\`\`javascript
// Creates multiple intermediate arrays
const result = hugeArray
    .filter(x => x > 0)      // New array
    .map(x => x * 2)         // Another new array
    .slice(0, 10);           // Another array
\`\`\`

**Solution: Generator Pipeline:**
\`\`\`javascript
function* filter(iterable, predicate) {
    for (const item of iterable) {
        if (predicate(item)) yield item;
    }
}

function* map(iterable, fn) {
    for (const item of iterable) {
        yield fn(item);
    }
}

function* take(iterable, n) {
    let count = 0;
    for (const item of iterable) {
        if (count++ >= n) break;
        yield item;
    }
}

// No intermediate arrays!
const result = [...take(
    map(
        filter(hugeArray, x => x > 0),
        x => x * 2
    ),
    10
)];
\`\`\`

**Lazy File Processing:**
\`\`\`javascript
async function* readLargeFile(path) {
    const stream = fs.createReadStream(path);
    
    for await (const chunk of stream) {
        yield chunk.toString();
    }
}

async function* parseLines(chunks) {
    let buffer = '';
    
    for await (const chunk of chunks) {
        buffer += chunk;
        const lines = buffer.split('\\n');
        buffer = lines.pop(); // Keep incomplete line
        yield* lines;
    }
    
    if (buffer) yield buffer;
}

// Process line by line without loading entire file
for await (const line of parseLines(readLargeFile('huge.csv'))) {
    processLine(line);
}
\`\`\``
        },
        {
            id: 19,
            question: "How do you implement retry logic with generators?",
            answer: `## Retry Logic with Generators

**Basic Retry Generator:**
\`\`\`javascript
function* retryable(operation, maxRetries = 3) {
    let attempt = 0;
    
    while (attempt < maxRetries) {
        try {
            const result = yield operation();
            return result;
        } catch (error) {
            attempt++;
            console.log(\`Attempt \${attempt} failed:\`, error.message);
            
            if (attempt >= maxRetries) {
                throw new Error(\`Failed after \${maxRetries} attempts\`);
            }
            
            yield { retry: true, attempt, error };
        }
    }
}

async function runWithRetry() {
    const gen = retryable(() => fetch('/api/data'));
    let result = gen.next();
    
    while (!result.done) {
        if (result.value?.retry) {
            await new Promise(r => setTimeout(r, 1000));
        }
        try {
            const data = await result.value;
            result = gen.next(data);
        } catch (error) {
            result = gen.throw(error);
        }
    }
    
    return result.value;
}
\`\`\`

**Exponential Backoff:**
\`\`\`javascript
async function* retryWithBackoff(fn, maxRetries = 3) {
    for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            return yield fn();
        } catch (error) {
            if (attempt === maxRetries - 1) throw error;
            
            const delay = Math.pow(2, attempt) * 1000;
            console.log(\`Retry in \${delay}ms...\`);
            
            yield new Promise(r => setTimeout(r, delay));
        }
    }
}

async function fetchWithRetry() {
    for await (const result of retryWithBackoff(() => fetch('/api'))) {
        if (result instanceof Response) {
            return result.json();
        }
    }
}
\`\`\``
        },
        {
            id: 20,
            question: "How are generators used in testing libraries?",
            answer: `## Generators in Testing

**Test Helpers:**
\`\`\`javascript
function* generateTestCases(params) {
    for (const input of params.inputs) {
        for (const config of params.configs) {
            yield {
                input,
                config,
                expected: params.compute(input, config)
            };
        }
    }
}

// Property-based testing
const testCases = generateTestCases({
    inputs: [1, 2, 3, 4, 5],
    configs: ['a', 'b', 'c'],
    compute: (input, config) => \`\${config}-\${input}\`
});

for (const testCase of testCases) {
    test(\`input=\${testCase.input}, config=\${testCase.config}\`, () => {
        // Run test
    });
}
\`\`\`

**Saga Testing (Redux):**
\`\`\`javascript
import { call, put } from 'redux-saga/effects';

function* fetchUserSaga(action) {
    try {
        const user = yield call(api.fetchUser, action.userId);
        yield put({ type: 'USER_SUCCESS', user });
    } catch (error) {
        yield put({ type: 'USER_FAILED', error });
    }
}

// Test
test('fetchUserSaga success', () => {
    const gen = fetchUserSaga({ userId: 1 });
    
    // Step through generator
    expect(gen.next().value).toEqual(
        call(api.fetchUser, 1)
    );
    
    const mockUser = { id: 1, name: 'Test' };
    expect(gen.next(mockUser).value).toEqual(
        put({ type: 'USER_SUCCESS', user: mockUser })
    );
    
    expect(gen.next().done).toBe(true);
});

// Test error path
test('fetchUserSaga failure', () => {
    const gen = fetchUserSaga({ userId: 1 });
    gen.next();
    
    const error = new Error('Not found');
    expect(gen.throw(error).value).toEqual(
        put({ type: 'USER_FAILED', error })
    );
});
\`\`\``
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you implement a generator-based async runner?",
            answer: `## Async Runner with Generators

**Basic Co-routine Runner:**
\`\`\`javascript
function run(generatorFn) {
    const gen = generatorFn();
    
    function step(value) {
        const result = gen.next(value);
        
        if (result.done) {
            return Promise.resolve(result.value);
        }
        
        return Promise.resolve(result.value)
            .then(step)
            .catch(err => gen.throw(err));
    }
    
    return step();
}

// Usage
function* fetchData() {
    const user = yield fetch('/api/user').then(r => r.json());
    const posts = yield fetch(\`/api/posts/\${user.id}\`).then(r => r.json());
    return { user, posts };
}

run(fetchData).then(console.log);
\`\`\`

**Advanced Runner with Error Handling:**
\`\`\`javascript
function asyncRunner(generatorFn) {
    return function (...args) {
        const gen = generatorFn.apply(this, args);
        
        return new Promise((resolve, reject) => {
            function step(method, arg) {
                let result;
                
                try {
                    result = gen[method](arg);
                } catch (error) {
                    return reject(error);
                }
                
                const { done, value } = result;
                
                if (done) {
                    return resolve(value);
                }
                
                // Handle different yielded values
                Promise.resolve(value)
                    .then(
                        val => step('next', val),
                        err => step('throw', err)
                    );
            }
            
            step('next');
        });
    };
}

// Decorator style
const asyncFn = asyncRunner(function* (userId) {
    try {
        const user = yield fetchUser(userId);
        const posts = yield fetchPosts(user.id);
        return { user, posts };
    } catch (error) {
        yield logError(error);
        throw error;
    }
});
\`\`\``
        },
        {
            id: 22,
            question: "How do you implement cancellable async operations with generators?",
            answer: `## Cancellable Async with Generators

**Cancellation Token:**
\`\`\`javascript
class CancellationToken {
    constructor() {
        this.cancelled = false;
        this.handlers = [];
    }
    
    cancel() {
        this.cancelled = true;
        this.handlers.forEach(h => h());
    }
    
    onCancel(handler) {
        this.handlers.push(handler);
    }
    
    throwIfCancelled() {
        if (this.cancelled) {
            throw new Error('Operation cancelled');
        }
    }
}

function runCancellable(generatorFn, token) {
    const gen = generatorFn();
    
    return new Promise((resolve, reject) => {
        token.onCancel(() => {
            gen.return();
            reject(new Error('Cancelled'));
        });
        
        function step(value) {
            if (token.cancelled) return;
            
            try {
                const result = gen.next(value);
                
                if (result.done) {
                    return resolve(result.value);
                }
                
                Promise.resolve(result.value)
                    .then(step)
                    .catch(err => {
                        const errorResult = gen.throw(err);
                        if (errorResult.done) resolve(errorResult.value);
                    });
            } catch (error) {
                reject(error);
            }
        }
        
        step();
    });
}

// Usage
const token = new CancellationToken();

runCancellable(function* () {
    const data1 = yield fetch('/api/slow');
    const data2 = yield fetch('/api/slower');
    return { data1, data2 };
}, token);

// Cancel after 5 seconds
setTimeout(() => token.cancel(), 5000);
\`\`\``
        },
        {
            id: 23,
            question: "How do you implement CSP (Communicating Sequential Processes) with generators?",
            answer: `## CSP with Generators

**Channel Implementation:**
\`\`\`javascript
class Channel {
    constructor(bufferSize = 0) {
        this.buffer = [];
        this.bufferSize = bufferSize;
        this.putters = [];
        this.takers = [];
        this.closed = false;
    }
    
    put(value) {
        return new Promise(resolve => {
            if (this.takers.length > 0) {
                const taker = this.takers.shift();
                taker({ value, done: false });
                resolve(true);
            } else if (this.buffer.length < this.bufferSize) {
                this.buffer.push(value);
                resolve(true);
            } else {
                this.putters.push({ value, resolve });
            }
        });
    }
    
    take() {
        return new Promise(resolve => {
            if (this.buffer.length > 0) {
                const value = this.buffer.shift();
                if (this.putters.length > 0) {
                    const putter = this.putters.shift();
                    this.buffer.push(putter.value);
                    putter.resolve(true);
                }
                resolve({ value, done: false });
            } else if (this.putters.length > 0) {
                const putter = this.putters.shift();
                putter.resolve(true);
                resolve({ value: putter.value, done: false });
            } else if (this.closed) {
                resolve({ value: undefined, done: true });
            } else {
                this.takers.push(resolve);
            }
        });
    }
    
    close() {
        this.closed = true;
        this.takers.forEach(t => t({ value: undefined, done: true }));
    }
}

// Process using generator
async function* consumer(channel) {
    while (true) {
        const { value, done } = await channel.take();
        if (done) break;
        yield value;
    }
}

// Producer
async function producer(channel) {
    for (let i = 0; i < 10; i++) {
        await channel.put(i);
    }
    channel.close();
}

// Usage
const ch = new Channel(2);
producer(ch);

for await (const value of consumer(ch)) {
    console.log('Received:', value);
}
\`\`\``
        },
        {
            id: 24,
            question: "How do you implement transducers with generators?",
            answer: `## Transducers with Generators

Transducers are composable transformation pipelines.

**Generator-Based Transducers:**
\`\`\`javascript
// Transducer utilities
const compose = (...fns) => fns.reduce((f, g) => (...args) => f(g(...args)));

function* map(fn) {
    let input;
    while (true) {
        input = yield;
        yield fn(input);
    }
}

function* filter(predicate) {
    let input;
    while (true) {
        input = yield;
        if (predicate(input)) {
            yield input;
        }
    }
}

function* take(n) {
    let count = 0;
    while (count < n) {
        const input = yield;
        yield input;
        count++;
    }
}

// Transducer runner
function transduce(source, ...transducers) {
    return function* () {
        // Initialize transducers
        const gens = transducers.map(t => {
            const gen = t();
            gen.next(); // Prime the generator
            return gen;
        });
        
        for (const item of source) {
            let value = item;
            let skip = false;
            
            for (const gen of gens) {
                const result = gen.next(value);
                
                if (result.done) {
                    return; // End iteration
                }
                
                const nextResult = gen.next();
                if (nextResult.value === undefined) {
                    skip = true;
                    break;
                }
                value = nextResult.value;
            }
            
            if (!skip) {
                yield value;
            }
        }
    };
}

// Simpler approach using generator composition
const pipeline = (source) => ({
    *filter(pred) {
        for (const item of source) {
            if (pred(item)) yield item;
        }
    },
    *map(fn) {
        for (const item of source) {
            yield fn(item);
        }
    }
});

// Chain operations
function* processData(data) {
    for (const item of data) {
        if (item > 0) {
            yield item * 2;
        }
    }
}

console.log([...processData([1, -2, 3, -4, 5])]); // [2, 6, 10]
\`\`\``
        },
        {
            id: 25,
            question: "How do you implement a generator-based parser?",
            answer: `## Parser with Generators

**Token-based Parser:**
\`\`\`javascript
function* tokenizer(input) {
    const patterns = [
        { type: 'NUMBER', regex: /^\\d+/ },
        { type: 'OPERATOR', regex: /^[+\\-*/]/ },
        { type: 'LPAREN', regex: /^\\(/ },
        { type: 'RPAREN', regex: /^\\)/ },
        { type: 'WHITESPACE', regex: /^\\s+/ }
    ];
    
    let pos = 0;
    
    while (pos < input.length) {
        let matched = false;
        
        for (const { type, regex } of patterns) {
            const match = input.slice(pos).match(regex);
            if (match) {
                if (type !== 'WHITESPACE') {
                    yield { type, value: match[0] };
                }
                pos += match[0].length;
                matched = true;
                break;
            }
        }
        
        if (!matched) {
            throw new Error(\`Unexpected character at \${pos}\`);
        }
    }
}

// Recursive descent parser using generators
function* parser(tokens) {
    const tokenGen = tokens[Symbol.iterator]();
    let current = tokenGen.next().value;
    
    function* parseExpression() {
        let left = yield* parseTerm();
        
        while (current && (current.value === '+' || current.value === '-')) {
            const op = current.value;
            current = tokenGen.next().value;
            const right = yield* parseTerm();
            left = { type: 'BinaryOp', op, left, right };
        }
        
        return left;
    }
    
    function* parseTerm() {
        let left = yield* parseFactor();
        
        while (current && (current.value === '*' || current.value === '/')) {
            const op = current.value;
            current = tokenGen.next().value;
            const right = yield* parseFactor();
            left = { type: 'BinaryOp', op, left, right };
        }
        
        return left;
    }
    
    function* parseFactor() {
        if (current.type === 'NUMBER') {
            const value = parseInt(current.value);
            current = tokenGen.next().value;
            return { type: 'Number', value };
        }
        
        if (current.type === 'LPAREN') {
            current = tokenGen.next().value;
            const expr = yield* parseExpression();
            current = tokenGen.next().value; // consume RPAREN
            return expr;
        }
    }
    
    return yield* parseExpression();
}

// Usage
const tokens = [...tokenizer('2 + 3 * (4 - 1)')];
const ast = [...parser(tokens)][0];
\`\`\``
        },
        {
            id: 26,
            question: "How do you implement cooperative multitasking with generators?",
            answer: `## Cooperative Multitasking

**Task Scheduler:**
\`\`\`javascript
class Scheduler {
    constructor() {
        this.tasks = [];
        this.running = false;
    }
    
    spawn(generatorFn) {
        const task = {
            id: Math.random().toString(36).substr(2, 9),
            generator: generatorFn(),
            status: 'ready'
        };
        this.tasks.push(task);
        return task.id;
    }
    
    async run() {
        this.running = true;
        
        while (this.running && this.tasks.length > 0) {
            const task = this.tasks.shift();
            
            try {
                const result = task.generator.next();
                
                if (!result.done) {
                    // Handle yielded value
                    if (result.value instanceof Promise) {
                        const resolved = await result.value;
                        task.lastValue = resolved;
                    }
                    this.tasks.push(task);
                } else {
                    console.log(\`Task \${task.id} completed\`);
                }
            } catch (error) {
                console.log(\`Task \${task.id} failed:\`, error);
            }
            
            // Yield to event loop
            await new Promise(r => setImmediate(r));
        }
    }
    
    stop() {
        this.running = false;
    }
}

// Tasks yield control voluntarily
function* task1() {
    for (let i = 0; i < 5; i++) {
        console.log('Task 1, step', i);
        yield; // Yield control
    }
}

function* task2() {
    for (let i = 0; i < 3; i++) {
        console.log('Task 2, step', i);
        yield; // Yield control
    }
}

function* asyncTask() {
    console.log('Async task: fetching...');
    yield fetch('/api/data');
    console.log('Async task: done');
}

const scheduler = new Scheduler();
scheduler.spawn(task1);
scheduler.spawn(task2);
scheduler.spawn(asyncTask);
scheduler.run();
\`\`\``
        },
        {
            id: 27,
            question: "How do you implement effect handlers with generators?",
            answer: `## Effect Handlers with Generators

**Algebraic Effects Pattern:**
\`\`\`javascript
// Effect types
const IO = (fn) => ({ type: 'IO', fn });
const Delay = (ms) => ({ type: 'Delay', ms });
const Fork = (gen) => ({ type: 'Fork', gen });
const Race = (...effects) => ({ type: 'Race', effects });

// Effect interpreter
function runEffects(generatorFn, handlers = {}) {
    const defaultHandlers = {
        IO: async (effect) => effect.fn(),
        Delay: (effect) => new Promise(r => setTimeout(r, effect.ms)),
        Fork: (effect, interpreter) => {
            interpreter(effect.gen);
            return undefined;
        },
        Race: async (effect, interpreter) => {
            return Promise.race(
                effect.effects.map(e => interpreter(function* () { return e; }))
            );
        }
    };
    
    const mergedHandlers = { ...defaultHandlers, ...handlers };
    
    async function interpret(genFn) {
        const gen = typeof genFn === 'function' ? genFn() : genFn;
        let result = gen.next();
        
        while (!result.done) {
            const effect = result.value;
            const handler = mergedHandlers[effect.type];
            
            if (!handler) {
                throw new Error(\`No handler for effect: \${effect.type}\`);
            }
            
            const value = await handler(effect, interpret);
            result = gen.next(value);
        }
        
        return result.value;
    }
    
    return interpret(generatorFn);
}

// Usage
function* program() {
    yield IO(() => console.log('Starting...'));
    yield Delay(1000);
    
    const result = yield IO(() => fetch('/api/data').then(r => r.json()));
    yield IO(() => console.log('Result:', result));
    
    return result;
}

// Run with custom handler
runEffects(program, {
    IO: async (effect) => {
        console.log('[LOG]', effect.fn.toString());
        return effect.fn();
    }
});

// Mock for testing
runEffects(program, {
    IO: () => 'mocked',
    Delay: () => Promise.resolve()
});
\`\`\``
        },
        {
            id: 28,
            question: "How do you implement pull-push streams with generators?",
            answer: `## Pull-Push Streams

**Hybrid Stream:**
\`\`\`javascript
class Stream {
    constructor() {
        this.buffer = [];
        this.waiters = [];
        this.closed = false;
    }
    
    // Push side
    write(value) {
        if (this.closed) throw new Error('Stream closed');
        
        if (this.waiters.length > 0) {
            const waiter = this.waiters.shift();
            waiter.resolve({ value, done: false });
        } else {
            this.buffer.push(value);
        }
    }
    
    close() {
        this.closed = true;
        this.waiters.forEach(w => w.resolve({ done: true }));
    }
    
    // Pull side (async generator)
    async *[Symbol.asyncIterator]() {
        while (true) {
            if (this.buffer.length > 0) {
                yield this.buffer.shift();
            } else if (this.closed) {
                break;
            } else {
                const { value, done } = await new Promise(resolve => {
                    this.waiters.push({ resolve });
                });
                if (done) break;
                yield value;
            }
        }
    }
}

// Transform streams
function transform(source, fn) {
    return {
        async *[Symbol.asyncIterator]() {
            for await (const item of source) {
                const result = fn(item);
                if (result !== undefined) {
                    yield result;
                }
            }
        }
    };
}

// Pipeline
function pipeline(source, ...transforms) {
    return transforms.reduce((s, t) => t(s), source);
}

// Usage
const stream = new Stream();

// Consumer (pull)
(async () => {
    const transformed = pipeline(
        stream,
        s => transform(s, x => x * 2),
        s => transform(s, x => x > 5 ? x : undefined)
    );
    
    for await (const value of transformed) {
        console.log('Received:', value);
    }
})();

// Producer (push)
for (let i = 0; i < 10; i++) {
    stream.write(i);
}
stream.close();
\`\`\``
        },
        {
            id: 29,
            question: "How do you implement generator-based middleware?",
            answer: `## Generator Middleware

**Koa-style Middleware:**
\`\`\`javascript
class App {
    constructor() {
        this.middleware = [];
    }
    
    use(fn) {
        this.middleware.push(fn);
    }
    
    compose(middleware) {
        return function* (context) {
            let index = -1;
            
            function* dispatch(i) {
                if (i <= index) {
                    throw new Error('next() called multiple times');
                }
                index = i;
                
                const fn = middleware[i];
                if (!fn) return;
                
                yield* fn(context, function* () {
                    yield* dispatch(i + 1);
                });
            }
            
            yield* dispatch(0);
        };
    }
    
    async handle(context) {
        const composed = this.compose(this.middleware);
        const gen = composed(context);
        
        async function run(gen) {
            let result = gen.next();
            while (!result.done) {
                const value = result.value;
                if (value && typeof value.next === 'function') {
                    await run(value);
                } else if (value instanceof Promise) {
                    await value;
                }
                result = gen.next();
            }
        }
        
        await run(gen);
    }
}

// Middleware functions
function* logger(ctx, next) {
    const start = Date.now();
    yield* next();
    console.log(\`\${ctx.method} \${ctx.url} - \${Date.now() - start}ms\`);
}

function* errorHandler(ctx, next) {
    try {
        yield* next();
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
}

function* router(ctx, next) {
    if (ctx.url === '/api/users') {
        ctx.body = { users: [] };
    } else {
        yield* next();
    }
}

// Usage
const app = new App();
app.use(logger);
app.use(errorHandler);
app.use(router);

app.handle({ method: 'GET', url: '/api/users' });
\`\`\``
        },
        {
            id: 30,
            question: "How do you implement a saga-like side effect manager?",
            answer: `## Saga-like Side Effect Manager

**Effect Manager:**
\`\`\`javascript
const effects = {
    call: (fn, ...args) => ({ type: 'CALL', fn, args }),
    put: (action) => ({ type: 'PUT', action }),
    take: (pattern) => ({ type: 'TAKE', pattern }),
    fork: (saga, ...args) => ({ type: 'FORK', saga, args }),
    cancel: (task) => ({ type: 'CANCEL', task }),
    select: (selector) => ({ type: 'SELECT', selector }),
    race: (effects) => ({ type: 'RACE', effects }),
    all: (effects) => ({ type: 'ALL', effects }),
    delay: (ms) => ({ type: 'DELAY', ms })
};

class SagaMiddleware {
    constructor(store) {
        this.store = store;
        this.tasks = new Map();
        this.pending = [];
        this.taskId = 0;
    }
    
    run(saga, ...args) {
        return this.runSaga(saga(...args));
    }
    
    async runSaga(gen, parentId = null) {
        const taskId = ++this.taskId;
        const task = { id: taskId, gen, cancelled: false };
        this.tasks.set(taskId, task);
        
        try {
            let result = gen.next();
            
            while (!result.done && !task.cancelled) {
                const value = await this.handleEffect(result.value, taskId);
                result = gen.next(value);
            }
            
            return result.value;
        } finally {
            this.tasks.delete(taskId);
        }
    }
    
    async handleEffect(effect, taskId) {
        const task = this.tasks.get(taskId);
        if (task?.cancelled) throw new Error('Cancelled');
        
        switch (effect.type) {
            case 'CALL':
                return effect.fn(...effect.args);
                
            case 'PUT':
                this.store.dispatch(effect.action);
                this.pending.forEach(p => {
                    if (this.matches(effect.action, p.pattern)) {
                        p.resolve(effect.action);
                    }
                });
                return;
                
            case 'TAKE':
                return new Promise(resolve => {
                    this.pending.push({ pattern: effect.pattern, resolve });
                });
                
            case 'FORK':
                const forkedTask = this.runSaga(effect.saga(...effect.args), taskId);
                return { id: this.taskId };
                
            case 'CANCEL':
                const taskToCancel = this.tasks.get(effect.task.id);
                if (taskToCancel) taskToCancel.cancelled = true;
                return;
                
            case 'SELECT':
                return effect.selector(this.store.getState());
                
            case 'RACE':
                return Promise.race(
                    Object.entries(effect.effects).map(async ([key, eff]) => ({
                        [key]: await this.handleEffect(eff, taskId)
                    }))
                );
                
            case 'ALL':
                const results = await Promise.all(
                    effect.effects.map(eff => this.handleEffect(eff, taskId))
                );
                return results;
                
            case 'DELAY':
                return new Promise(r => setTimeout(r, effect.ms));
        }
    }
    
    matches(action, pattern) {
        if (typeof pattern === 'string') return action.type === pattern;
        if (typeof pattern === 'function') return pattern(action);
        return true;
    }
}

// Usage
const { call, put, take, fork, delay, select, race } = effects;

function* fetchUserSaga(userId) {
    try {
        yield put({ type: 'FETCH_START' });
        const user = yield call(fetch, \`/api/users/\${userId}\`);
        yield put({ type: 'FETCH_SUCCESS', payload: user });
    } catch (error) {
        yield put({ type: 'FETCH_ERROR', payload: error });
    }
}

function* watchFetchUser() {
    while (true) {
        const action = yield take('FETCH_USER_REQUEST');
        yield fork(fetchUserSaga, action.payload);
    }
}
\`\`\``
        }
    ]
};

module.exports = generatorQuestions;
