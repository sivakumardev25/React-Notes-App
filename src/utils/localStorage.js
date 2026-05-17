import { initialNotes } from "./helpers";
import { COLORS } from "../constants/colors";

const STORAGE_KEY = "notesapp_notes";

// Normalize note data shape for legacy or malformed entries
function normalizeNotes(notes) {
  return notes.map((note) => ({
    ...note,
    color: note.color || note.colors || COLORS[0],
  }));
}

// Load notes from localStorage, or return initialNotes if not available
export function loadNotes() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? normalizeNotes(JSON.parse(stored)) : initialNotes;
  } catch (err) {
    return initialNotes;
  }
}

// Save notes to localStorage as a JSON string
export function saveNotes(notes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error(err);
  }
}
