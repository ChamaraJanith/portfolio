import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import myLogo from "../images/my-logo.jpeg";

const BootSequence = () => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1050;
    let raf;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "radial-gradient(circle at center, #081226 0%, #04070f 70%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            cursor: "pointer",
          }}
        >
          {/* Official CJA Brand Emblem Reveal */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            style={{
              position: "relative",
              width: "120px",
              height: "120px",
              borderRadius: "28px",
              padding: "3px",
              background: "linear-gradient(135deg, #00F0FF, #3B82F6, #10B981)",
              boxShadow: "0 0 45px rgba(0, 240, 255, 0.32)",
              marginBottom: "1.75rem",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "25px",
                overflow: "hidden",
                background: "#0b1324",
              }}
            >
              <img
                src={myLogo}
                alt="Chamara Janith Abeyrathna Logo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: "scale(1.08)",
                }}
              />
            </div>
          </motion.div>

          <div style={{ width: "min(360px, 85vw)" }}>
            <div
              className="font-mono"
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.74rem",
                letterSpacing: "0.18em",
                color: "#00F0FF",
                marginBottom: "0.65rem",
              }}
            >
              <span>CJA.SYSTEMS // INITIALIZING</span>
              <span>{progress}%</span>
            </div>

            <div
              style={{
                height: "3px",
                width: "100%",
                background: "rgba(148, 163, 184, 0.14)",
                borderRadius: "999px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #00F0FF, #3B82F6, #10B981)",
                  boxShadow: "0 0 14px rgba(0, 240, 255, 0.8)",
                  transition: "width 0.04s linear",
                }}
              />
            </div>

            <div
              className="font-mono"
              style={{
                marginTop: "0.75rem",
                fontSize: "0.68rem",
                color: "#64748b",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>CHAMARA JANITH ABEYRATHNA</span>
              <span>CLICK TO ENTER</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootSequence;
