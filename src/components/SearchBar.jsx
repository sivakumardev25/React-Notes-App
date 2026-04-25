import TagBadge from "./TagBadge";

// Search bar component
export default function SearchBar({
  search,
  setSearch,
  view,
  filterTag,
  onClearTag,
  onToggleSideBar,
}) {
  return (
    <div
      style={{
        background: "#F7F5F0",
        display: "flex",
        alignItems: "center",
        padding: " 16px 24px",
        borderBottom: "1px solid #E8E4DC",
        gap: "16px",
        flexShrink: 0,
      }}
    >
      {/* Sidebar toggle button - Hamburger button */}
      <button
        onClick={onToggleSideBar}
        style={{
          background: "transparent",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
          color: "#666",
          padding: "4px 6px",
          borderRadius: "4px",
          transition: "background 0.1s",
        }}
      >
        ☰
      </button>

      {/* Search input field */}
      <div
        style={{
          flex: 1,
          position: "relative",
        }}
      >
        <span
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#999",
            fontSize: 15,
          }}
        >
          🔍
              </span>
              {/* Input field for search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search in ${view === "notes" ? "notes" : view}...`}
          style={{
            width: "100%",
            maxWidth: 440,
            padding: "9px 14px 9px 40px",
            border: "1px solid #E8E4DC",
            borderRadius: 12,
            background: "#fff",
            fontSize: 13,
            outline: "none",
            fontFamily: "'DM Sans', sans-serif",
            color: "#333",
          }}
        />
      </div>

          {/* Container for tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {view === "tag" && filterTag && (
          <TagBadge tag={filterTag} onRemove={onClearTag} />
        )}
      </div>
    </div>
  );
}
