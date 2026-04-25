import { COLORS } from "../constants/colors";

// generate a unique ID using current timestamp and random number
export function generateUniqueId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
  //   console.log("Generated Unique ID:", id);
}

// format date to "Month Day, Year" format
export function formatDate(date) {
  const d = new Date(date);

  const options = {
    month: "short",
    day: "numeric",
    year: "numeric",
  };

  return d.toLocaleDateString("en-US", options);
  // console.log("Formatted Date:", formattedDate);
}

export const initialNotes = [
  {
    id: generateUniqueId(),
    title: "Welcome to Notes App",
    body: "This is your first note. You can edit or delete it.",
    tags: ["Personal"],
    colors: COLORS[Math.floor(Math.random() * COLORS.length)],
    pinned: true,
    archived: false,
    trashed: false,
    createdAt: Date.now() - 86000000 * 3,
  },

  {
    id: generateUniqueId(),
    title: "Organize Your Notes",
    body: "Use tags and colors to keep your notes organized.",
    tags: ["Ideas"],
    colors: COLORS[Math.floor(Math.random() * COLORS.length)],
    pinned: false,
    archived: false,
    trashed: false,
    createdAt: Date.now() - 86000000 * 2,
  },

  {
    id: generateUniqueId(),
    title: "Archive Old Notes",
    body: "You can archive notes that you don't need right now but want to keep.",
    tags: ["Important"],
    colors: COLORS[Math.floor(Math.random() * COLORS.length)],
    pinned: false,
    archived: true,
    trashed: false,
    createdAt: Date.now() - 86000000,
  },
  {
    id: generateUniqueId(),
    title: "Weekend Groceries",
    body: "Milk, eggs, sourdough bread, avocados, Greek yogurt, coffee beans.",
    tags: ["Personal", "Todo"],
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    pinned: false,
    archived: false,
    deleted: false,
    createdAt: Date.now() - 3600000,
  },
];
