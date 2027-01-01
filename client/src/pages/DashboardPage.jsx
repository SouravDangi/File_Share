import { useCallback, useEffect, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import StatCards from "../components/StatCards.jsx";
import UploadForm from "../components/UploadForm.jsx";
import FileList from "../components/FileList.jsx";
import Message from "../components/Message.jsx";
import { listFiles, uploadFile, deleteFile } from "../api/files.js";

export default function DashboardPage({ onLogout }) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [activeSection, setActiveSection] = useState("overview");

  const load = useCallback(async () => {
    try {
      setFiles(await listFiles());
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function navigate(sectionId) {
    setActiveSection(sectionId);
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleUpload(formData) {
    setMessage(null);
    try {
      const { key } = await uploadFile(formData);
      await navigator.clipboard
        .writeText(window.location.origin + "/share/" + key)
        .catch(() => {});
      setMessage({
        type: "success",
        text: "Uploaded. Share link copied to your clipboard.",
      });
      await load();
    } catch (error) {
      setMessage({ type: "error", text: error.message });
      throw error;
    }
  }

  async function handleCopy(file) {
    try {
      await navigator.clipboard.writeText(
        window.location.origin + "/share/" + file.key,
      );
      setMessage({ type: "success", text: "Link copied for " + file.name });
    } catch {
      setMessage({
        type: "error",
        text: "Could not copy. Link: " + window.location.origin + "/share/" + file.key,
      });
    }
  }

  async function handleDelete(file) {
    try {
      await deleteFile(file.key);
      setMessage({ type: "success", text: "Deleted " + file.name });
      await load();
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    }
  }

  return (
    <div className="shell">
      <Sidebar
        active={activeSection}
        onNavigate={navigate}
        onLogout={onLogout}
      />
      <main className="content">
        <section id="overview" className="section">
          <div className="page-head">
            <div>
              <h1>Dashboard</h1>
              <p className="muted">
                Your private share links, all in one place.
              </p>
            </div>
          </div>
          <Message message={message} />
          <StatCards files={files} />
        </section>

        <section id="upload" className="section">
          <div className="card panel">
            <h2>Upload a file</h2>
            <p className="muted panel-sub">
              Create a private link with an optional password, expiry and
              download limit.
            </p>
            <UploadForm onUpload={handleUpload} />
          </div>
        </section>

        <section id="files" className="section">
          <div className="card panel">
            <h2>Your files</h2>
            <p className="muted panel-sub">
              Copy a link to share it, or delete a file to kill its link
              instantly.
            </p>
            <FileList
              files={files}
              loading={loading}
              onCopy={handleCopy}
              onDelete={handleDelete}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
