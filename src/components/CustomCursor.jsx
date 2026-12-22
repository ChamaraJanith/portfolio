import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(-120);
  const cursorY = useMotionValue(-120);

  const trailX = useSpring(cursorX, { damping: 24, stiffness: 280, mass: 0.45 });
  const trailY = useSpring(cursorY, { damping: 24, stiffness: 280, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-interactive='true']")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          translateX: trailX,
          translateY: trailY,
          x: "-50%",
          y: "-50%",
          width: 480,
          height: 480,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 1,
          background: isHovering
            ? "radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 65%)"
            : "radial-gradient(circle, rgba(0, 240, 255, 0.065) 0%, transparent 65%)",
        }}
      />

      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          translateX: trailX,
          translateY: trailY,
          x: "-50%",
          y: "-50%",
          width: isHovering ? 46 : 32,
          height: isHovering ? 46 : 32,
          border: `1px solid ${isHovering ? "#10B981" : "rgba(0, 240, 255, 0.7)"}`,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          boxShadow: isHovering
            ? "0 0 18px rgba(16, 185, 129, 0.4)"
            : "0 0 12px rgba(0, 240, 255, 0.25)",
          transition: "width 0.2s ease, height 0.2s ease, border-color 0.2s ease",
        }}
        animate={{ scale: isClicking ? 0.82 : 1 }}
      />

      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          translateX: cursorX,
          translateY: cursorY,
          x: "-50%",
          y: "-50%",
          width: isHovering ? 8 : 5,
          height: isHovering ? 8 : 5,
          backgroundColor: isHovering ? "#10B981" : "#00F0FF",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          boxShadow: `0 0 10px ${isHovering ? "#10B981" : "#00F0FF"}`,
        }}
        animate={{ scale: isClicking ? 1.6 : 1 }}
      />
    </>
  );
};

export default CustomCursor;
