import { useState, useEffect } from "react";

// Components
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import NoteForm from "./components/NoteForm";
// import NoteCard from "./components/NoteCard";
// import ActionBtn from "./components/ActionBtn";
// import TagBadge from "./components/TagBadge";

// Pages
import Home from "./pages/Home";
import Archive from "./pages/Archive";
import Trash from "./pages/Trash";

// Constants
import { loadNotes, saveNotes } from "./utils/localStorage";
// import { COLORS } from "./constants/colors";
import { DEFAULT_TAGS } from "./constants/tags";
// import { DEFAULT_TAGS, TAG_COLORS } from "./constants/tags";
import { generateUniqueId } from "./utils/helpers";

// Data
// import { initialNotes } from "./data/initialNotes";

export default function App() {
  // useStates
  const [notes, setNotes] = useState(loadNotes);
  const [view, setView] = useState("notes");
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState(null);
  const [editNote, setEditNote] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const allTags = [
    ...new Set([...DEFAULT_TAGS, ...notes.flatMap((n) => n.tags)]),
  ];

  const mutate = (id, patch) =>
    setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, ...patch } : n)));

  const handlePin = (id) =>
    mutate(id, { pinned: !notes.find((n) => n.id === id).pinned });

  const handleArchive = (id) =>
    mutate(id, {
      archived: !notes.find((n) => n.id === id).archived,
      pinned: false,
    });

  const handleTrash = (id) =>
    mutate(id, { deleted: true, archived: false, pinned: false });

  const handleRestore = (id) => mutate(id, { deleted: false });

  const handleDeletePermanently = (id) =>
    setNotes((ns) => ns.filter((n) => n.id !== id));

  const handleEmptyTrash = () => setNotes((ns) => ns.filter((n) => !n.deleted));

  const handleSave = (data) => {
    if (isNew) {
      const n = {
        id: generateUniqueId(),
        ...data,
        pinned: false,
        archived: false,
        deleted: false,
        createdAt: Date.now(),
      };
      setNotes((ns) => [n, ...ns]);
    } else {
      mutate(editNote.id, data);
    }
    setEditNote(null);
    setIsNew(false);
  };

  const openNew = () => {
    setEditNote({});
    setIsNew(true);
  };

  const openEdit = (note) => {
    if (note.deleted) return;
    setEditNote(note);
    setIsNew(false);
  };

  const filtered = notes
    .filter((n) => {
      if (view === "notes") return !n.archived && !n.deleted;
      if (view === "archive") return n.archived && !n.deleted;
      if (view === "trash") return n.deleted;
      if (view === "tag" && filterTag)
        return !n.archived && !n.deleted && n.tags.includes(filterTag);
      return false;
    })

    .filter((n) => {
      if (!search) return true;

      const q = search.toLowerCase();

      return (
        n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)
        //|| n.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

  const counts = {
    notes: notes.filter((n) => !n.archived && !n.deleted).length,
    archive: notes.filter((n) => n.archived && !n.deleted).length,
    trash: notes.filter((n) => n.deleted).length,
  };

  const viewTitle =
    view === "notes"
      ? "All Notes"
      : view === "archive"
        ? "Archive"
        : view === "trash"
          ? "Trash"
          : `Tag: ${filterTag}`;

  const emptyIcon =
    view === "notes"
      ? "📝"
      : view === "archive"
        ? "📦"
        : view === "trash"
          ? "🗑"
          : " 🏷";

  const emptyMessage = search
    ? "No notes match your search"
    : view === "notes"
      ? "No notes yet"
      : `${view === "archive" ? "Archive" : "Trash"} is empty`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;700&family=DM+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 3px; }
        input::placeholder, textarea::placeholder { color: #bbb; }
      `}</style>

      <div
        style={{
          display: "flex",
          height: "100vh",
          background: "#F7F5F0",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <Sidebar
          view={view}
          setView={setView}
          filterTag={filterTag}
          setFilterTag={setFilterTag}
          allTags={allTags}
          counts={counts}
          sidebarOpen={sidebarOpen}
          onNewNote={openNew}
        />

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <SearchBar
            search={search}
            setSearch={setSearch}
            view={view}
            filterTag={filterTag}
            onClearTag={() => {
              setView("notes");
              setFilterTag(null);
            }}
            onToggleSidebar={() => setSidebarOpen((v) => !v)}
          />

          {/* Content */}
          <div style={{ flex: 1, overflow: "auto", padding: "28px 28px" }}>
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 24,
              }}
            >
              <h1
                style={{
                  fontFamily: "'Lora', serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#1a1a1a",
                }}
              >
                {viewTitle}
              </h1>
              <span
                style={{
                  fontSize: 13,
                  color: "#aaa",
                  background: "#eee",
                  padding: "2px 10px",
                  borderRadius: 20,
                }}
              >
                {filtered.length}
              </span>
            </div>

            {/* Empty state */}
            {filtered.length === 0 ? (
              <div
                style={{ textAlign: "center", paddingTop: 80, color: "#bbb" }}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>
                  {emptyIcon}
                </div>
                <p
                  style={{
                    fontFamily: "'Lora', serif",
                    fontSize: 18,
                    color: "#ccc",
                  }}
                >
                  {emptyMessage}
                </p>
                {view === "notes" && !search && (
                  <button
                    onClick={openNew}
                    style={{
                      marginTop: 16,
                      background: "#F5C842",
                      border: "none",
                      padding: "10px 24px",
                      borderRadius: 12,
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: 14,
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    Create your first note
                  </button>
                )}
              </div>
            ) : view === "notes" || view === "tag" ? (
              <Home
                filtered={filtered}
                onEdit={openEdit}
                onPin={handlePin}
                onArchive={handleArchive}
                onTrash={handleTrash}
              />
            ) : view === "archive" ? (
              <Archive
                filtered={filtered}
                onEdit={openEdit}
                onArchive={handleArchive}
                onTrash={handleTrash}
              />
            ) : (
              <Trash
                filtered={filtered}
                onRestore={handleRestore}
                onDeletePermanent={handleDeletePermanently}
                onEmptyTrash={handleEmptyTrash}
              />
            )}
          </div>
        </div>

        {/* FAB for mobile */}
        <button
          onClick={openNew}
          style={{
            position: "fixed",
            bottom: 28,
            right: 28,
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: "#F5C842",
            border: "none",
            fontSize: 24,
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(245,200,66,0.5)",
            display: "none",
          }}
        >
          +
        </button>
      </div>

      {/* Responsive columns */}
      <style>{`
        @media(max-width:1100px){div{--cols:2!important}}
        @media(max-width:700px){div{--cols:1!important}}
      `}</style>

      {editNote !== null && (
        <NoteForm
          note={isNew ? null : editNote}
          onSave={handleSave}
          onClose={() => {
            setEditNote(null);
            setIsNew(false);
          }}
          allTags={allTags}
        />
      )}
    </>
  );
}
