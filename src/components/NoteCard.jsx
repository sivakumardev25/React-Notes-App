import { useState } from "react";
import ActionBtn from "./ActionBtn";
import TagBadge from "./TagBadge";
import { formatDate } from "../utils/helpers";

export default function NoteCard({
  note,
  view, // "notes", "archive", "trash"
  onClick,
  onPin,
  onArchive,
  onTrash,
  onRestore,
  onDeletePermanent,
}) {
  const [hover, setHover] = useState(false);
  const isTrash = view === "trash";
  const isArchive = view === "archive";
  const noteColor = note.color || { bg: "#ffffff", border: "#cccccc" };

  return (
    <div
      onClick={() => onClick(note)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: noteColor.bg,
        border: `1.5px solid ${hover ? noteColor.border : noteColor.border + "80"}`,
        borderRadius: 16,
        padding: "16px 18px",
        cursor: "pointer",
        position: "relative",
        transition: "transform 0.15s, box-shadow 0.15s, border-color 0.15s",
        transform: hover ? "translateY(-2px)" : "none",
        boxShadow: hover ? `0 8px 24px ${noteColor.border}28` : "none",
        breakInside: "avoid",
        marginBottom: 14,
      }}
    >
      {/* Note content */}
      {/* Pin emoji — show only if pinned AND not in trash  */}
      {note.pinned && !isTrash && (
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            fontSize: 14,
          }}
        >
          📌
        </div>
      )}

      {/* Title */}
      <div
        style={{
          fontFamily: "'Lora', serif",
          fontSize: 15,
          fontWeight: 700,
          color: "#1a1a1a",
          marginBottom: 6,
          lineHeight: 1.35,
          paddingRight: note.pinned ? 20 : 0,
        }}
      >
        {note.title || "Untitled Note"}
      </div>

      {/* Body  */}
      {note.body && (
        <div
          style={{
            fontSize: 13,
            color: "#555",
            lineHeight: 1.6,
            marginBottom: 10,
            display: "-webkit-box",
            WebkitLineClamp: 4,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {note.body}
        </div>
      )}

      {/* Tags */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          marginBottom: 8,
        }}
      >
        {note.tags.map((tag) => (
          <TagBadge key={tag} tag={tag} small />
        ))}
      </div>

      {/* Date & actions */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: 11, color: "#999" }}>
          {formatDate(note.createdAt)}
        </span>
        <div
          style={{
            display: "flex",
            gap: 4,
            opacity: hover ? 1 : 0,
            transition: "opacity 0.15s",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Show Pin/Unpin button if not in trash */}
          {isTrash ? (
            <>
              <ActionBtn title="Restore" onClick={() => onRestore(note.id)}>
                ↩
              </ActionBtn>
              <ActionBtn
                title="Delete forever"
                onClick={() => onDeletePermanent(note.id)}
                danger
              >
                ✕
              </ActionBtn>
            </>
          ) : isArchive ? (
            <>
              <ActionBtn title="Unarchive" onClick={() => onArchive(note.id)}>
                ↩
              </ActionBtn>
              <ActionBtn title="Trash" onClick={() => onTrash(note.id)} danger>
                🗑
              </ActionBtn>
            </>
          ) : (
            <>
              <ActionBtn
                title={note.pinned ? "Unpin" : "Pin"}
                onClick={() => onPin(note.id)}
              >
                {note.pinned ? "📌" : "📍"}
              </ActionBtn>
              <ActionBtn title="Archive" onClick={() => onArchive(note.id)}>
                📦
              </ActionBtn>
              <ActionBtn title="Trash" onClick={() => onTrash(note.id)} danger>
                🗑
              </ActionBtn>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
