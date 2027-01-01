import { Icon, Logo } from "./Icons.jsx";

const NAV = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "upload", label: "Upload", icon: "upload" },
  { id: "files", label: "My files", icon: "folder" },
];

// Desktop sidebar + mobile top bar / bottom nav (CSS switches between them).
// Nav items smooth-scroll to the matching dashboard section.
export default function Sidebar({ active, onNavigate, onLogout }) {
  return (
    <>
      <aside className="sidebar">
        <div className="brand">
          <Logo />
          <div>
            <strong>FileShare</strong>
            <span>Private files. Simple sharing.</span>
          </div>
        </div>
        <nav className="side-nav">
          {NAV.map((item) => (
            <button
              key={item.id}
              className={"nav-item" + (active === item.id ? " nav-active" : "")}
              onClick={() => onNavigate(item.id)}
            >
              <Icon name={item.icon} size={19} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <p>
            <Icon name="shield" size={16} /> Links expire on your terms —
            password, time and download limit included.
          </p>
          <button className="nav-item" onClick={onLogout}>
            <Icon name="logout" size={19} />
            Log out
          </button>
        </div>
      </aside>

      <header className="topbar">
        <div className="brand brand-compact">
          <Logo size={30} />
          <strong>FileShare</strong>
        </div>
        <button className="icon-button" onClick={onLogout} aria-label="Log out">
          <Icon name="logout" size={20} />
        </button>
      </header>

      <nav className="bottom-nav">
        {NAV.map((item) => (
          <button
            key={item.id}
            className={"bottom-item" + (active === item.id ? " nav-active" : "")}
            onClick={() => onNavigate(item.id)}
          >
            <Icon name={item.icon} size={21} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
