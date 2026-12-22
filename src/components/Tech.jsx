import React, { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { SectionWrapper } from "../hoc";
import { technologies, techCategories, ecosystemBadges } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import SpotlightCard from "./SpotlightCard";

/* Scroll-Velocity & Direction-Reactive Kinetic Marquee */
const VelocityMarquee = ({ items }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [-1500, 0, 1500], [-3.5, 0, 3.5], {
    clamp: false,
  });

  const directionFactor = useRef(-1);
  const pausedRef = useRef(false);

  useAnimationFrame((_, delta) => {
    if (pausedRef.current) return;
    const vf = velocityFactor.get();
    if (vf < -0.05) directionFactor.current = 1; // Scroll UP -> glide right
    else if (vf > 0.05) directionFactor.current = -1; // Scroll DOWN -> glide left

    let moveBy = directionFactor.current * 45 * (delta / 1000);
    moveBy += directionFactor.current * Math.abs(vf) * 35 * (delta / 1000);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      style={{
        marginTop: "2.75rem",
        overflow: "hidden",
        position: "relative",
        padding: "0.85rem 0",
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <motion.div style={{ display: "flex", width: "max-content", x }}>
        {[...items, ...items].map((badge, i) => (
          <span
            key={`${badge}-${i}`}
            className="font-mono"
            style={{
              marginRight: "0.75rem",
              padding: "0.45rem 0.95rem",
              borderRadius: "999px",
              background: "rgba(15, 23, 42, 0.72)",
              border: "1px solid rgba(0, 240, 255, 0.2)",
              color: "#cbd5e1",
              fontSize: "0.75rem",
              whiteSpace: "nowrap",
            }}
          >
            ◆ {badge}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const Tech = () => {
  const [activeCat, setActiveCat] = useState("all");

  const filteredTech =
    activeCat === "all"
      ? technologies
      : technologies.filter((t) => t.category === activeCat);

  return (
    <>
      <motion.div variants={textVariant()}>
        <span className="section-kicker">Technical Arsenal</span>
        <h2 className="section-title">
          Languages, Cloud &amp; <span className="text-gradient">Hardware Stack</span>
        </h2>
      </motion.div>

      <div
        style={{
          marginTop: "2rem",
          marginBottom: "2rem",
          display: "flex",
          flexWrap: "wrap",
          gap: "0.55rem",
        }}
      >
        {techCategories.map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className="font-mono"
              style={{
                padding: "0.5rem 1.05rem",
                borderRadius: "999px",
                fontSize: "0.76rem",
                cursor: "pointer",
                border: active
                  ? "1px solid rgba(0, 240, 255, 0.5)"
                  : "1px solid rgba(148, 163, 184, 0.18)",
                background: active
                  ? "rgba(0, 240, 255, 0.14)"
                  : "rgba(15, 23, 42, 0.65)",
                color: active ? "#00F0FF" : "#94a3b8",
                transition: "all 0.2s ease",
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(126px, 1fr))",
          gap: "0.95rem",
        }}
      >
        {filteredTech.map((tech, index) => (
          <motion.div
            key={tech.name}
            layout
            variants={fadeIn("up", "tween", Math.min(index * 0.03, 0.35), 0.45)}
            whileHover={{ y: -5 }}
          >
            <SpotlightCard
              accent={tech.accent}
              style={{
                padding: "1.15rem 0.75rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.65rem",
                textAlign: "center",
                borderRadius: "18px",
              }}
            >
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  loading="lazy"
                  style={{
                    width: "30px",
                    height: "30px",
                    objectFit: "contain",
                    filter: tech.invertDark ? "invert(1) brightness(1.4)" : "none",
                  }}
                />
              </div>
              <span
                className="font-mono"
                style={{
                  fontSize: "0.74rem",
                  fontWeight: 600,
                  color: "#e2e8f0",
                }}
              >
                {tech.name}
              </span>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>

      <VelocityMarquee items={ecosystemBadges} />
    </>
  );
};

export default SectionWrapper(Tech, "skills");
