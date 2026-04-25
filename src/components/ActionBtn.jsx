import { useState } from "react";

// Action button component that can be used for various actions like edit, delete, archive, etc.
export default function ActionBtn({ children, onClick, title, danger }) {
// State to track hover effect for better UX
    const [hover, setHover] = useState(false);

    return (
    //   Button with dynamic styles based on hover state and danger prop
    <button
      title={title}
      onClick={onClick}
            // Toggle hover state on mouse enter and leave for visual feedback
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    
            // Apply styles for normal, hover, and danger states
          style={{
              backgroundColor: hover ? (danger ? "#fee2e2" : "#f0f0f0") : "transparent",
              border: "none",
              borderRadius: "4px",
              padding: "4px 8px",
              cursor: "pointer",
              fontSize: "14px",
              color: danger && hover ? "#dc2626" : "#333",
              transition: "background 0.1s",
          }}
        >
            {children}
    </button>
  );
}
