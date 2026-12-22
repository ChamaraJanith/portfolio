import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { navLinks } from "../constants";

const waypoints = [{ id: "top", title: "Home" }, ...navLinks];

const ScrollTelemetryHUD = () => {
  const { scrollYProgress } = useScroll();
  const [percent, setPercent] = useState(0);
  const [direction, setDirection] = useState("down");
  const [activeId, setActiveId] = useState("top");
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currY = window.scrollY;
      if (currY > lastY + 2) setDirection("down");
      else if (currY < lastY - 2) setDirection("up");
      lastY = currY;

      setShowTopBtn(currY > 420);

      if (currY < 260) {
        setActiveId("top");
        return;
      }

      const sections = navLinks
        .map((n) => ({ id: n.id, el: document.getElementById(n.id) }))
        .filter((item) => item.el);

      const trigger = currY + window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].el.offsetTop <= trigger) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };

    const unsub = scrollYProgress.on("change", (v) => {
      setPercent(Math.round(v * 100));
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      unsub();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollYProgress]);

  const jumpTo = (id) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop Right-Edge Telemetry Waypoint Rail */}
      <aside
        className="scroll-rail-desktop"
        aria-label="Scroll Waypoints"
        style={{
          position: "fixed",
          right: "1.25rem",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 55,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "0.65rem",
          padding: "0.85rem 0.7rem",
          borderRadius: "999px",
          background: "rgba(7, 11, 24, 0.58)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(148, 163, 184, 0.14)",
        }}
      >
        <div
          className="font-mono"
          style={{
            fontSize: "0.62rem",
            color: direction === "down" ? "#00F0FF" : "#10B981",
            letterSpacing: "0.08em",
            textAlign: "center",
            width: "100%",
          }}
        >
          {direction === "down" ? "▼" : "▲"} {String(percent).padStart(2, "0")}%
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", alignItems: "center", width: "100%" }}>
          {waypoints.map((wp) => {
            const active = activeId === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => jumpTo(wp.id)}
                title={wp.title}
                style={{
                  position: "relative",
                  width: active ? "12px" : "8px",
                  height: active ? "12px" : "8px",
                  borderRadius: "50%",
                  border: active
                    ? "2px solid #00F0FF"
                    : "1px solid rgba(148, 163, 184, 0.45)",
                  background: active ? "#00F0FF" : "transparent",
                  boxShadow: active ? "0 0 12px #00F0FF" : "none",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                }}
              />
            );
          })}
        </div>
      </aside>

      {/* Floating Scroll-To-Top Pill */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.9 }}
            whileHover={{ y: -3, scale: 1.05 }}
            onClick={() => jumpTo("top")}
            aria-label="Scroll to top"
            className="font-mono"
            style={{
              position: "fixed",
              right: "1.25rem",
              bottom: "1.25rem",
              zIndex: 55,
              display: "flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: "0.55rem 0.95rem",
              borderRadius: "999px",
              background: "rgba(7, 11, 24, 0.85)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(0, 240, 255, 0.35)",
              color: "#00F0FF",
              fontSize: "0.72rem",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 12px 28px -8px rgba(0, 240, 255, 0.35)",
            }}
          >
            ▲ TOP
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1120px) {
          .scroll-rail-desktop { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default ScrollTelemetryHUD;
