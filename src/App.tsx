import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  SignIn,
  SignUp,
} from '@clerk/clerk-react';

function SignInPage() {
  return <SignIn path="/sign-in" />;
}

// function SignUpPage() {
//   return <SignUp path="/sign-up" />;
// }

export default function App() {
  const path = window.location.pathname;

  if (path === '/sign-in' || path.startsWith('/sign-in/')) {
    return (
      <div>
        <SignInPage />
      </div>
    );
  }

  // if (path === '/sign-up' || path.startsWith('/sign-up/')) {
  //   return (
  //     <div>
  //       <SignUpPage />
  //     </div>
  //   );
  // }

  return (
    <header>
      <SignedOut>
        <SignInButton />
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </header>
  );
}
