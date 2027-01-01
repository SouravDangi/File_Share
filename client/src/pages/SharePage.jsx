import { useState } from "react";
import { Icon, Logo } from "../components/Icons.jsx";
import PasswordField from "../components/PasswordField.jsx";
import Message from "../components/Message.jsx";
import { downloadSharedFile } from "../api/files.js";
import { saveBlob } from "../utils/download.js";

// Public download page for /share/:key links. No account needed;
// the link password (if the owner set one) is checked by the server.
export default function SharePage({ shareKey }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const password = new FormData(event.target).get("password") || "";
    setBusy(true);
    setMessage(null);
    try {
      const { blob, filename } = await downloadSharedFile(shareKey, password);
      saveBlob(blob, filename);
      setMessage({
        type: "success",
        text: "Download started: " + filename,
      });
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="share-page">
      <div className="brand brand-center">
        <Logo />
        <div>
          <strong>FileShare</strong>
          <span>Private files. Simple sharing.</span>
        </div>
      </div>
      <section className="card share-card">
        <span className="share-icon">
          <Icon name="download" size={28} />
        </span>
        <h1>Download shared file</h1>
        <p className="muted">
          Someone shared a file with you. Enter the link password if they set
          one, then download.
        </p>
        <Message message={message} />
        <form onSubmit={handleSubmit} className="form">
          <PasswordField
            label="Link password"
            name="password"
            placeholder="Leave blank if none was set"
            autoComplete="off"
          />
          <button
            className="button button-primary button-block"
            disabled={busy}
          >
            <Icon name="download" size={18} />
            {busy ? "Preparing download…" : "Download file"}
          </button>
        </form>
        <p className="share-note">
          <Icon name="shield" size={15} /> Links expire automatically and may
          have a download limit set by the owner.
        </p>
      </section>
    </main>
  );
}
