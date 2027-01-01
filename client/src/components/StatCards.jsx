import { Icon } from "./Icons.jsx";
import { formatSize, fileStatus } from "../utils/format.js";

export default function StatCards({ files }) {
  const stats = [
    {
      label: "Total files",
      value: files.length,
      icon: "folder",
      sub: "uploaded by you",
    },
    {
      label: "Active links",
      value: files.filter((f) => fileStatus(f) === "active").length,
      icon: "link",
      sub: "ready to download",
    },
    {
      label: "Downloads used",
      value: files.reduce((sum, f) => sum + f.count, 0),
      icon: "download",
      sub:
        "of " + files.reduce((sum, f) => sum + f.limit, 0) + " allowed",
    },
    {
      label: "Storage used",
      value: formatSize(files.reduce((sum, f) => sum + f.size, 0)),
      icon: "file",
      sub: "across all files",
    },
  ];

  return (
    <div className="stat-grid">
      {stats.map((stat) => (
        <article className="card stat-card" key={stat.label}>
          <span className="stat-icon">
            <Icon name={stat.icon} size={20} />
          </span>
          <div>
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-sub">{stat.sub}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
