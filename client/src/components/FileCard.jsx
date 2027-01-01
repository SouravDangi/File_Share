import { useState } from "react";
import { Icon } from "./Icons.jsx";
import {
  formatSize,
  formatDate,
  formatRelative,
  fileStatus,
  STATUS_LABELS,
} from "../utils/format.js";

// One shared file: name, status badge, download usage bar, expiry,
// copy-link and delete actions.
export default function FileCard({ file, onCopy, onDelete }) {
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const status = fileStatus(file);
  const usage = Math.min(100, Math.round((file.count / file.limit) * 100));

  async function handleCopy() {
    await onCopy(file);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${file.name}"? Its link will stop working.`)) {
      return;
    }
    setDeleting(true);
    try {
      await onDelete(file);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <article className="file-card">
      <span className="file-icon">
        <Icon name="file" size={22} />
      </span>
      <div className="file-main">
        <div className="file-title-row">
          <strong className="file-name" title={file.name}>
            {file.name}
          </strong>
          <span className={"badge badge-" + status}>{STATUS_LABELS[status]}</span>
        </div>
        <p className="file-meta">
          {formatSize(file.size)} · Uploaded {formatDate(file.createdAt)}
        </p>
        <div className="usage">
          <div className="usage-bar">
            <span style={{ width: usage + "%" }} />
          </div>
          <span className="usage-text">
            {file.count}/{file.limit} downloads
          </span>
        </div>
        <p className="file-meta">
          <Icon name="clock" size={14} /> Expires {formatDate(file.expires)} (
          {formatRelative(file.expires)})
        </p>
      </div>
      <div className="file-actions">
        <button className="button button-secondary" onClick={handleCopy}>
          <Icon name={copied ? "check" : "link"} size={16} />
          {copied ? "Copied" : "Copy link"}
        </button>
        <button
          className="button button-danger-ghost"
          onClick={handleDelete}
          disabled={deleting}
        >
          <Icon name="trash" size={16} />
          {deleting ? "Deleting…" : "Delete"}
        </button>
      </div>
    </article>
  );
}
