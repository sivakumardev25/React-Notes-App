// import { useState, useEffect } from "react";

// // Components
// import Sidebar from "./components/Sidebar";
// import SearchBar from "./components/SearchBar";
// import NoteForm from "./components/NoteForm";
// import NoteCard from "./components/NoteCard";
import ActionBtn from "./components/ActionBtn";
import TagBadge from "./components/TagBadge";

// // Pages
// import Home from "./pages/Home";
// import Archive from "./pages/Archive";
// import Trash from "./pages/Trash";

// // Constants
// import { COLORS } from "./constants/colors";
// import { DEFAULT_TAGS, TAG_COLORS } from "./constants/tags";

// // Data
// import { initialNotes } from "./data/initialNotes";

export default function App() {
  return (
    <div style={{ padding: 40 }}>
      <ActionBtn title="Archive">📦</ActionBtn>
      <ActionBtn title="Delete" danger>
        🗑
      </ActionBtn>
      <TagBadge tag="Work" />
      <TagBadge tag="Personal" />
      <TagBadge tag="Ideas" onRemove={() => alert("removed!")} />
      <TagBadge tag="CustomTag" /> {/* tests the fallback color */}
      
    </div>
  );
}
