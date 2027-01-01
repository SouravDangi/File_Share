import AuthForm from "../components/AuthForm.jsx";
import { Icon, Logo } from "../components/Icons.jsx";

const FEATURES = [
  {
    icon: "lock",
    title: "Password-protected links",
    text: "Only people with the password can download your file.",
  },
  {
    icon: "clock",
    title: "Expiry on your terms",
    text: "Links stop working after the hours you choose, up to 30 days.",
  },
  {
    icon: "download",
    title: "Download limits",
    text: "Cap how many times a link can be used, from 1 to 1000.",
  },
];

// Split layout: product pitch on the left, sign-in form on the right.
// Stacks into one column on mobile.
export default function AuthPage({ onSubmit }) {
  return (
    <main className="auth-page">
      <section className="auth-pitch">
        <div className="brand">
          <Logo />
          <div>
            <strong>FileShare</strong>
            <span>Private files. Simple sharing.</span>
          </div>
        </div>
        <h1>Share files privately, without the attachment drama.</h1>
        <p className="muted auth-lead">
          Upload a file, get a private link, and stay in control of who can
          download it and for how long.
        </p>
        <ul className="feature-list">
          {FEATURES.map((feature) => (
            <li key={feature.title}>
              <span className="feature-icon">
                <Icon name={feature.icon} size={19} />
              </span>
              <div>
                <strong>{feature.title}</strong>
                <p className="muted">{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="auth-panel">
        <div className="card auth-card">
          <AuthForm onSubmit={onSubmit} />
        </div>
      </section>
    </main>
  );
}
