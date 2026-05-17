import NoteCard from "../components/NoteCard";

export default function Home({ filtered, onEdit, onPin, onArchive, onTrash }) {
  const pinned = filtered.filter((n) => n.pinned);
  const unpinned = filtered.filter((n) => !n.pinned);

  return (
      <>
          {/* pinned notes */}
      {pinned.length > 0 && (
        <>
          <p
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "#555",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            📌 Pinned
          </p>
          <div
            style={{
              columns: "var(--cols, 3)",
              columnGap: 14,
              marginBottom: 28,
            }}
          >
            {pinned.map((n) => (
              <NoteCard
                key={n.id}
                note={n}
                onClick={onEdit}
                onPin={onPin}
                onArchive={onArchive}
                onTrash={onTrash}
                view="notes"
              />
            ))}
          </div>

          {/* other notes */}
          {unpinned.length > 0 && (
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "#555",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Other Notes
            </p>
          )}
        </>
      )}
      <div
        style={{
          columns: "var(--cols, 3)",
          columnGap: 14,
        }}
          >
              
              {/* unpinned notes */}
        {(pinned.length > 0 ? unpinned : filtered).map((n) => (
          <NoteCard
            key={n.id}
            note={n}
            onClick={onEdit}
            onPin={onPin}
            onArchive={onArchive}
            onTrash={onTrash}
            view="notes"
          />
        ))}
      </div>
    </>
  );
}
