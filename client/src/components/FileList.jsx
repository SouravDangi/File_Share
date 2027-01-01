import { Icon } from "./Icons.jsx";
import FileCard from "./FileCard.jsx";

export default function FileList({ files, loading, onCopy, onDelete }) {
  if (loading) {
    return <p className="muted list-note">Loading your files…</p>;
  }
  if (files.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">
          <Icon name="folder" size={30} />
        </span>
        <p className="empty-title">No files yet</p>
        <p className="muted">
          Upload your first file above and share its private link with anyone.
        </p>
      </div>
    );
  }
  return (
    <div className="file-list">
      {files.map((file) => (
        <FileCard
          key={file.key}
          file={file}
          onCopy={onCopy}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
