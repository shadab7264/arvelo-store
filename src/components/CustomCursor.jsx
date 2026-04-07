import { useEffect, useState } from "react";

function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: pos.y - 10,
        left: pos.x - 10,
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        background: "black",
        boxShadow: "0 0 20px rgba(0,0,0,0.4)",
        pointerEvents: "none",
        zIndex: 9999,
        transition: "0.08s"
      }}
    />
  );
}

export default CustomCursor;