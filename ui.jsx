import { avatarColor, initials } from "../utils/helpers";

export function Avatar({ name, size = "" }) {
  const { bg, text } = avatarColor(name);
  return (
    <div
      className={`avatar ${size === "lg" ? "avatar--lg" : ""}`}
      style={{ background: bg, color: text }}
    >
      {initials(name)}
    </div>
  );
}

export function Badge({ status, label, bg, color }) {
  return (
    <span className="badge" style={{ background: bg, color }}>
      {label}
    </span>
  );
}

export function Toast({ msg, type }) {
  if (!msg) return null;
  return (
    <div className={`toast toast--${type}`}>{msg}</div>
  );
}
