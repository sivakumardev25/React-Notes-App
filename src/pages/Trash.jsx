import NoteCard from "../components/NoteCard";

export default function Trash({
  filtered,
  onRestore,
  onDeletePermanently,
  onEmptyTrash,
}) {
  return (
    <>
      {filtered.length > 0 && (
        <div
          style={{
            background: "#FEF3C7",
            border: "1px solid #F5C842",
            borderRadius: 12,
            padding: "10px 16px",
            marginBottom: 20,
            fontSize: 13,
            color: "#92400E",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          ⚠️ Notes in trash will be permanently deleted after 30 days.
          <button
            onClick={() => {
              if (window.confirm("Empty trash?")) onEmptyTrash();
            }}
            style={{
              marginLeft: "auto",
              background: "transparent",
              border: "1px solid #B45309",
              color: "#B45309",
              borderRadius: 8,
              padding: "3px 10px",
              cursor: "pointer",
              fontSize: 12,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Empty Trash
          </button>
        </div>
      )}
      <div
        style={{
          columns: "var(--cols, 3)",
          columnGap: 14,
        }}
      >
        {filtered.map((n) => (
          <NoteCard
            key={n.id}
            note={n}
            onRestore={onRestore}
            onDeletePermanently={onDeletePermanently}
            view="trash"
          />
        ))}
      </div>
    </>
  );
}
