import NoteCard from "../components/NoteCard";

export default function Archive({
  filtered,
  onEdit,
  onPin,
  onArchive,
  onTrash,
}) {
  return (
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
          onClick={onEdit}
          onArchive={onArchive}
          onTrash={onTrash}
          view="archive"
        />
      ))}
    </div>
  );
}
