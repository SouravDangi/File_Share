import { useState } from "react";
import AuthPage from "./pages/AuthPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import SharePage from "./pages/SharePage.jsx";
import { register, login } from "./api/auth.js";

// Routing without a router library:
// - /share/:key  -> public download page
// - logged in    -> dashboard
// - logged out   -> auth page
// The JWT lives in sessionStorage, so closing the tab signs you out.
export default function App() {
  const [token, setToken] = useState(sessionStorage.getItem("token") || "");
  const shareKey = window.location.pathname.startsWith("/share/")
    ? window.location.pathname.split("/")[2]
    : null;

  async function handleAuth(email, password, isRegister) {
    if (isRegister) {
      await register(email, password);
      return "Account created. Sign in.";
    }
    const { token: newToken } = await login(email, password);
    sessionStorage.setItem("token", newToken);
    setToken(newToken);
    return null;
  }

  function handleLogout() {
    sessionStorage.removeItem("token");
    setToken("");
  }

  if (shareKey) return <SharePage shareKey={shareKey} />;
  if (!token) return <AuthPage onSubmit={handleAuth} />;
  return <DashboardPage onLogout={handleLogout} />;
}
