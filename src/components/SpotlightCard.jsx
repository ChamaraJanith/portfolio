import React, { useRef, useState } from "react";

const SpotlightCard = ({
  children,
  accent = "#00F0FF",
  className = "",
  style = {},
  onClick,
}) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      className={`obsidian-card ${className}`}
      style={{
        ...style,
        borderColor: hovered ? `${accent}55` : undefined,
      }}
    >
      {/* Cursor-tracking volumetric spotlight glare */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.35s ease",
          background: `radial-gradient(520px circle at ${coords.x}% ${coords.y}%, ${accent}1a, transparent 60%)`,
          zIndex: 0,
        }}
      />
      <div style={{ position: "relative", zIndex: 1, height: "100%" }}>
        {children}
      </div>
    </div>
  );
};

export default SpotlightCard;
