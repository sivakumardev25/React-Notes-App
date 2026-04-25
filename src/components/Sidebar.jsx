export default function Sidebar({
  view, // view: "notes", "archive", "trash", "tag"
  setView,
  filterTag, //selected tag
  setFilterTag,
  allTags,
  counts, // { notes, archive, trash }
  sidebarOpen,
  onNewNote,
}) {
  // Navigation items
  const navItems = [
    { id: "notes", label: "All Notes", icon: "📝", count: counts.notes },
    { id: "archive", label: "Archive", icon: "📦", count: counts.archived },
    { id: "trash", label: "Trash", icon: "🗑️", count: counts.trash },
  ];

  return (
    // main container for sidebar
    <div
      style={{
        width: sidebarOpen ? 240 : 0,
        minWidth: sidebarOpen ? 240 : 0,
        background: "#1C1B18",
        overflow: "hidden",
        transition: "width 0.2s, min-width 0.2s",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      }}
    >
      <div style={{ padding: "28px 20px 20px" }}>
        {/* Logo  */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              background: "F5C842",
              display: "flex",
              alignItems: "center",
              jusifyContent: "center",
              fontSize: 16,
            }}
          >
            ✍️
          </div>
          <span
            style={{
              fontFamily: "'Lora', serif",
              fontSize: 18,
              fontWeight: 700,
              color: "#F7F5F0",
              letterSpacing: "-0.02em",
            }}
          >
            Notespace
          </span>
        </div>

        {/* New Note Button */}
        <button
          onClick={onNewNote}
          style={{
            width: "100%",
            padding: "10px 16px",
            background: "#F5C842",
            border: "none",
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 600,
            color: "#1C1B18",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            marginBottom: 24,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          <span style={{ fontSize: 16 }}>+ </span> New Note
        </button>

        {/* Nav Items */}

        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setView(item.id);
              setFilterTag(null);
            }}
            style={{
              width: "100%",
              padding: "9px 12px",
              background: view === item.id ? "#2E2D28" : "transparent",
              border: "none",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              marginBottom: 2,
              textAlign: "left",
              transition: "background .1s",
            }}
          >
            <span
              style={{
                fontSize: 13,
                color: view === item.id ? "#F7F5F0" : "#9E9B8E",
                fontWeight: view === item.id ? 600 : 400,
                flex: 1,
              }}
            >
              {item.label}
            </span>
            {item.count > 0 && (
              <span
                style={{
                  fontSize: 11,
                  background: "#3A3830",
                  color: "#9E9B8E",
                  padding: "2px 7px",
                  borderRadius: 20,
                }}
              >
                {item.count}
              </span>
            )}
          </button>
        ))}

        {/* Tags Sesction */}
        <div
          style={{
            borderTop: "1px solid #2E2D28",
            marginTop: 20,
            paddingTop: 16,
          }}
        >
          <p
            style={{
              fontSize: 11,
              color: "#5A5850",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: 10,
              paddingLeft: 12,
            }}
          >
            Tags
                  </p>
                  
                  {/* Tags List */}

          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setView("tag");
                setFilterTag(tag);
              }}
              style={{
                width: "100%",
                padding: "9px 12px",
                background:
                  view === "tag" && filterTag === tag
                    ? "#2E2D28"
                    : "transparent",
                border: "none",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                gap: 10,
                cursor: "pointer",
                marginBottom: 2,
                textAlign: "left",
                transition: "background .1s",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#5A5850",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 13,
                  color:
                    view === "tag" && filterTag === tag ? "#F7F5F0" : "#9E9B8E",
                }}
              >
                {tag}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
