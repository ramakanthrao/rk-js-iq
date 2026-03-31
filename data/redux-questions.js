const reduxQuestions = {
    easy: [
        {
            id: 1,
            question: "What is Redux and why would you use it?",
            answer: `## What is Redux?

Redux is a predictable state management library for JavaScript applications.

**Core Concepts:**
- **Single Source of Truth**: One store holds all state
- **State is Read-Only**: Only actions can change state
- **Pure Reducers**: Changes made with pure functions

**When to Use Redux:**
- Complex state shared across many components
- State needs to be accessed by non-related components
- State updates follow complex logic
- Large application with many developers

**When NOT to Use Redux:**
- Simple apps with minimal state
- State mostly local to components
- React Context is sufficient

\`\`\`jsx
// Basic Redux flow
Action → Reducer → Store → UI
\`\`\``
        },
        {
            id: 2,
            question: "What are the three principles of Redux?",
            answer: `## Three Principles of Redux

**1. Single Source of Truth**
\`\`\`javascript
const store = createStore(reducer);
// All state in one store
console.log(store.getState());
\`\`\`

**2. State is Read-Only**
\`\`\`javascript
// Can't modify state directly
// Must dispatch an action
store.dispatch({ type: 'INCREMENT' });
\`\`\`

**3. Changes with Pure Functions**
\`\`\`javascript
// Reducers are pure functions
function reducer(state = 0, action) {
    switch (action.type) {
        case 'INCREMENT':
            return state + 1;  // Return new state
        default:
            return state;
    }
}
\`\`\`

**Pure Function Rules:**
- Same input → Same output
- No side effects
- No mutations`
        },
        {
            id: 3,
            question: "What is an action in Redux?",
            answer: `## Redux Actions

Actions are plain objects that describe what happened.

**Basic Action:**
\`\`\`javascript
{
    type: 'ADD_TODO',
    payload: {
        id: 1,
        text: 'Learn Redux'
    }
}
\`\`\`

**Action Creator:**
\`\`\`javascript
function addTodo(text) {
    return {
        type: 'ADD_TODO',
        payload: {
            id: Date.now(),
            text
        }
    };
}

// Usage
store.dispatch(addTodo('Learn Redux'));
\`\`\`

**Action Types (Constants):**
\`\`\`javascript
// actionTypes.js
export const ADD_TODO = 'ADD_TODO';
export const REMOVE_TODO = 'REMOVE_TODO';
export const TOGGLE_TODO = 'TOGGLE_TODO';

// action creator
import { ADD_TODO } from './actionTypes';

export const addTodo = (text) => ({
    type: ADD_TODO,
    payload: { text }
});
\`\`\`

**Rules:**
- Must have a \`type\` property
- \`type\` should be a string
- Can have optional \`payload\``
        },
        {
            id: 4,
            question: "What is a reducer in Redux?",
            answer: `## Redux Reducers

Reducers specify how state changes in response to actions.

**Basic Reducer:**
\`\`\`javascript
const initialState = {
    todos: [],
    filter: 'all'
};

function todoReducer(state = initialState, action) {
    switch (action.type) {
        case 'ADD_TODO':
            return {
                ...state,
                todos: [...state.todos, action.payload]
            };
        case 'TOGGLE_TODO':
            return {
                ...state,
                todos: state.todos.map(todo =>
                    todo.id === action.payload
                        ? { ...todo, completed: !todo.completed }
                        : todo
                )
            };
        case 'SET_FILTER':
            return {
                ...state,
                filter: action.payload
            };
        default:
            return state;
    }
}
\`\`\`

**Reducer Rules:**
- Pure function (no side effects)
- Never mutate state
- Return new state object
- Handle unknown actions with default`
        },
        {
            id: 5,
            question: "What is the Redux store?",
            answer: `## Redux Store

The store holds the application state and provides methods to access/update it.

**Creating a Store:**
\`\`\`javascript
import { createStore } from 'redux';
import rootReducer from './reducers';

const store = createStore(rootReducer);
\`\`\`

**Store Methods:**
\`\`\`javascript
// Get current state
store.getState();

// Dispatch an action
store.dispatch({ type: 'INCREMENT' });

// Subscribe to changes
const unsubscribe = store.subscribe(() => {
    console.log('State changed:', store.getState());
});

// Unsubscribe
unsubscribe();
\`\`\`

**With Redux Toolkit (Recommended):**
\`\`\`javascript
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
    reducer: {
        todos: todosReducer,
        user: userReducer
    }
});
\`\`\`

The store is typically created once and provided to the app via \`<Provider>\`.`
        },
        {
            id: 6,
            question: "How do you connect React components to Redux?",
            answer: `## Connecting React to Redux

**Provider Setup:**
\`\`\`jsx
import { Provider } from 'react-redux';
import store from './store';

function App() {
    return (
        <Provider store={store}>
            <MyApp />
        </Provider>
    );
}
\`\`\`

**Using Hooks (Recommended):**
\`\`\`jsx
import { useSelector, useDispatch } from 'react-redux';

function TodoList() {
    // Select state
    const todos = useSelector(state => state.todos);
    const dispatch = useDispatch();
    
    const handleAdd = () => {
        dispatch({ type: 'ADD_TODO', payload: { text: 'New' } });
    };
    
    return (
        <ul>
            {todos.map(todo => <li key={todo.id}>{todo.text}</li>)}
            <button onClick={handleAdd}>Add</button>
        </ul>
    );
}
\`\`\`

**Legacy connect() HOC:**
\`\`\`jsx
import { connect } from 'react-redux';

const mapStateToProps = state => ({ todos: state.todos });
const mapDispatchToProps = { addTodo };

export default connect(mapStateToProps, mapDispatchToProps)(TodoList);
\`\`\``
        },
        {
            id: 7,
            question: "What is useSelector and useDispatch?",
            answer: `## useSelector and useDispatch Hooks

**useSelector:**
\`\`\`jsx
import { useSelector } from 'react-redux';

function Component() {
    // Select single value
    const count = useSelector(state => state.counter.value);
    
    // Select with computation
    const completedTodos = useSelector(state => 
        state.todos.filter(t => t.completed)
    );
    
    // Multiple selectors
    const user = useSelector(state => state.user);
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
    
    return <div>{count}</div>;
}
\`\`\`

**useDispatch:**
\`\`\`jsx
import { useDispatch } from 'react-redux';
import { increment, decrement, addTodo } from './actions';

function Component() {
    const dispatch = useDispatch();
    
    // Dispatch action object
    const handleClick = () => {
        dispatch({ type: 'INCREMENT' });
    };
    
    // Dispatch action creator
    const handleAdd = () => {
        dispatch(addTodo('New todo'));
    };
    
    return <button onClick={handleClick}>+</button>;
}
\`\`\`

**Performance Tip:**
\`\`\`jsx
// Use shallowEqual for object returns
import { shallowEqual } from 'react-redux';
const data = useSelector(state => ({
    a: state.a,
    b: state.b
}), shallowEqual);
\`\`\``
        },
        {
            id: 8,
            question: "What is Redux Toolkit and why use it?",
            answer: `## Redux Toolkit (RTK)

Redux Toolkit is the official, recommended way to write Redux logic.

**Why RTK:**
- Less boilerplate code
- Built-in Immer for immutability
- Includes Redux Thunk
- Better TypeScript support
- Dev tools configured

**createSlice:**
\`\`\`javascript
import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
    name: 'todos',
    initialState: [],
    reducers: {
        addTodo: (state, action) => {
            // Can "mutate" with Immer
            state.push(action.payload);
        },
        toggleTodo: (state, action) => {
            const todo = state.find(t => t.id === action.payload);
            if (todo) todo.completed = !todo.completed;
        },
        removeTodo: (state, action) => {
            return state.filter(t => t.id !== action.payload);
        }
    }
});

export const { addTodo, toggleTodo, removeTodo } = todosSlice.actions;
export default todosSlice.reducer;
\`\`\`

**configureStore:**
\`\`\`javascript
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
    reducer: {
        todos: todosReducer
    }
});
\`\`\``
        },
        {
            id: 9,
            question: "What is combineReducers?",
            answer: `## combineReducers

Combines multiple reducers into a single root reducer.

**Without combineReducers:**
\`\`\`javascript
// Manual combination
function rootReducer(state = {}, action) {
    return {
        todos: todosReducer(state.todos, action),
        user: userReducer(state.user, action),
        ui: uiReducer(state.ui, action)
    };
}
\`\`\`

**With combineReducers:**
\`\`\`javascript
import { combineReducers } from 'redux';

const rootReducer = combineReducers({
    todos: todosReducer,
    user: userReducer,
    ui: uiReducer
});

// State shape:
// {
//     todos: [...],
//     user: {...},
//     ui: {...}
// }
\`\`\`

**With Redux Toolkit:**
\`\`\`javascript
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
    reducer: {
        todos: todosReducer,
        user: userReducer,
        ui: uiReducer
    }
});
// Automatically combines reducers
\`\`\`

Each reducer manages its own slice of state.`
        },
        {
            id: 10,
            question: "What is the difference between action and action creator?",
            answer: `## Action vs Action Creator

**Action:**
A plain JavaScript object describing what happened.
\`\`\`javascript
// Action object
{
    type: 'ADD_TODO',
    payload: { id: 1, text: 'Learn Redux' }
}
\`\`\`

**Action Creator:**
A function that returns an action object.
\`\`\`javascript
// Action creator function
function addTodo(text) {
    return {
        type: 'ADD_TODO',
        payload: {
            id: Date.now(),
            text,
            completed: false
        }
    };
}

// Usage
dispatch(addTodo('Learn Redux'));
\`\`\`

**Benefits of Action Creators:**
- Reusable
- Can include logic
- Easier testing
- Type safety with TypeScript

**With Redux Toolkit:**
\`\`\`javascript
const todosSlice = createSlice({
    name: 'todos',
    initialState: [],
    reducers: {
        addTodo: (state, action) => {
            state.push(action.payload);
        }
    }
});

// Auto-generated action creator
todosSlice.actions.addTodo({ text: 'Learn' });
// Returns: { type: 'todos/addTodo', payload: { text: 'Learn' } }
\`\`\``
        }
    ],
    medium: [
        {
            id: 11,
            question: "What is Redux Thunk and how does it work?",
            answer: `## Redux Thunk

Thunk middleware allows action creators to return functions instead of actions.

**Basic Thunk:**
\`\`\`javascript
// Action creator returns a function
function fetchUser(userId) {
    return async (dispatch, getState) => {
        dispatch({ type: 'FETCH_USER_START' });
        
        try {
            const response = await fetch(\`/api/users/\${userId}\`);
            const user = await response.json();
            
            dispatch({ 
                type: 'FETCH_USER_SUCCESS', 
                payload: user 
            });
        } catch (error) {
            dispatch({ 
                type: 'FETCH_USER_ERROR', 
                payload: error.message 
            });
        }
    };
}

// Usage
dispatch(fetchUser(123));
\`\`\`

**With Redux Toolkit (createAsyncThunk):**
\`\`\`javascript
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const fetchUser = createAsyncThunk(
    'users/fetchUser',
    async (userId, { rejectWithValue }) => {
        try {
            const response = await fetch(\`/api/users/\${userId}\`);
            return response.json();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const userSlice = createSlice({
    name: 'user',
    initialState: { user: null, loading: false, error: null },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});
\`\`\``
        },
        {
            id: 12,
            question: "What is Redux Saga and how does it differ from Thunk?",
            answer: `## Redux Saga

Redux Saga uses generator functions to handle side effects.

**Basic Saga:**
\`\`\`javascript
import { call, put, takeEvery } from 'redux-saga/effects';

function* fetchUserSaga(action) {
    try {
        yield put({ type: 'FETCH_USER_START' });
        
        const user = yield call(
            fetch, 
            \`/api/users/\${action.payload}\`
        );
        
        yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
    } catch (error) {
        yield put({ type: 'FETCH_USER_ERROR', payload: error });
    }
}

function* watchFetchUser() {
    yield takeEvery('FETCH_USER_REQUEST', fetchUserSaga);
}

export default function* rootSaga() {
    yield all([
        watchFetchUser()
    ]);
}
\`\`\`

**Thunk vs Saga:**

| Feature | Thunk | Saga |
|---------|-------|------|
| Learning curve | Easy | Steeper |
| Testing | Harder | Easier |
| Complexity handling | Basic | Advanced |
| Cancellation | Manual | Built-in |
| Race conditions | Manual | Built-in |
| Use case | Simple async | Complex flows |

**Saga Effects:**
- \`call\` - Call a function
- \`put\` - Dispatch an action
- \`take\` - Wait for an action
- \`takeEvery\` - Handle every action
- \`takeLatest\` - Handle latest only`
        },
        {
            id: 13,
            question: "What are generator functions and how are they used in Sagas?",
            answer: `## Generator Functions in Sagas

**Generator Basics:**
\`\`\`javascript
function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = numberGenerator();
gen.next(); // { value: 1, done: false }
gen.next(); // { value: 2, done: false }
gen.next(); // { value: 3, done: false }
gen.next(); // { value: undefined, done: true }
\`\`\`

**In Redux Saga:**
\`\`\`javascript
import { call, put, takeLatest, select, delay } from 'redux-saga/effects';

function* fetchDataSaga(action) {
    // Pause and wait for API call
    const data = yield call(api.fetchData, action.payload);
    
    // Get current state
    const currentUser = yield select(state => state.user);
    
    // Dispatch action
    yield put({ type: 'DATA_LOADED', payload: data });
    
    // Delay
    yield delay(1000);
    
    // Conditional logic
    if (data.needsRefresh) {
        yield put({ type: 'REFRESH_DATA' });
    }
}

function* rootSaga() {
    yield takeLatest('FETCH_DATA_REQUEST', fetchDataSaga);
}
\`\`\`

**Why Generators for Sagas:**
- Pausable/resumable execution
- Easy to test (just check yielded values)
- Synchronous-looking async code
- Built-in cancellation support`
        },
        {
            id: 14,
            question: "How do you handle loading and error states in Redux?",
            answer: `## Loading & Error States

**State Structure:**
\`\`\`javascript
const initialState = {
    data: null,
    loading: false,
    error: null
};
\`\`\`

**With Redux Toolkit:**
\`\`\`javascript
const fetchUsers = createAsyncThunk('users/fetch', async () => {
    const response = await fetch('/api/users');
    return response.json();
});

const usersSlice = createSlice({
    name: 'users',
    initialState: {
        users: [],
        status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.users = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            });
    }
});
\`\`\`

**Component Usage:**
\`\`\`jsx
function UserList() {
    const { users, status, error } = useSelector(state => state.users);
    const dispatch = useDispatch();
    
    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchUsers());
        }
    }, [status, dispatch]);
    
    if (status === 'loading') return <Spinner />;
    if (status === 'failed') return <Error message={error} />;
    
    return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\`\`\``
        },
        {
            id: 15,
            question: "What are selectors and how do you use them?",
            answer: `## Redux Selectors

Selectors are functions that extract and compute derived state.

**Basic Selectors:**
\`\`\`javascript
// Simple selector
const selectTodos = state => state.todos;
const selectFilter = state => state.filter;

// Computed selector
const selectCompletedTodos = state => 
    state.todos.filter(todo => todo.completed);

// Usage in component
const todos = useSelector(selectTodos);
\`\`\`

**Reselect (Memoized Selectors):**
\`\`\`javascript
import { createSelector } from '@reduxjs/toolkit';

const selectTodos = state => state.todos.items;
const selectFilter = state => state.todos.filter;

// Memoized: only recalculates when inputs change
const selectFilteredTodos = createSelector(
    [selectTodos, selectFilter],
    (todos, filter) => {
        switch (filter) {
            case 'completed':
                return todos.filter(t => t.completed);
            case 'active':
                return todos.filter(t => !t.completed);
            default:
                return todos;
        }
    }
);

// Parameterized selector
const selectTodoById = createSelector(
    [selectTodos, (state, id) => id],
    (todos, id) => todos.find(t => t.id === id)
);

// Usage
const todo = useSelector(state => selectTodoById(state, todoId));
\`\`\`

**Benefits:**
- Performance (memoization)
- Reusability
- Testability
- Encapsulation of state shape`
        },
        {
            id: 16,
            question: "How do you normalize state in Redux?",
            answer: `## State Normalization

Store data in a flat structure with IDs for relationships.

**Problem - Nested Data:**
\`\`\`javascript
// Hard to update, duplicate data
{
    posts: [
        {
            id: 1,
            title: 'Post 1',
            author: { id: 1, name: 'John' },
            comments: [
                { id: 1, text: 'Great!', author: { id: 2, name: 'Jane' } }
            ]
        }
    ]
}
\`\`\`

**Solution - Normalized:**
\`\`\`javascript
{
    entities: {
        users: {
            1: { id: 1, name: 'John' },
            2: { id: 2, name: 'Jane' }
        },
        posts: {
            1: { id: 1, title: 'Post 1', authorId: 1, commentIds: [1] }
        },
        comments: {
            1: { id: 1, text: 'Great!', authorId: 2, postId: 1 }
        }
    },
    ids: {
        users: [1, 2],
        posts: [1],
        comments: [1]
    }
}
\`\`\`

**With Redux Toolkit:**
\`\`\`javascript
import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';

const usersAdapter = createEntityAdapter();

const usersSlice = createSlice({
    name: 'users',
    initialState: usersAdapter.getInitialState(),
    reducers: {
        addUser: usersAdapter.addOne,
        addUsers: usersAdapter.addMany,
        updateUser: usersAdapter.updateOne,
        removeUser: usersAdapter.removeOne
    }
});

// Selectors
const { selectAll, selectById } = usersAdapter.getSelectors(
    state => state.users
);
\`\`\``
        },
        {
            id: 17,
            question: "What is Redux middleware and how do you create one?",
            answer: `## Redux Middleware

Middleware intercepts actions before they reach the reducer.

**Middleware Flow:**
\`\`\`
Action → Middleware1 → Middleware2 → ... → Reducer → Store
\`\`\`

**Creating Middleware:**
\`\`\`javascript
// Logger middleware
const logger = store => next => action => {
    console.log('Dispatching:', action);
    const result = next(action);
    console.log('Next state:', store.getState());
    return result;
};

// Error tracking
const errorTracker = store => next => action => {
    try {
        return next(action);
    } catch (error) {
        console.error('Error:', error);
        trackError(error, action);
        throw error;
    }
};

// Analytics
const analytics = store => next => action => {
    if (action.meta?.track) {
        trackEvent(action.type, action.payload);
    }
    return next(action);
};
\`\`\`

**Applying Middleware:**
\`\`\`javascript
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(logger, analytics)
});
\`\`\`

**Common Middlewares:**
- Redux Thunk (async actions)
- Redux Saga (complex async)
- Redux Logger (debugging)
- Redux Persist (storage)`
        },
        {
            id: 18,
            question: "How do you handle forms with Redux?",
            answer: `## Forms with Redux

**Approach 1: Local State (Recommended for simple forms)**
\`\`\`jsx
function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(login({ email, password }));
    };
    
    return (
        <form onSubmit={handleSubmit}>
            <input value={email} onChange={e => setEmail(e.target.value)} />
            <input value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    );
}
\`\`\`

**Approach 2: Redux State (Complex forms)**
\`\`\`javascript
const formSlice = createSlice({
    name: 'form',
    initialState: {
        values: { name: '', email: '' },
        errors: {},
        touched: {},
        isSubmitting: false
    },
    reducers: {
        setField: (state, action) => {
            state.values[action.payload.field] = action.payload.value;
        },
        setError: (state, action) => {
            state.errors[action.payload.field] = action.payload.error;
        },
        setTouched: (state, action) => {
            state.touched[action.payload] = true;
        },
        resetForm: (state) => {
            return formSlice.getInitialState();
        }
    }
});
\`\`\`

**Approach 3: React Hook Form + Redux**
\`\`\`jsx
import { useForm } from 'react-hook-form';

function Form() {
    const { register, handleSubmit } = useForm();
    const dispatch = useDispatch();
    
    const onSubmit = (data) => {
        dispatch(submitForm(data));
    };
    
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register('name')} />
        </form>
    );
}
\`\`\``
        },
        {
            id: 19,
            question: "What are the takeEvery, takeLatest, and takeLeading effects in Redux Saga?",
            answer: `## Saga Watcher Effects

**takeEvery:**
Handles every dispatched action.
\`\`\`javascript
function* watchFetchUser() {
    yield takeEvery('FETCH_USER', fetchUserSaga);
}
// Dispatching FETCH_USER 3 times = 3 concurrent sagas
\`\`\`

**takeLatest:**
Cancels previous saga, runs only latest.
\`\`\`javascript
function* watchSearch() {
    yield takeLatest('SEARCH_REQUEST', searchSaga);
}
// User types fast: only last search runs
// Good for: search, autocomplete
\`\`\`

**takeLeading:**
Ignores subsequent actions while saga is running.
\`\`\`javascript
function* watchSubmit() {
    yield takeLeading('SUBMIT_FORM', submitSaga);
}
// Prevents double submission
// Good for: form submits, payments
\`\`\`

**Comparison:**
| Effect | Concurrent | Cancels | Use Case |
|--------|-----------|---------|----------|
| takeEvery | Yes | No | Load independent items |
| takeLatest | No | Yes | Search, filters |
| takeLeading | No | No | Submit, payment |

**Advanced: Custom Logic**
\`\`\`javascript
function* watchWithDebounce() {
    yield debounce(300, 'SEARCH', searchSaga);
}

function* watchWithThrottle() {
    yield throttle(1000, 'SCROLL', handleScrollSaga);
}
\`\`\``
        },
        {
            id: 20,
            question: "How do you test Redux logic?",
            answer: `## Testing Redux

**Testing Reducers:**
\`\`\`javascript
import todosReducer, { addTodo, toggleTodo } from './todosSlice';

describe('todosReducer', () => {
    it('should handle initial state', () => {
        expect(todosReducer(undefined, { type: 'unknown' })).toEqual([]);
    });
    
    it('should handle addTodo', () => {
        const actual = todosReducer([], addTodo({ id: 1, text: 'Test' }));
        expect(actual).toHaveLength(1);
        expect(actual[0].text).toBe('Test');
    });
    
    it('should handle toggleTodo', () => {
        const initial = [{ id: 1, text: 'Test', completed: false }];
        const actual = todosReducer(initial, toggleTodo(1));
        expect(actual[0].completed).toBe(true);
    });
});
\`\`\`

**Testing Selectors:**
\`\`\`javascript
import { selectCompletedTodos } from './selectors';

test('selectCompletedTodos', () => {
    const state = {
        todos: [
            { id: 1, completed: true },
            { id: 2, completed: false }
        ]
    };
    expect(selectCompletedTodos(state)).toHaveLength(1);
});
\`\`\`

**Testing Thunks:**
\`\`\`javascript
import { fetchUsers } from './usersSlice';

test('fetchUsers thunk', async () => {
    const dispatch = jest.fn();
    const getState = jest.fn();
    
    await fetchUsers()(dispatch, getState, undefined);
    
    expect(dispatch).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'users/fetch/pending' })
    );
});
\`\`\`

**Testing Connected Components:**
\`\`\`jsx
import { renderWithProviders } from './test-utils';

test('renders with redux', () => {
    renderWithProviders(<Counter />, {
        preloadedState: { counter: { value: 5 } }
    });
    expect(screen.getByText('5')).toBeInTheDocument();
});
\`\`\``
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you implement optimistic updates with Redux?",
            answer: `## Optimistic Updates

Update UI immediately, then sync with server.

**With Redux Toolkit:**
\`\`\`javascript
const todosSlice = createSlice({
    name: 'todos',
    initialState: {
        items: [],
        pendingUpdates: {}
    },
    reducers: {
        // Optimistic update
        toggleTodoOptimistic: (state, action) => {
            const todo = state.items.find(t => t.id === action.payload);
            if (todo) {
                state.pendingUpdates[todo.id] = todo.completed;
                todo.completed = !todo.completed;
            }
        },
        // Confirm success
        toggleTodoSuccess: (state, action) => {
            delete state.pendingUpdates[action.payload];
        },
        // Rollback on failure
        toggleTodoRollback: (state, action) => {
            const { id } = action.payload;
            const todo = state.items.find(t => t.id === id);
            if (todo && state.pendingUpdates[id] !== undefined) {
                todo.completed = state.pendingUpdates[id];
                delete state.pendingUpdates[id];
            }
        }
    }
});

// Thunk
const toggleTodo = (id) => async (dispatch) => {
    dispatch(toggleTodoOptimistic(id));
    
    try {
        await api.toggleTodo(id);
        dispatch(toggleTodoSuccess(id));
    } catch (error) {
        dispatch(toggleTodoRollback({ id, error: error.message }));
    }
};
\`\`\`

**With Redux Saga:**
\`\`\`javascript
function* toggleTodoSaga(action) {
    const { id } = action.payload;
    const previousState = yield select(state => 
        state.todos.items.find(t => t.id === id)
    );
    
    yield put({ type: 'TOGGLE_OPTIMISTIC', payload: id });
    
    try {
        yield call(api.toggleTodo, id);
        yield put({ type: 'TOGGLE_SUCCESS', payload: id });
    } catch (error) {
        yield put({ type: 'TOGGLE_ROLLBACK', payload: previousState });
    }
}
\`\`\``
        },
        {
            id: 22,
            question: "How do you implement Redux Saga channels and event channels?",
            answer: `## Redux Saga Channels

**Basic Channel:**
\`\`\`javascript
import { channel, take, put, call } from 'redux-saga/effects';

function* watchRequests() {
    const requestChannel = yield call(channel);
    
    // Spawn workers
    for (let i = 0; i < 3; i++) {
        yield fork(handleRequest, requestChannel);
    }
    
    while (true) {
        const action = yield take('REQUEST');
        yield put(requestChannel, action);
    }
}

function* handleRequest(chan) {
    while (true) {
        const action = yield take(chan);
        yield call(api.process, action.payload);
    }
}
\`\`\`

**Event Channel (External Events):**
\`\`\`javascript
import { eventChannel, END } from 'redux-saga';

function createWebSocketChannel(socket) {
    return eventChannel(emitter => {
        socket.onmessage = (event) => {
            emitter(JSON.parse(event.data));
        };
        
        socket.onclose = () => {
            emitter(END);
        };
        
        // Return unsubscribe function
        return () => socket.close();
    });
}

function* watchWebSocket() {
    const socket = new WebSocket('ws://example.com');
    const channel = yield call(createWebSocketChannel, socket);
    
    try {
        while (true) {
            const message = yield take(channel);
            yield put({ type: 'MESSAGE_RECEIVED', payload: message });
        }
    } finally {
        channel.close();
    }
}
\`\`\`

**Use Cases:**
- Rate limiting requests
- WebSocket connections
- Scroll/resize events
- Worker pool patterns`
        },
        {
            id: 23,
            question: "How do you handle complex async flows with Redux Saga?",
            answer: `## Complex Async Flows

**Parallel Execution:**
\`\`\`javascript
import { all, call, put } from 'redux-saga/effects';

function* fetchDashboardData() {
    yield put({ type: 'LOADING_START' });
    
    const [users, posts, stats] = yield all([
        call(api.fetchUsers),
        call(api.fetchPosts),
        call(api.fetchStats)
    ]);
    
    yield put({ type: 'DASHBOARD_LOADED', payload: { users, posts, stats } });
}
\`\`\`

**Race Conditions:**
\`\`\`javascript
import { race, take, put, call, delay } from 'redux-saga/effects';

function* fetchWithTimeout() {
    const { response, timeout } = yield race({
        response: call(api.fetchData),
        timeout: delay(5000)
    });
    
    if (timeout) {
        yield put({ type: 'FETCH_TIMEOUT' });
    } else {
        yield put({ type: 'FETCH_SUCCESS', payload: response });
    }
}

// Cancel on user action
function* cancellableFetch() {
    const { response, cancel } = yield race({
        response: call(api.fetchData),
        cancel: take('CANCEL_FETCH')
    });
    
    if (cancel) {
        yield put({ type: 'FETCH_CANCELLED' });
    }
}
\`\`\`

**Sequential with Dependencies:**
\`\`\`javascript
function* checkoutFlow() {
    const cart = yield select(state => state.cart);
    
    // Step 1: Validate inventory
    const inventory = yield call(api.checkInventory, cart.items);
    if (!inventory.available) {
        yield put({ type: 'CHECKOUT_FAILED', payload: 'Out of stock' });
        return;
    }
    
    // Step 2: Process payment
    const payment = yield call(api.processPayment, cart.total);
    if (!payment.success) {
        yield put({ type: 'PAYMENT_FAILED' });
        return;
    }
    
    // Step 3: Create order
    const order = yield call(api.createOrder, { cart, payment });
    yield put({ type: 'ORDER_SUCCESS', payload: order });
}
\`\`\``
        },
        {
            id: 24,
            question: "How do you implement undo/redo functionality with Redux?",
            answer: `## Undo/Redo with Redux

**Higher-Order Reducer:**
\`\`\`javascript
function undoable(reducer) {
    const initialState = {
        past: [],
        present: reducer(undefined, {}),
        future: []
    };
    
    return function (state = initialState, action) {
        const { past, present, future } = state;
        
        switch (action.type) {
            case 'UNDO':
                if (past.length === 0) return state;
                return {
                    past: past.slice(0, -1),
                    present: past[past.length - 1],
                    future: [present, ...future]
                };
                
            case 'REDO':
                if (future.length === 0) return state;
                return {
                    past: [...past, present],
                    present: future[0],
                    future: future.slice(1)
                };
                
            default:
                const newPresent = reducer(present, action);
                if (present === newPresent) return state;
                
                return {
                    past: [...past, present],
                    present: newPresent,
                    future: []
                };
        }
    };
}

// Usage
const undoableTodos = undoable(todosReducer);
\`\`\`

**With Redux Toolkit:**
\`\`\`javascript
import { createSlice, current } from '@reduxjs/toolkit';

const editorSlice = createSlice({
    name: 'editor',
    initialState: {
        past: [],
        present: { content: '' },
        future: []
    },
    reducers: {
        updateContent: (state, action) => {
            state.past.push(current(state.present));
            state.present.content = action.payload;
            state.future = [];
        },
        undo: (state) => {
            if (state.past.length > 0) {
                state.future.unshift(current(state.present));
                state.present = state.past.pop();
            }
        },
        redo: (state) => {
            if (state.future.length > 0) {
                state.past.push(current(state.present));
                state.present = state.future.shift();
            }
        }
    }
});
\`\`\``
        },
        {
            id: 25,
            question: "How do you implement Redux persist for offline support?",
            answer: `## Redux Persist

**Basic Setup:**
\`\`\`javascript
import { configureStore } from '@reduxjs/toolkit';
import { 
    persistStore, 
    persistReducer,
    FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const persistConfig = {
    key: 'root',
    version: 1,
    storage,
    whitelist: ['user', 'settings'], // Only persist these
    // Or blacklist: ['temporary']   // Persist all except these
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
            }
        })
});

const persistor = persistStore(store);
\`\`\`

**App Setup:**
\`\`\`jsx
import { PersistGate } from 'redux-persist/integration/react';

function App() {
    return (
        <Provider store={store}>
            <PersistGate loading={<Loading />} persistor={persistor}>
                <MyApp />
            </PersistGate>
        </Provider>
    );
}
\`\`\`

**Migrations:**
\`\`\`javascript
const migrations = {
    0: (state) => ({ ...state }),
    1: (state) => ({
        ...state,
        user: { ...state.user, newField: 'default' }
    })
};

const persistConfig = {
    key: 'root',
    version: 1,
    storage,
    migrate: createMigrate(migrations, { debug: false })
};
\`\`\``
        },
        {
            id: 26,
            question: "How do you handle WebSocket connections with Redux?",
            answer: `## WebSocket with Redux

**Middleware Approach:**
\`\`\`javascript
const createWebSocketMiddleware = (url) => {
    let socket = null;
    
    return store => next => action => {
        switch (action.type) {
            case 'WS_CONNECT':
                if (socket !== null) socket.close();
                
                socket = new WebSocket(url);
                
                socket.onopen = () => {
                    store.dispatch({ type: 'WS_CONNECTED' });
                };
                
                socket.onmessage = (event) => {
                    const data = JSON.parse(event.data);
                    store.dispatch({ type: 'WS_MESSAGE', payload: data });
                };
                
                socket.onclose = () => {
                    store.dispatch({ type: 'WS_DISCONNECTED' });
                };
                
                break;
                
            case 'WS_SEND':
                if (socket !== null) {
                    socket.send(JSON.stringify(action.payload));
                }
                break;
                
            case 'WS_DISCONNECT':
                if (socket !== null) {
                    socket.close();
                }
                socket = null;
                break;
        }
        
        return next(action);
    };
};
\`\`\`

**With Redux Saga:**
\`\`\`javascript
function* websocketSaga() {
    const socket = new WebSocket('ws://example.com');
    const channel = yield call(createSocketChannel, socket);
    
    yield fork(watchOutgoing, socket);
    
    try {
        while (true) {
            const message = yield take(channel);
            yield put({ type: 'WS_MESSAGE', payload: message });
        }
    } finally {
        channel.close();
        socket.close();
    }
}

function* watchOutgoing(socket) {
    while (true) {
        const action = yield take('WS_SEND');
        socket.send(JSON.stringify(action.payload));
    }
}
\`\`\``
        },
        {
            id: 27,
            question: "How do you implement entity adapters with RTK Query?",
            answer: `## RTK Query Entity Adapters

**API Definition:**
\`\`\`javascript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { createEntityAdapter } from '@reduxjs/toolkit';

const usersAdapter = createEntityAdapter();
const initialState = usersAdapter.getInitialState();

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['User'],
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => '/users',
            transformResponse: (response) => {
                return usersAdapter.setAll(initialState, response);
            },
            providesTags: (result) =>
                result
                    ? [
                        ...result.ids.map(id => ({ type: 'User', id })),
                        { type: 'User', id: 'LIST' }
                      ]
                    : [{ type: 'User', id: 'LIST' }]
        }),
        addUser: builder.mutation({
            query: (user) => ({
                url: '/users',
                method: 'POST',
                body: user
            }),
            invalidatesTags: [{ type: 'User', id: 'LIST' }]
        }),
        updateUser: builder.mutation({
            query: ({ id, ...patch }) => ({
                url: \`/users/\${id}\`,
                method: 'PATCH',
                body: patch
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'User', id }
            ],
            // Optimistic update
            async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    apiSlice.util.updateQueryData('getUsers', undefined, (draft) => {
                        usersAdapter.updateOne(draft, { id, changes: patch });
                    })
                );
                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo();
                }
            }
        })
    })
});

export const { useGetUsersQuery, useAddUserMutation, useUpdateUserMutation } = apiSlice;
\`\`\``
        },
        {
            id: 28,
            question: "How do you handle authentication flows with Redux?",
            answer: `## Authentication with Redux

**Auth Slice:**
\`\`\`javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const login = createAsyncThunk(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.login(credentials);
            localStorage.setItem('token', response.token);
            return response.user;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const logout = createAsyncThunk('auth/logout', async () => {
    localStorage.removeItem('token');
    await api.logout();
});

export const checkAuth = createAsyncThunk(
    'auth/check',
    async (_, { rejectWithValue }) => {
        const token = localStorage.getItem('token');
        if (!token) return rejectWithValue('No token');
        
        try {
            const user = await api.getMe();
            return user;
        } catch {
            localStorage.removeItem('token');
            return rejectWithValue('Invalid token');
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        isAuthenticated: false,
        isLoading: true,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(login.fulfilled, (state, action) => {
                state.user = action.payload;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(login.rejected, (state, action) => {
                state.error = action.payload;
            })
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.user = action.payload;
                state.isAuthenticated = true;
                state.isLoading = false;
            })
            .addCase(checkAuth.rejected, (state) => {
                state.isLoading = false;
            });
    }
});
\`\`\`

**Protected Route:**
\`\`\`jsx
function ProtectedRoute({ children }) {
    const { isAuthenticated, isLoading } = useSelector(state => state.auth);
    
    if (isLoading) return <Loading />;
    if (!isAuthenticated) return <Navigate to="/login" />;
    
    return children;
}
\`\`\``
        },
        {
            id: 29,
            question: "How do you implement feature flags with Redux?",
            answer: `## Feature Flags with Redux

**Feature Flags Slice:**
\`\`\`javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchFeatureFlags = createAsyncThunk(
    'features/fetch',
    async (userId) => {
        const response = await api.getFeatureFlags(userId);
        return response.flags;
    }
);

const featuresSlice = createSlice({
    name: 'features',
    initialState: {
        flags: {},
        isLoaded: false
    },
    reducers: {
        overrideFlag: (state, action) => {
            state.flags[action.payload.flag] = action.payload.value;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchFeatureFlags.fulfilled, (state, action) => {
            state.flags = action.payload;
            state.isLoaded = true;
        });
    }
});

// Selectors
export const selectFeatureFlag = (state, flagName) => 
    state.features.flags[flagName] ?? false;

export const selectIsFeatureEnabled = (flagName) => (state) =>
    selectFeatureFlag(state, flagName);
\`\`\`

**Feature Flag Hook:**
\`\`\`jsx
function useFeatureFlag(flagName) {
    return useSelector(state => selectFeatureFlag(state, flagName));
}

// Usage
function Dashboard() {
    const showNewUI = useFeatureFlag('new_dashboard_ui');
    const showBeta = useFeatureFlag('beta_features');
    
    return (
        <div>
            {showNewUI ? <NewDashboard /> : <OldDashboard />}
            {showBeta && <BetaFeatures />}
        </div>
    );
}
\`\`\`

**Feature Flag Provider:**
\`\`\`jsx
function FeatureGate({ flag, children, fallback = null }) {
    const isEnabled = useFeatureFlag(flag);
    return isEnabled ? children : fallback;
}

// Usage
<FeatureGate flag="new_checkout" fallback={<OldCheckout />}>
    <NewCheckout />
</FeatureGate>
\`\`\``
        },
        {
            id: 30,
            question: "How do you handle real-time data synchronization with Redux?",
            answer: `## Real-Time Data Sync

**RTK Query with WebSocket:**
\`\`\`javascript
const apiSlice = createApi({
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    endpoints: (builder) => ({
        getMessages: builder.query({
            query: (roomId) => \`/rooms/\${roomId}/messages\`,
            async onCacheEntryAdded(
                roomId,
                { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
            ) {
                const ws = new WebSocket(\`ws://api/rooms/\${roomId}\`);
                
                try {
                    await cacheDataLoaded;
                    
                    ws.addEventListener('message', (event) => {
                        const message = JSON.parse(event.data);
                        updateCachedData((draft) => {
                            draft.push(message);
                        });
                    });
                } catch {}
                
                await cacheEntryRemoved;
                ws.close();
            }
        })
    })
});
\`\`\`

**Saga-Based Sync:**
\`\`\`javascript
function* syncSaga() {
    const channel = yield call(createSyncChannel);
    
    while (true) {
        const { local, remote } = yield race({
            local: take('LOCAL_CHANGE'),
            remote: take(channel)
        });
        
        if (local) {
            yield call(syncToServer, local.payload);
        }
        
        if (remote) {
            yield put({ type: 'REMOTE_UPDATE', payload: remote });
        }
    }
}
\`\`\`

**Optimistic Sync with Conflict Resolution:**
\`\`\`javascript
const syncSlice = createSlice({
    name: 'sync',
    initialState: {
        data: {},
        pendingChanges: [],
        version: 0
    },
    reducers: {
        localChange: (state, action) => {
            const { id, changes } = action.payload;
            state.data[id] = { ...state.data[id], ...changes };
            state.pendingChanges.push({
                id,
                changes,
                timestamp: Date.now()
            });
        },
        serverUpdate: (state, action) => {
            const { id, data, version } = action.payload;
            
            // Check for conflicts
            const pending = state.pendingChanges.find(p => p.id === id);
            if (pending && version > state.version) {
                // Server wins, but keep local pending
                state.data[id] = { ...data, ...pending.changes };
            } else {
                state.data[id] = data;
            }
            state.version = version;
        },
        syncConfirmed: (state, action) => {
            state.pendingChanges = state.pendingChanges.filter(
                p => p.id !== action.payload.id
            );
        }
    }
});
\`\`\``
        }
    ]
};

module.exports = reduxQuestions;
