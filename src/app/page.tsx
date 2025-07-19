import LoginPage from "./login/page";

export default function Home() {
  // For now, we'll just show the login page as the root.
  // Later, this could redirect to /dashboard if logged in.
  return <LoginPage />;
}
