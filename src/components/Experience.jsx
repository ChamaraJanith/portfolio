import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pillars, certifications } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import SpotlightCard from "./SpotlightCard";
import { BriefcaseIcon, GraduationCapIcon, TrophyIcon } from "./Icons";

const pillarIcons = {
  Experience: <BriefcaseIcon size={20} />,
  Education: <GraduationCapIcon size={20} />,
  "Events & Community": <TrophyIcon size={20} />,
};

const Experience = () => {
  const [showCerts, setShowCerts] = useState(true);

  return (
    <>
      <motion.div variants={textVariant()}>
        <span className="section-kicker">Experience, Education &amp; Community</span>
        <h2 className="section-title">
          Engineering <span className="text-gradient">Journey</span>
        </h2>
      </motion.div>

      {/* 3-Column Bento Command Matrix */}
      <div className="grid-3-bento" style={{ marginTop: "2.5rem" }}>
        {pillars.map((item, idx) => (
          <motion.div
            key={item.category}
            variants={fadeIn("up", "tween", idx * 0.1, 0.6)}
          >
            <SpotlightCard
              accent={item.accent}
              style={{
                padding: "1.75rem",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.25rem",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    color: item.accent,
                    fontWeight: 700,
                    fontSize: "0.85rem",
                  }}
                >
                  <span
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: `${item.accent}18`,
                      border: `1px solid ${item.accent}45`,
                    }}
                  >
                    {pillarIcons[item.category]}
                  </span>
                  <span className="font-display">{item.category}</span>
                </div>
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.64rem",
                    letterSpacing: "0.14em",
                    color: "#64748b",
                  }}
                >
                  {item.tag}
                </span>
              </div>

              <h3
                className="font-display"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "#ffffff",
                  marginBottom: "0.3rem",
                }}
              >
                {item.title}
              </h3>

              <div
                style={{
                  fontSize: "0.92rem",
                  fontWeight: 600,
                  color: item.accent,
                  marginBottom: "0.35rem",
                }}
              >
                {item.org}
              </div>

              <div
                className="font-mono"
                style={{
                  fontSize: "0.74rem",
                  color: "#94a3b8",
                  marginBottom: "1rem",
                }}
              >
                {item.period}
              </div>

              <p
                style={{
                  fontSize: "0.88rem",
                  color: "#cbd5e1",
                  lineHeight: 1.65,
                  flex: 1,
                  marginBottom: "1.25rem",
                }}
              >
                {item.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {item.highlights.map((hl) => (
                  <span
                    key={hl}
                    className="font-mono"
                    style={{
                      fontSize: "0.7rem",
                      padding: "0.28rem 0.65rem",
                      borderRadius: "999px",
                      background: `${item.accent}12`,
                      border: `1px solid ${item.accent}35`,
                      color: item.accent,
                    }}
                  >
                    {hl}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Verified Certifications Drawer */}
      <div style={{ marginTop: "3rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1.25rem",
          }}
        >
          <div>
            <span
              className="font-mono"
              style={{
                fontSize: "0.75rem",
                color: "#00F0FF",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              Verified Credentials • {certifications.length} Milestones
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowCerts((s) => !s)}
            className="btn-cyber-ghost font-mono"
            style={{ padding: "0.45rem 1rem", fontSize: "0.76rem" }}
          >
            {showCerts ? "Collapse Credentials −" : "Expand Credentials +"}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showCerts && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              style={{ overflow: "hidden" }}
            >
              <div className="grid-3-projects">
                {certifications.map((cert) => (
                  <SpotlightCard
                    key={cert.title}
                    accent={cert.accent}
                    style={{ padding: "1.25rem 1.35rem" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "0.6rem",
                      }}
                    >
                      <span
                        className="font-mono"
                        style={{
                          fontSize: "0.7rem",
                          color: cert.accent,
                          fontWeight: 600,
                        }}
                      >
                        {cert.company_name}
                      </span>
                      <span
                        className="font-mono"
                        style={{ fontSize: "0.68rem", color: "#64748b" }}
                      >
                        {cert.date}
                      </span>
                    </div>
                    <h4
                      className="font-display"
                      style={{
                        fontSize: "0.98rem",
                        fontWeight: 700,
                        color: "#f8fafc",
                        marginBottom: "0.6rem",
                      }}
                    >
                      {cert.title}
                    </h4>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                      {cert.points.map((pt) => (
                        <span
                          key={pt}
                          style={{
                            fontSize: "0.72rem",
                            color: "#94a3b8",
                            background: "rgba(148, 163, 184, 0.08)",
                            padding: "0.2rem 0.55rem",
                            borderRadius: "8px",
                          }}
                        >
                          {pt}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
