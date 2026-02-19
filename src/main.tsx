import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useNavigate, Link } from 'react-router';
import { ClerkProvider, SignInButton } from '@clerk/clerk-react';
import './index.css';
import App from './App.tsx';
import Dashboard from './dashboard.tsx';

// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error('Add your Clerk Publishable Key to the .env file');
}

function RootLayout() {
  const navigate = useNavigate()

  return (
    <ClerkProvider
      // If you have these lines commented out and a Clerk component performs a navigation event, the app will flicker/reload
      // Test this with the SignInButton below -- there are no sign pages setup but with this lines commented out you will see the flicker
      // The Link button will now flicker

      // Unomment these lines and now the SignInButton will have a smooth, flicker free navigation


      // routerPush={(to) => navigate(to)}
      // routerReplace={(to) => navigate(to, { replace: true })}
      publishableKey={PUBLISHABLE_KEY}
      signInUrl="/sign-in"
    >
      <div>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <SignInButton />
      </div>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </ClerkProvider>

  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <RootLayout />
    </BrowserRouter>
  </StrictMode>,
);
