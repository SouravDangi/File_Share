import { useState } from "react";
import { Icon } from "./Icons.jsx";

// Password input with a show/hide eye toggle.
export default function PasswordField({
  label,
  name,
  placeholder,
  required = false,
  autoComplete,
  hint,
}) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="field">
      {label && <span className="field-label">{label}</span>}
      <span className="password-wrap">
        <input
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
        />
        <button
          type="button"
          className="eye-button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          <Icon name={visible ? "eyeOff" : "eye"} size={18} />
        </button>
      </span>
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}
