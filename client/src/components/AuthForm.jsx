import { useState } from "react";
import PasswordField from "./PasswordField.jsx";
import Message from "./Message.jsx";

// Sign-in / create-account form. onSubmit(email, password, isRegister)
// should throw on failure; the message is shown inline.
export default function AuthForm({ onSubmit }) {
  const [isRegister, setIsRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    setBusy(true);
    setMessage(null);
    try {
      const notice = await onSubmit(data.email, data.password, isRegister);
      if (isRegister) {
        setIsRegister(false);
        setMessage({ type: "success", text: notice || "Account created. Sign in." });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-form-wrap">
      <h2>{isRegister ? "Create your account" : "Welcome back"}</h2>
      <p className="muted">
        {isRegister
          ? "One account for all your private share links."
          : "Sign in to upload files and manage your links."}
      </p>
      <Message message={message} />
      <form onSubmit={handleSubmit} className="form">
        <label className="field">
          <span className="field-label">Email</span>
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>
        <PasswordField
          label="Password"
          name="password"
          placeholder={isRegister ? "At least 8 characters" : "Your password"}
          required
          autoComplete={isRegister ? "new-password" : "current-password"}
          hint={isRegister ? "Minimum 8 characters." : undefined}
        />
        <button className="button button-primary button-block" disabled={busy}>
          {busy
            ? isRegister
              ? "Creating account…"
              : "Signing in…"
            : isRegister
              ? "Create account"
              : "Sign in"}
        </button>
      </form>
      <p className="auth-switch">
        {isRegister ? "Already have an account?" : "New to FileShare?"}{" "}
        <button
          type="button"
          className="link-button"
          onClick={() => {
            setIsRegister(!isRegister);
            setMessage(null);
          }}
        >
          {isRegister ? "Sign in" : "Create account"}
        </button>
      </p>
    </div>
  );
}
