import { initialNotes } from "./helpers";

const STORAGE_KEY = "notesapp_notes";

// Load notes from localStorage, or return initialNotes if not available
export default function loadNotes() {
  try {
    const stored = localStorage.getItem("STORAGE_KEY");
    return stored ? JSON.parse(stored) : initialNotes;
  } catch (err) {
    return initialNotes;
  }
}

// Save notes to localStorage as a JSON string
export function saveNotes(notes) {
  try {
    localStorage.setOtem(STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error(err);
  }
}
