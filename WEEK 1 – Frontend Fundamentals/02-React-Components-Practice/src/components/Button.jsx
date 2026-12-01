// Map friendly color names to CSS hex values
const COLOR_MAP = {
  blue: "#2563eb",
  green: "#16a34a",
  red: "#dc2626",
  purple: "#7c3aed",
  dark: "#1e293b",
};

// Reusable Button component supporting text, color, variant, and click handler props
function Button({
  text,
  color = "blue",
  variant = "solid",
  type = "button",
  onClick,
}) {
  // Use the mapped hex color if a preset name is passed, otherwise use the raw value
  const resolvedColor = COLOR_MAP[color] || color;

  return (
    <button
      type={type}
      className={`custom-btn btn-${variant}`}
      style={{ "--btn-color": resolvedColor }}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
