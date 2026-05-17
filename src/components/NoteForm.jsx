import { useState, useEffect, useRef } from "react";
import TagBadge from "./TagBadge";
import { COLORS } from "../constants/colors";

export default function NoteForm({ note, onSave, onClose, allTags }) {
  const [title, setTitle] = useState(note?.title || "");
  const [body, setBody] = useState(note?.body || "");
  const [color, setColor] = useState(note?.color || COLORS[0]);
  const [tags, setTags] = useState(note?.tags || []);
  const [tagInput, setTagInput] = useState("");
  const titleRef = useRef();

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const addTag = (t) => {
    const clean = (t || "").trim();

    if (clean && !tags.includes(clean)) setTags([...tags, clean]);
    setTagInput("");
  };

  const handleTagKey = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  const handleSave = () => {
    const cleanTitle = (title || "").trim();
    const cleanBody = (body || "").trim();

    if (!cleanTitle && !cleanBody) return onClose();
    onSave({ title: cleanTitle, body: cleanBody, color, tags });
  };

  return (
    // Overlay
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        justifyItems: "self-start",
        padding: 20,
      }}
      onClick={onClose}
    >
      {/* Note form */}
      <div
        style={{
          background: color.bg,
          border: `2px solid ${color.border}`,
          borderRadius: 20,
          width: "100%",
          maxWidth: 560,
          maxHeight: "90vh",
          overflow: "auto",
          padding: "28px 32px",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Color picker */}

        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 20,
            flexWrap: "wrap",
          }}
        >
          {COLORS.map((c) => (
            <div
              key={c.label}
              onClick={() => setColor(c)}
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: c.bg,
                border: `2.5px solid ${c.border}`,
                cursor: "pointer",
                outline:
                  color.border === color.label
                    ? `3px solid ${c.border}`
                    : "none",
                outlineOffset: 2,
                transition: "outline 0.15s",
              }}
              title={c.label}
            />
          ))}
        </div>

        {/* Note title */}
        <input
          ref={titleRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title..."
          style={{
            width: "100%",
            border: "none",
            background: "transparent",
            fontFamily: "'Lora', serif",
            fontSize: 22,
            fontWeight: 700,
            color: "#1a1a1a",
            outline: "none",
            marginBottom: 12,
            caretColor: color.border,
          }}
          required
        />

        {/* Note body */}
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your note here..."
          style={{
            width: "100%",
            border: "none",
            background: "transparent",
            fontSize: 15,
            color: "#333",
            outline: "none",
            resize: "none",
            minHeight: 160,
            lineHeight: 1.7,
            caretColor: color.border,
          }}
          required
        />
        {/* Tags */}

        <div
          style={{
            diplay: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 10,
          }}
        >
          {tags.map((t) => (
            <TagBadge
              key={t}
              tag={t}
              onDelete={() => setTags(tags.filter((x) => x !== t))}
            />
          ))}
        </div>

        {/* Tag input */}
        <div
          style={{
            display: "flex",
            gap: 8,
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKey}
            placeholder="Add tag (Enter to Confirm)..."
            style={{
              flex: 1,
              border: `1px solid ${color.border}60`,
              background: "transparent",
              borderRadius: 8,
              padding: "6px 10px",
              fontSize: 13,
              outline: "none",
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
        </div>

        {/* Available tags */}
        <div
          style={{
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          {allTags
            .filter((t) => !tags.includes(t))
            .map((t) => (
              <span
                key={t}
                onClick={() => setTags([...tags, t])}
                style={{
                  fontSize: 12,
                  background: "lightgray",
                  color: "#555",
                  padding: "3px 10px",
                  borderRadius: 20,
                  cursor: "pointer",
                }}
              >
                + {t}
              </span>
            ))}
        </div>

        {/* Save and cancel buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            paddingTop: 12,
            borderTop: `1px solid ${color.border}40`,
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              border: "1px solid #ccc",
              background: "transparent",
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              border: "none",
              background: color.border,
              color: "#fff",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Save Note
          </button>
        </div>
      </div>
    </div>
  );
}
