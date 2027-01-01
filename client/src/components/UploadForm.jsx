import { useRef, useState } from "react";
import { Icon } from "./Icons.jsx";
import PasswordField from "./PasswordField.jsx";
import { formatSize } from "../utils/format.js";

const ACCEPT = ".pdf,.png,.jpg,.jpeg,.txt,.zip";

// Upload panel: drag-and-drop zone + optional link password, expiry hours
// and download limit. onUpload(formData) should throw on failure.
export default function UploadForm({ onUpload }) {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!file) return;
    const formData = new FormData(event.target);
    formData.set("file", file);
    setBusy(true);
    try {
      await onUpload(formData);
      setFile(null);
      event.target.reset();
      if (inputRef.current) inputRef.current.value = "";
    } catch {
      // Error message is shown by the dashboard; keep the file selected.
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div
        className={"dropzone" + (dragging ? " dropzone-active" : "")}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          setFile(e.dataTransfer.files[0] || null);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
      >
        <input
          ref={inputRef}
          type="file"
          name="file"
          accept={ACCEPT}
          hidden
          onChange={(e) => setFile(e.target.files[0] || null)}
        />
        <span className="dropzone-icon">
          <Icon name={file ? "file" : "upload"} size={26} />
        </span>
        {file ? (
          <>
            <p className="dropzone-title">{file.name}</p>
            <p className="muted">
              {formatSize(file.size)} · click or drop to replace
            </p>
          </>
        ) : (
          <>
            <p className="dropzone-title">Drop a file here, or click to browse</p>
            <p className="muted">PDF, PNG, JPG, TXT or ZIP · 10 MB max</p>
          </>
        )}
      </div>

      <PasswordField
        label="Link password (optional)"
        name="password"
        placeholder="Leave blank for no password"
        autoComplete="new-password"
      />

      <div className="form-row">
        <label className="field">
          <span className="field-label">Expires in (hours)</span>
          <input
            name="hours"
            type="number"
            min="1"
            max="720"
            defaultValue="24"
          />
          <span className="field-hint">1–720 hours (max 30 days)</span>
        </label>
        <label className="field">
          <span className="field-label">Download limit</span>
          <input
            name="limit"
            type="number"
            min="1"
            max="1000"
            defaultValue="10"
          />
          <span className="field-hint">1–1000 download requests</span>
        </label>
      </div>

      <button
        className="button button-primary button-block"
        disabled={!file || busy}
      >
        <Icon name="upload" size={18} />
        {busy ? "Uploading…" : "Upload & create link"}
      </button>
    </form>
  );
}
