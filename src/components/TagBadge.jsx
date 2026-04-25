import { TAG_COLORS } from "../constants/tags";

export default function TagBadge({ tag, onRemove, small }) {
  // Get color based on tag
  const color = TAG_COLORS[tag] || TAG_COLORS["Default"];
  const bg = color ? color.bg : "#F0F0F0";
  const text = color ? color.text : "#555";

  return (
    // Badge container
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        background: bg,
        color: text,
        fontSize: small ? 12 : 14,
        fontWeight: 500,
        padding: small ? "2px 6px" : "4px 8px",
        borderRadius: 20,
        letterSpacing: "0.02em",
      }}
    >
      {/* Tag name */}
      {tag}
      {onRemove && (
        <span
          onClick={onRemove}
          style={{
            cursor: "pointer",
            opacity: 0.7,
            fontSize: small ? 10 : 12,
            lineHeight: 1,
          }}
        >
          x
        </span>
      )}
    </span>
  );
}
