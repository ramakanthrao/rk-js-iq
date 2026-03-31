const reactRouterQuestions = {
    easy: [
        {
            id: 1,
            question: "What is React Router and when would you use it?",
            answer: `## React Router

React Router is a routing library for React that enables navigation between views.

**Why Use It:**
- Single Page Application (SPA) routing
- URL-based navigation
- Browser history management
- No page refreshes

**Installation:**
\`\`\`bash
npm install react-router-dom
\`\`\`

**Basic Setup:**
\`\`\`jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    );
}
\`\`\`

**Use Cases:**
- Multi-page applications
- Dashboard navigation
- E-commerce product pages
- Blog posts`
        },
        {
            id: 2,
            question: "What is the difference between BrowserRouter and HashRouter?",
            answer: `## BrowserRouter vs HashRouter

| Feature | BrowserRouter | HashRouter |
|---------|---------------|------------|
| URL style | /about | /#/about |
| Server config | Required | Not needed |
| History API | Uses pushState | Hash change |
| SEO | Better | Limited |
| Hosting | Needs server support | Static hosting friendly |

**BrowserRouter:**
\`\`\`jsx
<BrowserRouter>
    <Routes>
        <Route path="/about" element={<About />} />
    </Routes>
</BrowserRouter>
// URL: example.com/about
\`\`\`

**HashRouter:**
\`\`\`jsx
<HashRouter>
    <Routes>
        <Route path="/about" element={<About />} />
    </Routes>
</HashRouter>
// URL: example.com/#/about
\`\`\`

**When to Use HashRouter:**
- GitHub Pages
- Static file servers
- No server-side routing control
- Legacy browser support

**When to Use BrowserRouter:**
- Production apps with server control
- SEO-important sites
- Clean URLs needed`
        },
        {
            id: 3,
            question: "How do you create links in React Router?",
            answer: `## React Router Links

**Link Component:**
\`\`\`jsx
import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/products">Products</Link>
        </nav>
    );
}
\`\`\`

**NavLink with Active State:**
\`\`\`jsx
import { NavLink } from 'react-router-dom';

<NavLink 
    to="/about" 
    className={({ isActive }) => isActive ? 'active' : ''}
>
    About
</NavLink>

// Or with style
<NavLink 
    to="/about" 
    style={({ isActive }) => ({
        color: isActive ? 'red' : 'blue'
    })}
>
    About
</NavLink>
\`\`\`

**Programmatic Navigation:**
\`\`\`jsx
import { useNavigate } from 'react-router-dom';

function Component() {
    const navigate = useNavigate();
    
    const handleClick = () => {
        navigate('/dashboard');
        // Or navigate(-1) to go back
    };
}
\`\`\`

**Don't use \`<a>\` tags** - they cause full page reloads.`
        },
        {
            id: 4,
            question: "How do you handle URL parameters in React Router?",
            answer: `## URL Parameters

**Defining Route with Parameters:**
\`\`\`jsx
<Route path="/users/:userId" element={<UserProfile />} />
<Route path="/products/:category/:productId" element={<Product />} />
\`\`\`

**Accessing Parameters:**
\`\`\`jsx
import { useParams } from 'react-router-dom';

function UserProfile() {
    const { userId } = useParams();
    
    return <h1>User ID: {userId}</h1>;
}

function Product() {
    const { category, productId } = useParams();
    
    return (
        <div>
            <p>Category: {category}</p>
            <p>Product: {productId}</p>
        </div>
    );
}
\`\`\`

**Linking with Parameters:**
\`\`\`jsx
<Link to="/users/123">View User 123</Link>
<Link to={\`/products/\${category}/\${product.id}\`}>
    {product.name}
</Link>
\`\`\`

**Optional Parameters:**
\`\`\`jsx
<Route path="/users/:userId?" element={<Users />} />
\`\`\``
        },
        {
            id: 5,
            question: "What is the useNavigate hook?",
            answer: `## useNavigate Hook

\`useNavigate\` provides programmatic navigation.

\`\`\`jsx
import { useNavigate } from 'react-router-dom';

function LoginForm() {
    const navigate = useNavigate();
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        await login();
        
        // Navigate to dashboard
        navigate('/dashboard');
        
        // Replace current history entry
        navigate('/dashboard', { replace: true });
        
        // Pass state
        navigate('/dashboard', { state: { from: 'login' } });
        
        // Go back
        navigate(-1);
        
        // Go forward
        navigate(1);
    };
    
    return <form onSubmit={handleSubmit}>...</form>;
}
\`\`\`

**Accessing Passed State:**
\`\`\`jsx
import { useLocation } from 'react-router-dom';

function Dashboard() {
    const location = useLocation();
    const { from } = location.state || {};
    
    return <div>Came from: {from}</div>;
}
\`\`\`

**Use Cases:**
- Post-form submission redirect
- Authentication flows
- Conditional navigation`
        },
        {
            id: 6,
            question: "How do you create a 404 Not Found page?",
            answer: `## 404 Not Found Page

**Using Wildcard Route:**
\`\`\`jsx
import { Routes, Route } from 'react-router-dom';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            
            {/* 404 - Must be last */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

function NotFound() {
    return (
        <div>
            <h1>404 - Page Not Found</h1>
            <Link to="/">Go Home</Link>
        </div>
    );
}
\`\`\`

**With Nested Routes:**
\`\`\`jsx
<Routes>
    <Route path="/users" element={<UsersLayout />}>
        <Route index element={<UsersList />} />
        <Route path=":id" element={<UserDetail />} />
        <Route path="*" element={<UserNotFound />} />
    </Route>
    <Route path="*" element={<NotFound />} />
</Routes>
\`\`\`

The \`*\` wildcard matches any path that doesn't match other routes.`
        },
        {
            id: 7,
            question: "What is the difference between Route index and Route path?",
            answer: `## Index Routes vs Path Routes

**Index Route:**
- Renders at parent's path
- Default child route
- No additional path segment

**Path Route:**
- Renders at specified path
- Adds to parent's path

\`\`\`jsx
<Routes>
    <Route path="/products" element={<ProductsLayout />}>
        {/* Index - renders at /products */}
        <Route index element={<ProductsList />} />
        
        {/* Path - renders at /products/new */}
        <Route path="new" element={<NewProduct />} />
        
        {/* Path - renders at /products/123 */}
        <Route path=":id" element={<ProductDetail />} />
    </Route>
</Routes>
\`\`\`

**Example URLs:**
| URL | Rendered Component |
|-----|-------------------|
| /products | ProductsList (index) |
| /products/new | NewProduct |
| /products/123 | ProductDetail |

**Index is useful for:**
- Default content for layout routes
- Dashboard home pages
- List views in CRUD apps`
        },
        {
            id: 8,
            question: "How do you use query parameters (search params)?",
            answer: `## Query Parameters

**Reading Query Parameters:**
\`\`\`jsx
import { useSearchParams } from 'react-router-dom';

function ProductList() {
    const [searchParams, setSearchParams] = useSearchParams();
    
    // URL: /products?category=shoes&sort=price
    const category = searchParams.get('category');  // "shoes"
    const sort = searchParams.get('sort');          // "price"
    
    // Update params
    const handleSort = (newSort) => {
        setSearchParams({ category, sort: newSort });
    };
    
    // Or update specific param
    const handleFilter = (cat) => {
        searchParams.set('category', cat);
        setSearchParams(searchParams);
    };
    
    return (
        <div>
            <select onChange={e => handleSort(e.target.value)}>
                <option value="price">Price</option>
                <option value="name">Name</option>
            </select>
        </div>
    );
}
\`\`\`

**Linking with Query Params:**
\`\`\`jsx
<Link to="/products?category=shoes">Shoes</Link>
<Link to={{ pathname: '/products', search: '?sort=price' }}>
    Sort by Price
</Link>
\`\`\``
        },
        {
            id: 9,
            question: "What is the useLocation hook?",
            answer: `## useLocation Hook

Returns the current location object.

\`\`\`jsx
import { useLocation } from 'react-router-dom';

function CurrentPath() {
    const location = useLocation();
    
    console.log(location.pathname); // "/products/shoes"
    console.log(location.search);   // "?page=2"
    console.log(location.hash);     // "#reviews"
    console.log(location.state);    // { from: "home" }
    console.log(location.key);      // unique key
    
    return <div>Current path: {location.pathname}</div>;
}
\`\`\`

**Use Cases:**

**1. Analytics:**
\`\`\`jsx
useEffect(() => {
    analytics.pageView(location.pathname);
}, [location]);
\`\`\`

**2. Scroll to Top:**
\`\`\`jsx
useEffect(() => {
    window.scrollTo(0, 0);
}, [location.pathname]);
\`\`\`

**3. Conditional Rendering:**
\`\`\`jsx
const location = useLocation();
const isHomePage = location.pathname === '/';
\`\`\`

**4. Preserve State:**
\`\`\`jsx
// Pass state: navigate('/details', { state: { item } })
const { state } = useLocation();
\`\`\``
        },
        {
            id: 10,
            question: "How do you create nested routes?",
            answer: `## Nested Routes

**Route Configuration:**
\`\`\`jsx
<Routes>
    <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
    </Route>
</Routes>
\`\`\`

**Layout Component with Outlet:**
\`\`\`jsx
import { Outlet, Link } from 'react-router-dom';

function DashboardLayout() {
    return (
        <div className="dashboard">
            <nav>
                <Link to="/dashboard">Home</Link>
                <Link to="/dashboard/profile">Profile</Link>
                <Link to="/dashboard/settings">Settings</Link>
            </nav>
            
            <main>
                {/* Child routes render here */}
                <Outlet />
            </main>
        </div>
    );
}
\`\`\`

**URL Mapping:**
| URL | Rendered |
|-----|----------|
| /dashboard | DashboardLayout + DashboardHome |
| /dashboard/profile | DashboardLayout + Profile |
| /dashboard/settings | DashboardLayout + Settings |

The \`<Outlet />\` component is where nested routes render.`
        }
    ],
    medium: [
        {
            id: 11,
            question: "How do you implement protected routes?",
            answer: `## Protected Routes

**Protected Route Component:**
\`\`\`jsx
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './auth-context';

function ProtectedRoute({ children }) {
    const { user, isLoading } = useAuth();
    const location = useLocation();
    
    if (isLoading) {
        return <div>Loading...</div>;
    }
    
    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    
    return children;
}
\`\`\`

**Usage:**
\`\`\`jsx
<Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/public" element={<PublicPage />} />
    
    <Route 
        path="/dashboard" 
        element={
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
        } 
    />
</Routes>
\`\`\`

**Redirect After Login:**
\`\`\`jsx
function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const handleLogin = async () => {
        await login();
        const from = location.state?.from?.pathname || '/dashboard';
        navigate(from, { replace: true });
    };
}
\`\`\``
        },
        {
            id: 12,
            question: "What is the Outlet component and how is it used?",
            answer: `## Outlet Component

\`<Outlet />\` renders child routes in nested routing.

**Layout Route:**
\`\`\`jsx
import { Outlet } from 'react-router-dom';

function AppLayout() {
    return (
        <div className="app">
            <Header />
            <Sidebar />
            <main>
                <Outlet />  {/* Child routes render here */}
            </main>
            <Footer />
        </div>
    );
}
\`\`\`

**Route Configuration:**
\`\`\`jsx
<Routes>
    <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
    </Route>
</Routes>
\`\`\`

**Passing Context to Children:**
\`\`\`jsx
function AppLayout() {
    const [user, setUser] = useState(null);
    
    return (
        <div>
            <Header user={user} />
            <Outlet context={{ user, setUser }} />
        </div>
    );
}

// In child component
import { useOutletContext } from 'react-router-dom';

function Profile() {
    const { user, setUser } = useOutletContext();
    return <div>{user.name}</div>;
}
\`\`\``
        },
        {
            id: 13,
            question: "How do you handle route-based code splitting?",
            answer: `## Route-Based Code Splitting

**Using React.lazy and Suspense:**
\`\`\`jsx
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy load components
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/settings" element={<Settings />} />
            </Routes>
        </Suspense>
    );
}
\`\`\`

**With Error Boundaries:**
\`\`\`jsx
import { ErrorBoundary } from 'react-error-boundary';

function App() {
    return (
        <ErrorBoundary fallback={<div>Error loading page</div>}>
            <Suspense fallback={<Loading />}>
                <Routes>...</Routes>
            </Suspense>
        </ErrorBoundary>
    );
}
\`\`\`

**Named Exports:**
\`\`\`jsx
const Dashboard = lazy(() => 
    import('./pages/Dashboard').then(module => ({
        default: module.Dashboard
    }))
);
\`\`\`

**Benefits:**
- Smaller initial bundle
- Faster first load
- Load code on demand`
        },
        {
            id: 14,
            question: "How do you implement route transitions/animations?",
            answer: `## Route Transitions

**With Framer Motion:**
\`\`\`jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, Routes, Route } from 'react-router-dom';

function AnimatedRoutes() {
    const location = useLocation();
    
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={
                    <PageWrapper>
                        <Home />
                    </PageWrapper>
                } />
                <Route path="/about" element={
                    <PageWrapper>
                        <About />
                    </PageWrapper>
                } />
            </Routes>
        </AnimatePresence>
    );
}

function PageWrapper({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
        >
            {children}
        </motion.div>
    );
}
\`\`\`

**With CSS Transitions:**
\`\`\`css
.page-enter { opacity: 0; }
.page-enter-active { opacity: 1; transition: opacity 300ms; }
.page-exit { opacity: 1; }
.page-exit-active { opacity: 0; transition: opacity 300ms; }
\`\`\``
        },
        {
            id: 15,
            question: "How do you handle scroll restoration?",
            answer: `## Scroll Restoration

**Scroll to Top on Navigation:**
\`\`\`jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
    const { pathname } = useLocation();
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    
    return null;
}

// Usage
<BrowserRouter>
    <ScrollToTop />
    <Routes>...</Routes>
</BrowserRouter>
\`\`\`

**Conditional Scroll:**
\`\`\`jsx
function ScrollToTop() {
    const location = useLocation();
    
    useEffect(() => {
        // Don't scroll for hash links
        if (!location.hash) {
            window.scrollTo(0, 0);
        } else {
            // Scroll to element
            const element = document.querySelector(location.hash);
            element?.scrollIntoView();
        }
    }, [location]);
    
    return null;
}
\`\`\`

**Restore Previous Position:**
\`\`\`jsx
function useScrollRestoration() {
    const location = useLocation();
    const positions = useRef({});
    
    useEffect(() => {
        const saved = positions.current[location.key];
        if (saved) {
            window.scrollTo(saved.x, saved.y);
        }
        
        return () => {
            positions.current[location.key] = {
                x: window.scrollX,
                y: window.scrollY
            };
        };
    }, [location]);
}
\`\`\``
        },
        {
            id: 16,
            question: "How do you implement breadcrumbs with React Router?",
            answer: `## Breadcrumbs Implementation

**Using Route Matching:**
\`\`\`jsx
import { Link, useMatches } from 'react-router-dom';

function Breadcrumbs() {
    const matches = useMatches();
    const crumbs = matches
        .filter(match => match.handle?.crumb)
        .map(match => ({
            path: match.pathname,
            crumb: match.handle.crumb(match.data)
        }));
    
    return (
        <nav>
            {crumbs.map((crumb, i) => (
                <span key={crumb.path}>
                    {i > 0 && ' / '}
                    <Link to={crumb.path}>{crumb.crumb}</Link>
                </span>
            ))}
        </nav>
    );
}
\`\`\`

**Route Configuration:**
\`\`\`jsx
const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        handle: { crumb: () => 'Home' },
        children: [
            {
                path: 'products',
                element: <Products />,
                handle: { crumb: () => 'Products' },
                children: [
                    {
                        path: ':id',
                        element: <ProductDetail />,
                        loader: productLoader,
                        handle: { 
                            crumb: (data) => data.product.name 
                        }
                    }
                ]
            }
        ]
    }
]);
\`\`\`

**Result:** Home / Products / Nike Shoes`
        },
        {
            id: 17,
            question: "What are loaders and actions in React Router?",
            answer: `## Loaders & Actions (React Router 6.4+)

**Loaders - Fetch data before rendering:**
\`\`\`jsx
import { createBrowserRouter, useLoaderData } from 'react-router-dom';

const router = createBrowserRouter([
    {
        path: '/products/:id',
        element: <ProductDetail />,
        loader: async ({ params }) => {
            const response = await fetch(\`/api/products/\${params.id}\`);
            if (!response.ok) throw new Error('Product not found');
            return response.json();
        }
    }
]);

function ProductDetail() {
    const product = useLoaderData();
    return <h1>{product.name}</h1>;
}
\`\`\`

**Actions - Handle form submissions:**
\`\`\`jsx
{
    path: '/products/new',
    element: <NewProduct />,
    action: async ({ request }) => {
        const formData = await request.formData();
        const product = Object.fromEntries(formData);
        await createProduct(product);
        return redirect('/products');
    }
}

function NewProduct() {
    return (
        <Form method="post">
            <input name="name" />
            <button type="submit">Create</button>
        </Form>
    );
}
\`\`\`

**Error Handling:**
\`\`\`jsx
{
    errorElement: <ErrorBoundary />
}

const error = useRouteError();
\`\`\``
        },
        {
            id: 18,
            question: "How do you handle navigation guards and prompts?",
            answer: `## Navigation Guards

**Blocking Navigation (useBlocker):**
\`\`\`jsx
import { useBlocker } from 'react-router-dom';

function EditForm() {
    const [isDirty, setIsDirty] = useState(false);
    
    const blocker = useBlocker(
        ({ currentLocation, nextLocation }) =>
            isDirty && currentLocation.pathname !== nextLocation.pathname
    );
    
    return (
        <>
            <form onChange={() => setIsDirty(true)}>
                <input name="title" />
                <button type="submit">Save</button>
            </form>
            
            {blocker.state === 'blocked' && (
                <div className="modal">
                    <p>You have unsaved changes. Leave anyway?</p>
                    <button onClick={() => blocker.proceed()}>
                        Leave
                    </button>
                    <button onClick={() => blocker.reset()}>
                        Stay
                    </button>
                </div>
            )}
        </>
    );
}
\`\`\`

**beforeunload for Browser Close:**
\`\`\`jsx
useEffect(() => {
    if (isDirty) {
        const handler = (e) => {
            e.preventDefault();
            e.returnValue = '';
        };
        window.addEventListener('beforeunload', handler);
        return () => window.removeEventListener('beforeunload', handler);
    }
}, [isDirty]);
\`\`\``
        },
        {
            id: 19,
            question: "How do you implement role-based routing?",
            answer: `## Role-Based Routing

**Role-Based Protected Route:**
\`\`\`jsx
function RoleRoute({ children, allowedRoles }) {
    const { user } = useAuth();
    const location = useLocation();
    
    if (!user) {
        return <Navigate to="/login" state={{ from: location }} />;
    }
    
    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" />;
    }
    
    return children;
}
\`\`\`

**Usage:**
\`\`\`jsx
<Routes>
    <Route path="/admin" element={
        <RoleRoute allowedRoles={['admin']}>
            <AdminDashboard />
        </RoleRoute>
    } />
    
    <Route path="/dashboard" element={
        <RoleRoute allowedRoles={['admin', 'manager', 'user']}>
            <Dashboard />
        </RoleRoute>
    } />
</Routes>
\`\`\`

**Dynamic Route Rendering:**
\`\`\`jsx
const roleRoutes = {
    admin: [
        { path: '/admin', element: <Admin /> },
        { path: '/users', element: <Users /> }
    ],
    user: [
        { path: '/profile', element: <Profile /> }
    ]
};

function App() {
    const { user } = useAuth();
    const routes = roleRoutes[user?.role] || [];
    
    return (
        <Routes>
            {routes.map(route => (
                <Route key={route.path} {...route} />
            ))}
        </Routes>
    );
}
\`\`\``
        },
        {
            id: 20,
            question: "How do you handle relative vs absolute paths?",
            answer: `## Relative vs Absolute Paths

**Absolute Paths (start with /):**
\`\`\`jsx
// Always navigates to root path
<Link to="/dashboard">Dashboard</Link>
<Link to="/users/123">User 123</Link>
navigate('/products');
\`\`\`

**Relative Paths (no leading /):**
\`\`\`jsx
// Relative to current route
// If current URL is /dashboard/settings
<Link to="profile">Profile</Link>  // → /dashboard/settings/profile
<Link to="../users">Users</Link>   // → /dashboard/users
\`\`\`

**In Nested Routes:**
\`\`\`jsx
<Route path="dashboard" element={<Dashboard />}>
    {/* These are relative to /dashboard */}
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
</Route>
\`\`\`

**Navigate Relative:**
\`\`\`jsx
// From /dashboard/settings
navigate('profile');        // → /dashboard/settings/profile
navigate('../profile');     // → /dashboard/profile
navigate('..');             // → /dashboard
navigate('..', { relative: 'path' });  // relative to route
\`\`\`

**Best Practice:**
- Use absolute for top-level navigation
- Use relative within features/modules`
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you implement data fetching patterns with React Router loaders?",
            answer: `## Advanced Data Fetching with Loaders

**Parallel Data Loading:**
\`\`\`jsx
{
    path: '/dashboard',
    element: <Dashboard />,
    loader: async () => {
        // Parallel requests
        const [user, stats, notifications] = await Promise.all([
            fetchUser(),
            fetchStats(),
            fetchNotifications()
        ]);
        return { user, stats, notifications };
    }
}
\`\`\`

**Dependent Data:**
\`\`\`jsx
{
    path: '/users/:userId/posts',
    element: <UserPosts />,
    loader: async ({ params }) => {
        const user = await fetchUser(params.userId);
        const posts = await fetchUserPosts(user.id);
        return { user, posts };
    }
}
\`\`\`

**Deferred Data with Suspense:**
\`\`\`jsx
import { defer, Await, useLoaderData } from 'react-router-dom';

{
    path: '/dashboard',
    loader: async () => {
        return defer({
            // Critical data (blocks render)
            user: await fetchUser(),
            // Non-critical (streams in)
            stats: fetchStats(),
            activity: fetchActivity()
        });
    }
}

function Dashboard() {
    const { user, stats, activity } = useLoaderData();
    
    return (
        <div>
            <h1>{user.name}</h1>
            <Suspense fallback={<StatsSkeleton />}>
                <Await resolve={stats}>
                    {(data) => <Stats data={data} />}
                </Await>
            </Suspense>
        </div>
    );
}
\`\`\``
        },
        {
            id: 22,
            question: "How do you implement optimistic UI updates with React Router?",
            answer: `## Optimistic UI with Fetchers

**useFetcher for Optimistic Updates:**
\`\`\`jsx
import { useFetcher } from 'react-router-dom';

function TodoItem({ todo }) {
    const fetcher = useFetcher();
    
    // Optimistic state
    const isCompleted = fetcher.formData 
        ? fetcher.formData.get('completed') === 'true'
        : todo.completed;
    
    return (
        <li style={{ opacity: fetcher.state !== 'idle' ? 0.5 : 1 }}>
            <fetcher.Form method="post" action={\`/todos/\${todo.id}\`}>
                <input
                    type="checkbox"
                    name="completed"
                    value={!isCompleted}
                    checked={isCompleted}
                    onChange={(e) => fetcher.submit(e.target.form)}
                />
                <span>{todo.title}</span>
            </fetcher.Form>
        </li>
    );
}
\`\`\`

**Action with Optimistic Data:**
\`\`\`jsx
{
    path: '/todos/:id',
    action: async ({ request, params }) => {
        const formData = await request.formData();
        try {
            await updateTodo(params.id, {
                completed: formData.get('completed') === 'true'
            });
            return { success: true };
        } catch (error) {
            return { error: error.message };
        }
    }
}
\`\`\`

**Rollback on Error:**
\`\`\`jsx
const fetcher = useFetcher();
const hasError = fetcher.data?.error;
const isSubmitting = fetcher.state === 'submitting';
\`\`\``
        },
        {
            id: 23,
            question: "How do you implement authenticated data loading?",
            answer: `## Authenticated Data Loading

**Token in Loaders:**
\`\`\`jsx
async function authLoader({ request }) {
    const token = getAuthToken();
    
    if (!token) {
        return redirect('/login');
    }
    
    const response = await fetch('/api/protected', {
        headers: { Authorization: \`Bearer \${token}\` }
    });
    
    if (response.status === 401) {
        clearAuthToken();
        return redirect('/login');
    }
    
    return response.json();
}
\`\`\`

**Shared Auth Check:**
\`\`\`jsx
const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        loader: rootLoader,
        children: [
            {
                path: 'dashboard',
                element: <Dashboard />,
                loader: async (args) => {
                    await requireAuth();  // Throws redirect if not authed
                    return dashboardLoader(args);
                }
            }
        ]
    }
]);

async function requireAuth() {
    const user = await checkAuth();
    if (!user) {
        throw redirect('/login');
    }
    return user;
}
\`\`\`

**Refresh Token Pattern:**
\`\`\`jsx
async function fetchWithAuth(url, options = {}) {
    let response = await fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: \`Bearer \${getAccessToken()}\`
        }
    });
    
    if (response.status === 401) {
        await refreshToken();
        response = await fetch(url, options);
    }
    
    return response;
}
\`\`\``
        },
        {
            id: 24,
            question: "How do you handle complex modal routing patterns?",
            answer: `## Modal Routing Patterns

**Background Location Pattern:**
\`\`\`jsx
function App() {
    const location = useLocation();
    const state = location.state;
    
    return (
        <>
            {/* Render background routes */}
            <Routes location={state?.backgroundLocation || location}>
                <Route path="/" element={<Home />} />
                <Route path="/photos" element={<PhotoGrid />} />
                <Route path="/photos/:id" element={<PhotoPage />} />
            </Routes>
            
            {/* Render modal on top */}
            {state?.backgroundLocation && (
                <Routes>
                    <Route 
                        path="/photos/:id" 
                        element={<PhotoModal />} 
                    />
                </Routes>
            )}
        </>
    );
}
\`\`\`

**Link with Background:**
\`\`\`jsx
function PhotoGrid() {
    const location = useLocation();
    
    return (
        <div>
            {photos.map(photo => (
                <Link
                    key={photo.id}
                    to={\`/photos/\${photo.id}\`}
                    state={{ backgroundLocation: location }}
                >
                    <img src={photo.thumbnail} />
                </Link>
            ))}
        </div>
    );
}
\`\`\`

**Modal Component:**
\`\`\`jsx
function PhotoModal() {
    const navigate = useNavigate();
    const { id } = useParams();
    
    const close = () => navigate(-1);
    
    return (
        <div className="modal-overlay" onClick={close}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <PhotoDetail id={id} />
                <button onClick={close}>Close</button>
            </div>
        </div>
    );
}
\`\`\``
        },
        {
            id: 25,
            question: "How do you implement route-based permissions with data loading?",
            answer: `## Route Permissions with Loaders

**Permission Loader:**
\`\`\`jsx
async function permissionLoader(requiredPermissions) {
    return async ({ request, params }) => {
        const user = await getUser();
        
        if (!user) {
            const url = new URL(request.url);
            throw redirect(\`/login?redirect=\${url.pathname}\`);
        }
        
        const hasPermission = requiredPermissions.every(
            p => user.permissions.includes(p)
        );
        
        if (!hasPermission) {
            throw new Response('Forbidden', { status: 403 });
        }
        
        return { user };
    };
}

const router = createBrowserRouter([
    {
        path: '/admin/users',
        element: <UserManagement />,
        loader: permissionLoader(['admin', 'manage_users']),
        errorElement: <PermissionError />
    },
    {
        path: '/reports',
        element: <Reports />,
        loader: permissionLoader(['view_reports'])
    }
]);
\`\`\`

**Combined Data + Permission Load:**
\`\`\`jsx
{
    path: '/project/:id',
    loader: async ({ params }) => {
        const [user, project] = await Promise.all([
            getUser(),
            getProject(params.id)
        ]);
        
        if (!user) throw redirect('/login');
        
        const canEdit = project.ownerId === user.id || 
                       user.permissions.includes('edit_any');
        
        return { project, canEdit };
    }
}
\`\`\``
        },
        {
            id: 26,
            question: "How do you handle form revalidation and optimistic updates?",
            answer: `## Form Revalidation Strategies

**Understanding Revalidation:**
\`\`\`jsx
// After an action, React Router revalidates affected loaders
{
    path: '/todos',
    loader: todosLoader,
    action: async ({ request }) => {
        await createTodo(await request.formData());
        // Automatically revalidates todosLoader
        return null;
    }
}
\`\`\`

**Controlling Revalidation:**
\`\`\`jsx
import { shouldRevalidate } from 'react-router-dom';

{
    path: '/dashboard',
    loader: dashboardLoader,
    shouldRevalidate: ({ currentUrl, nextUrl, formAction }) => {
        // Only revalidate if navigating away and back
        if (currentUrl.pathname === nextUrl.pathname) {
            return false;
        }
        // Don't revalidate for certain actions
        if (formAction?.includes('/settings')) {
            return false;
        }
        return true;
    }
}
\`\`\`

**Optimistic UI with Revalidation:**
\`\`\`jsx
function TodoList() {
    const { todos } = useLoaderData();
    const fetcher = useFetcher();
    
    // Combine server data with optimistic data
    const optimisticTodos = useMemo(() => {
        if (fetcher.formData) {
            const newTodo = Object.fromEntries(fetcher.formData);
            return [...todos, { ...newTodo, id: 'temp', pending: true }];
        }
        return todos;
    }, [todos, fetcher.formData]);
    
    return (
        <ul>
            {optimisticTodos.map(todo => (
                <li key={todo.id} className={todo.pending ? 'pending' : ''}>
                    {todo.title}
                </li>
            ))}
        </ul>
    );
}
\`\`\``
        },
        {
            id: 27,
            question: "How do you implement search with URL state and debouncing?",
            answer: `## Search with URL State

**Debounced Search:**
\`\`\`jsx
import { useSearchParams, useSubmit } from 'react-router-dom';
import { useDebouncedCallback } from 'use-debounce';

function SearchForm() {
    const [searchParams] = useSearchParams();
    const submit = useSubmit();
    
    const debouncedSubmit = useDebouncedCallback((form) => {
        submit(form);
    }, 300);
    
    return (
        <Form method="get" action="/search">
            <input
                type="search"
                name="q"
                defaultValue={searchParams.get('q') || ''}
                onChange={(e) => debouncedSubmit(e.target.form)}
            />
            <select name="category" onChange={(e) => submit(e.target.form)}>
                <option value="">All</option>
                <option value="products">Products</option>
            </select>
        </Form>
    );
}
\`\`\`

**Search Loader:**
\`\`\`jsx
{
    path: '/search',
    element: <SearchResults />,
    loader: async ({ request }) => {
        const url = new URL(request.url);
        const q = url.searchParams.get('q');
        const category = url.searchParams.get('category');
        
        if (!q) return { results: [] };
        
        const results = await search({ q, category });
        return { results, query: q };
    }
}
\`\`\`

**Preserving Search State:**
\`\`\`jsx
function ProductCard({ product }) {
    const [searchParams] = useSearchParams();
    
    return (
        <Link 
            to={\`/products/\${product.id}\`}
            state={{ searchParams: searchParams.toString() }}
        >
            {product.name}
        </Link>
    );
}
\`\`\``
        },
        {
            id: 28,
            question: "How do you implement typed routes with TypeScript?",
            answer: `## Type-Safe Routes with TypeScript

**Define Route Types:**
\`\`\`typescript
// routes.ts
export const routes = {
    home: '/',
    products: '/products',
    product: (id: string) => \`/products/\${id}\` as const,
    user: (userId: string) => \`/users/\${userId}\` as const,
    userPosts: (userId: string) => \`/users/\${userId}/posts\` as const,
} as const;

type Routes = typeof routes;
\`\`\`

**Typed useParams:**
\`\`\`typescript
interface ProductParams {
    id: string;
}

function ProductPage() {
    const { id } = useParams<ProductParams>();
    // id is string | undefined
}

// Or with loader
type ProductLoaderData = {
    product: Product;
};

function ProductPage() {
    const { product } = useLoaderData() as ProductLoaderData;
}
\`\`\`

**Typed Router Configuration:**
\`\`\`typescript
import { createBrowserRouter, LoaderFunctionArgs } from 'react-router-dom';

interface ProductLoaderArgs extends LoaderFunctionArgs {
    params: { id: string };
}

const productLoader = async ({ params }: ProductLoaderArgs) => {
    return fetchProduct(params.id);
};

const router = createBrowserRouter([
    {
        path: routes.product(':id'),
        element: <ProductPage />,
        loader: productLoader,
    }
]);
\`\`\`

**Type-Safe Navigation:**
\`\`\`typescript
function useTypedNavigate() {
    const navigate = useNavigate();
    return {
        toProduct: (id: string) => navigate(routes.product(id)),
        toHome: () => navigate(routes.home),
    };
}
\`\`\``
        },
        {
            id: 29,
            question: "How do you handle internationalization (i18n) with routing?",
            answer: `## i18n Routing Patterns

**Locale Prefix Pattern:**
\`\`\`jsx
const router = createBrowserRouter([
    {
        path: '/:locale',
        element: <LocaleProvider />,
        loader: async ({ params }) => {
            const locale = params.locale || 'en';
            const messages = await loadMessages(locale);
            return { locale, messages };
        },
        children: [
            { path: '', element: <Home /> },
            { path: 'products', element: <Products /> },
            { path: 'about', element: <About /> },
        ]
    },
    {
        path: '/',
        loader: () => redirect('/en')
    }
]);
\`\`\`

**Locale Provider:**
\`\`\`jsx
function LocaleProvider() {
    const { locale, messages } = useLoaderData();
    
    return (
        <IntlProvider locale={locale} messages={messages}>
            <Outlet />
        </IntlProvider>
    );
}
\`\`\`

**Language Switcher:**
\`\`\`jsx
function LanguageSwitcher() {
    const { pathname } = useLocation();
    const currentLocale = useParams().locale;
    
    const switchLocale = (newLocale) => {
        const newPath = pathname.replace(
            \`/\${currentLocale}\`, 
            \`/\${newLocale}\`
        );
        return newPath;
    };
    
    return (
        <nav>
            <Link to={switchLocale('en')}>English</Link>
            <Link to={switchLocale('es')}>Español</Link>
            <Link to={switchLocale('fr')}>Français</Link>
        </nav>
    );
}
\`\`\`

**SEO with hreflang:**
\`\`\`jsx
function LocalizedHead() {
    const { pathname } = useLocation();
    const locales = ['en', 'es', 'fr'];
    
    return (
        <Helmet>
            {locales.map(locale => (
                <link
                    key={locale}
                    rel="alternate"
                    hrefLang={locale}
                    href={\`https://site.com/\${locale}\${pathname}\`}
                />
            ))}
        </Helmet>
    );
}
\`\`\``
        },
        {
            id: 30,
            question: "How do you implement micro-frontend routing?",
            answer: `## Micro-Frontend Routing

**Host Application:**
\`\`\`jsx
// host/src/App.jsx
import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Remote apps loaded via Module Federation
const ProductsApp = lazy(() => import('products/App'));
const CheckoutApp = lazy(() => import('checkout/App'));

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            { path: '', element: <Home /> },
            { 
                path: 'products/*', 
                element: (
                    <Suspense fallback={<Loading />}>
                        <ProductsApp />
                    </Suspense>
                )
            },
            { 
                path: 'checkout/*', 
                element: (
                    <Suspense fallback={<Loading />}>
                        <CheckoutApp />
                    </Suspense>
                )
            }
        ]
    }
]);
\`\`\`

**Remote Application:**
\`\`\`jsx
// products/src/App.jsx
import { Routes, Route, useNavigate } from 'react-router-dom';

function ProductsApp() {
    return (
        <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/:id" element={<ProductDetail />} />
            <Route path="/category/:cat" element={<Category />} />
        </Routes>
    );
}

export default ProductsApp;
\`\`\`

**Shared Navigation Context:**
\`\`\`jsx
// Shared navigation service
const navigationService = {
    navigate: null,
    setNavigate: (fn) => { navigationService.navigate = fn; }
};

// In host
function App() {
    const navigate = useNavigate();
    useEffect(() => {
        navigationService.setNavigate(navigate);
    }, [navigate]);
}

// In remote - cross-app navigation
navigationService.navigate('/checkout');
\`\`\`

**Considerations:**
- Shared router context
- Consistent history management
- Route conflict prevention
- Lazy loading optimization`
        }
    ]
};

module.exports = reactRouterQuestions;
