import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { flagships, selectedProjects } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import SpotlightCard from "./SpotlightCard";
import { ArrowUpRightIcon, CloseIcon, TerminalIcon } from "./Icons";

/* Live Architectural Telemetry Visualizers for each Flagship */
const TelemetryPreview = ({ project }) => {
  const { telemetryType, accent } = project;

  if (telemetryType === "microservices") {
    const services = [
      "User :5001",
      "Doctor :5002",
      "Appt :5003",
      "Gemini :5004",
      "Jitsi :5005",
      "Notify :5006",
      "Fee :5007",
      "PayHere :5009",
    ];
    return (
      <div
        style={{
          padding: "1.15rem",
          borderRadius: "16px",
          background: "rgba(4, 7, 15, 0.85)",
          border: `1px solid ${accent}30`,
        }}
      >
        <div
          className="font-mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.68rem",
            color: accent,
            marginBottom: "0.85rem",
          }}
        >
          <span>K8S :: NEXUSCARE NAMESPACE</span>
          <span>NODEPORT :30080</span>
        </div>

        <div
          className="font-mono"
          style={{
            textAlign: "center",
            padding: "0.5rem",
            borderRadius: "10px",
            background: "rgba(0, 240, 255, 0.1)",
            border: "1px solid rgba(0, 240, 255, 0.35)",
            fontSize: "0.74rem",
            color: "#fff",
            marginBottom: "0.75rem",
          }}
        >
          Express API Gateway :8080 (CORS + Proxy)
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0.4rem",
            marginBottom: "0.75rem",
          }}
        >
          {services.map((svc, i) => (
            <motion.div
              key={svc}
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }}
              className="font-mono"
              style={{
                padding: "0.4rem 0.3rem",
                borderRadius: "8px",
                background: "rgba(15, 23, 42, 0.9)",
                border: "1px solid rgba(148, 163, 184, 0.18)",
                fontSize: "0.6rem",
                textAlign: "center",
                color: "#cbd5e1",
              }}
            >
              {svc}
            </motion.div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
          <div
            className="font-mono"
            style={{
              padding: "0.42rem",
              borderRadius: "8px",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              fontSize: "0.65rem",
              color: "#10B981",
              textAlign: "center",
            }}
          >
            MongoDB Atlas (DB/Svc)
          </div>
          <div
            className="font-mono"
            style={{
              padding: "0.42rem",
              borderRadius: "8px",
              background: "rgba(249, 115, 22, 0.12)",
              border: "1px solid rgba(249, 115, 22, 0.35)",
              fontSize: "0.65rem",
              color: "#fb923c",
              textAlign: "center",
            }}
          >
            RabbitMQ :5672 Bus
          </div>
        </div>
      </div>
    );
  }

  if (telemetryType === "geospatial") {
    return (
      <div
        style={{
          padding: "1.15rem",
          borderRadius: "16px",
          background: "rgba(4, 7, 15, 0.85)",
          border: `1px solid ${accent}30`,
        }}
      >
        <div
          className="font-mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.68rem",
            color: accent,
            marginBottom: "0.85rem",
          }}
        >
          <span>CLIMORA // LIVE DISASTER &amp; EDU FLOW</span>
          <span>OAUTH 2.0 + SOCKET.IO</span>
        </div>

        <div
          style={{
            position: "relative",
            height: "130px",
            borderRadius: "12px",
            background:
              "radial-gradient(circle at center, rgba(56, 189, 248, 0.14) 0%, rgba(4, 7, 15, 0.95) 72%)",
            border: "1px solid rgba(56, 189, 248, 0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            marginBottom: "0.75rem",
          }}
        >
          {[40, 78, 115].map((size, idx) => (
            <motion.div
              key={size}
              animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.25, 0.6, 0.25] }}
              transition={{ duration: 3, repeat: Infinity, delay: idx * 0.45 }}
              style={{
                position: "absolute",
                width: size,
                height: size,
                borderRadius: "50%",
                border: "1px dashed rgba(56, 189, 248, 0.4)",
              }}
            />
          ))}
          <div className="font-mono" style={{ textAlign: "center", zIndex: 2 }}>
            <div style={{ fontSize: "0.74rem", color: "#fff", fontWeight: 700 }}>
              LEAFLET GIS + OPENWEATHERMAP
            </div>
            <div style={{ fontSize: "0.64rem", color: "#38BDF8", marginTop: "0.2rem" }}>
              Shelters • Incidents • Climate News
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
          <div
            className="font-mono"
            style={{
              padding: "0.45rem",
              borderRadius: "8px",
              background: "rgba(56, 189, 248, 0.1)",
              fontSize: "0.65rem",
              color: "#cbd5e1",
              textAlign: "center",
            }}
          >
            Articles + YouTube + MCQ
          </div>
          <div
            className="font-mono"
            style={{
              padding: "0.45rem",
              borderRadius: "8px",
              background: "rgba(245, 158, 11, 0.12)",
              fontSize: "0.65rem",
              color: "#F59E0B",
              textAlign: "center",
            }}
          >
            Jest • Supertest • Artillery
          </div>
        </div>
      </div>
    );
  }

  if (telemetryType === "tactical") {
    return (
      <div
        style={{
          padding: "1.15rem",
          borderRadius: "16px",
          background: "rgba(4, 7, 15, 0.85)",
          border: `1px solid ${accent}30`,
        }}
      >
        <div
          className="font-mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.68rem",
            color: accent,
            marginBottom: "0.85rem",
          }}
        >
          <span>DWC SRI LANKA • SE3070</span>
          <span>593 / 593 TESTS PASSING</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.48rem" }}>
          {project.testBreakdown?.map((row) => (
            <div
              key={row.uc}
              style={{
                padding: "0.45rem 0.65rem",
                borderRadius: "8px",
                background: row.mine ? "rgba(16, 185, 129, 0.14)" : "rgba(15, 23, 42, 0.85)",
                border: row.mine
                  ? "1px solid rgba(16, 185, 129, 0.45)"
                  : "1px solid rgba(148, 163, 184, 0.14)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span className="font-mono" style={{ fontSize: "0.67rem", color: "#e2e8f0" }}>
                <strong style={{ color: row.mine ? "#10B981" : "#94a3b8" }}>{row.uc}</strong>{" "}
                {row.mine ? "• HWC Response (Mine)" : "• " + row.focus.split(" ")[0]}
              </span>
              <span
                className="font-mono"
                style={{ fontSize: "0.68rem", color: "#10B981", fontWeight: 700 }}
              >
                {row.tests} PASS
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "1.15rem",
        borderRadius: "16px",
        background: "rgba(4, 7, 15, 0.85)",
        border: `1px solid ${accent}30`,
      }}
    >
      <div
        className="font-mono"
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.68rem",
          color: accent,
          marginBottom: "0.85rem",
        }}
      >
        <span>ESP32 IOT UNIT // FIRMWARE</span>
        <span>4 TRANSIT PILLARS</span>
      </div>

      <div
        className="font-mono"
        style={{
          padding: "0.75rem",
          borderRadius: "10px",
          background: "#062116",
          border: "2px solid rgba(16, 185, 129, 0.4)",
          color: "#34d399",
          fontSize: "0.72rem",
          lineHeight: 1.5,
          marginBottom: "0.75rem",
          boxShadow: "inset 0 0 18px rgba(16, 185, 129, 0.2)",
        }}
      >
        <div>MOREABLE BUS SOS : READY</div>
        <div>GPS:LIVE | CONC:15%/20%</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.45rem" }}>
        {["Passenger App", "Guardian Web", "Bus Crew QR", "Admin Dispatch"].map((role) => (
          <div
            key={role}
            className="font-mono"
            style={{
              padding: "0.42rem",
              borderRadius: "8px",
              background: "rgba(245, 158, 11, 0.1)",
              border: "1px solid rgba(245, 158, 11, 0.28)",
              fontSize: "0.65rem",
              color: "#fcd34d",
              textAlign: "center",
            }}
          >
            {role}
          </div>
        ))}
      </div>
    </div>
  );
};

/* Bidirectional 3D Scroll-Scrubbed Flagship Card */
const ParallaxFlagshipCard = ({ project, onInspect }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const rawRotateX = useTransform(scrollYProgress, [0, 0.45, 1], [4.5, 0, -3.5]);
  const rawScale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.95, 1, 1, 0.96]);
  const rawY = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -24]);

  const rotateX = useSpring(rawRotateX, { stiffness: 160, damping: 24 });
  const scale = useSpring(rawScale, { stiffness: 160, damping: 24 });
  const y = useSpring(rawY, { stiffness: 160, damping: 24 });

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        scale,
        y,
        transformPerspective: 1200,
      }}
    >
      <SpotlightCard
        accent={project.accent}
        style={{ padding: "clamp(1.35rem, 3vw, 2.15rem)" }}
      >
        <div className="flagship-inner">
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "0.7rem",
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  padding: "0.24rem 0.6rem",
                  borderRadius: "999px",
                  background: `${project.accent}18`,
                  border: `1px solid ${project.accent}45`,
                  color: project.accent,
                  fontWeight: 700,
                }}
              >
                BUILD // {project.indexLabel}
              </span>
              <span className="font-mono" style={{ fontSize: "0.72rem", color: "#94a3b8" }}>
                {project.subtitle}
              </span>
            </div>

            <h3
              className="font-display"
              style={{
                fontSize: "clamp(1.55rem, 2.6vw, 2.1rem)",
                fontWeight: 700,
                color: "#ffffff",
                marginBottom: "0.55rem",
              }}
            >
              {project.name}
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                fontSize: "0.94rem",
                lineHeight: 1.68,
                marginBottom: "1.1rem",
              }}
            >
              {project.tagline} {project.description}
            </p>

            {/* Metrics Row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "0.65rem",
                marginBottom: "1.15rem",
              }}
            >
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  style={{
                    padding: "0.55rem 0.7rem",
                    borderRadius: "10px",
                    background: "rgba(15, 23, 42, 0.72)",
                    border: "1px solid rgba(148, 163, 184, 0.14)",
                  }}
                >
                  <div
                    className="font-mono"
                    style={{ fontSize: "0.64rem", color: "#64748b", textTransform: "uppercase" }}
                  >
                    {m.label}
                  </div>
                  <div
                    className="font-display"
                    style={{ fontSize: "0.92rem", fontWeight: 700, color: project.accent }}
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.4rem",
                marginBottom: "1.25rem",
              }}
            >
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono"
                  style={{
                    fontSize: "0.68rem",
                    padding: "0.24rem 0.6rem",
                    borderRadius: "8px",
                    background: "rgba(148, 163, 184, 0.08)",
                    border: "1px solid rgba(148, 163, 184, 0.16)",
                    color: "#cbd5e1",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="btn-cyber-primary"
                style={{ padding: "0.68rem 1.3rem", fontSize: "0.86rem" }}
              >
                Inspect Architecture
              </button>
              {project.links.map((lnk) => (
                <a
                  key={lnk.label}
                  href={lnk.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-cyber-ghost"
                  style={{ padding: "0.65rem 1.2rem", fontSize: "0.85rem" }}
                >
                  {lnk.label} <ArrowUpRightIcon size={15} />
                </a>
              ))}
            </div>
          </div>

          <TelemetryPreview project={project} />
        </div>
      </SpotlightCard>
    </motion.div>
  );
};

const ArchitectureModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          background: "rgba(2, 5, 12, 0.84)",
          backdropFilter: "blur(14px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.25rem",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          onClick={(e) => e.stopPropagation()}
          className="obsidian-card modal-scroll"
          style={{
            maxWidth: "860px",
            width: "100%",
            maxHeight: "88vh",
            overflowY: "auto",
            padding: "clamp(1.5rem, 3vw, 2.5rem)",
            borderColor: `${project.accent}50`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "1rem",
              marginBottom: "1.25rem",
            }}
          >
            <div>
              <span
                className="font-mono"
                style={{
                  fontSize: "0.74rem",
                  color: project.accent,
                  letterSpacing: "0.16em",
                }}
              >
                FLAGSHIP ARCHITECTURE // {project.indexLabel}
              </span>
              <h3
                className="font-display"
                style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#fff" }}
              >
                {project.name} — {project.subtitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "rgba(148, 163, 184, 0.12)",
                border: "1px solid rgba(148, 163, 184, 0.24)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <p style={{ color: "#cbd5e1", lineHeight: 1.72, marginBottom: "1.5rem" }}>
            {project.description}
          </p>

          {project.ownershipTitle && (
            <div
              className="font-mono"
              style={{
                fontSize: "0.78rem",
                color: project.accent,
                marginBottom: "0.75rem",
                letterSpacing: "0.06em",
              }}
            >
              {project.ownershipTitle}
            </div>
          )}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.7rem",
              marginBottom: "1.5rem",
            }}
          >
            {project.highlights.map((hl) => (
              <div
                key={hl}
                style={{
                  padding: "0.85rem 1rem",
                  borderRadius: "12px",
                  background: "rgba(15, 23, 42, 0.65)",
                  border: "1px solid rgba(148, 163, 184, 0.15)",
                  fontSize: "0.88rem",
                  color: "#e2e8f0",
                  lineHeight: 1.6,
                }}
              >
                {hl}
              </div>
            ))}
          </div>

          {project.architectureDiagram && (
            <div style={{ marginBottom: "1.5rem" }}>
              <div
                className="font-mono"
                style={{
                  fontSize: "0.74rem",
                  color: "#94a3b8",
                  marginBottom: "0.55rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                }}
              >
                <TerminalIcon size={14} /> SERVICE TOPOLOGY &amp; PORTS
              </div>
              <pre
                className="font-mono"
                style={{
                  padding: "1rem",
                  borderRadius: "14px",
                  background: "#04070f",
                  border: "1px solid rgba(0, 240, 255, 0.25)",
                  color: "#00F0FF",
                  fontSize: "0.72rem",
                  overflowX: "auto",
                  lineHeight: 1.5,
                }}
              >
                {project.architectureDiagram}
              </pre>
            </div>
          )}

          {project.testBreakdown && (
            <div style={{ marginBottom: "1.5rem", overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "0.84rem",
                }}
              >
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(148, 163, 184, 0.2)", color: "#94a3b8" }}>
                    <th style={{ textAlign: "left", padding: "0.6rem" }}>Use Case</th>
                    <th style={{ textAlign: "left", padding: "0.6rem" }}>Module Focus</th>
                    <th style={{ textAlign: "center", padding: "0.6rem" }}>Tests</th>
                    <th style={{ textAlign: "center", padding: "0.6rem" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {project.testBreakdown.map((row) => (
                    <tr
                      key={row.uc}
                      style={{
                        borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
                        background: row.mine ? "rgba(16, 185, 129, 0.08)" : "transparent",
                      }}
                    >
                      <td className="font-mono" style={{ padding: "0.6rem", fontWeight: 700, color: "#fff" }}>
                        {row.uc}
                      </td>
                      <td style={{ padding: "0.6rem", color: "#cbd5e1" }}>{row.focus}</td>
                      <td className="font-mono" style={{ padding: "0.6rem", textAlign: "center", color: "#00F0FF" }}>
                        {row.tests}
                      </td>
                      <td className="font-mono" style={{ padding: "0.6rem", textAlign: "center", color: "#10B981" }}>
                        {row.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {project.links.map((lnk) => (
              <a
                key={lnk.label}
                href={lnk.url}
                target="_blank"
                rel="noreferrer"
                className={lnk.primary ? "btn-cyber-primary" : "btn-cyber-ghost"}
              >
                {lnk.label} <ArrowUpRightIcon size={16} />
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Works = () => {
  const [selectedFlagship, setSelectedFlagship] = useState(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Full-Stack & AI", "Mobile & IoT", "R&D"];
  const visibleProjects =
    filter === "All"
      ? selectedProjects
      : selectedProjects.filter((p) => p.category === filter);

  return (
    <>
      <motion.div variants={textVariant()}>
        <span className="section-kicker">Flagship Engineering Builds</span>
        <h2 className="section-title">
          Production &amp; <span className="text-gradient">Systems Showcase</span>
        </h2>
      </motion.div>

      <motion.p
        variants={fadeIn("up", "tween", 0.08, 0.6)}
        style={{
          marginTop: "1rem",
          color: "#94a3b8",
          maxWidth: "720px",
          fontSize: "1.02rem",
          lineHeight: 1.7,
        }}
      >
        Deep-dive into distributed microservices, disaster-response GIS platforms, automated
        wildlife conservation systems, and ESP32 IoT hardware. Click{" "}
        <strong style={{ color: "#00F0FF" }}>Inspect Architecture</strong> on any flagship for the
        full technical blueprint.
      </motion.p>

      {/* 4 Bidirectional Scroll-Scrubbed Flagship Spotlight Cards */}
      <div
        style={{
          marginTop: "2.75rem",
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
        }}
      >
        {flagships.map((project) => (
          <ParallaxFlagshipCard
            key={project.id}
            project={project}
            onInspect={setSelectedFlagship}
          />
        ))}
      </div>

      {/* Selected Portfolio & Academic Projects */}
      <div style={{ marginTop: "4.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div>
            <span className="section-kicker">Selected Portfolio &amp; Academic Builds</span>
            <h3
              className="font-display"
              style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#fff" }}
            >
              More Engineering <span className="text-gradient-emerald">Artifacts</span>
            </h3>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className="font-mono"
                  style={{
                    padding: "0.45rem 0.9rem",
                    borderRadius: "999px",
                    fontSize: "0.74rem",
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
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid-3-projects">
          {visibleProjects.map((proj) => (
            <motion.div
              key={proj.name}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.35 }}
            >
              <SpotlightCard
                accent={proj.accent}
                style={{
                  padding: "1.5rem",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                    marginBottom: "0.65rem",
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: "0.65rem",
                      color: proj.accent,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {proj.kicker}
                  </span>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${proj.name}`}
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(148, 163, 184, 0.1)",
                      color: "#e2e8f0",
                      flexShrink: 0,
                      textDecoration: "none",
                    }}
                  >
                    <ArrowUpRightIcon size={15} />
                  </a>
                </div>

                <h4
                  className="font-display"
                  style={{
                    fontSize: "1.22rem",
                    fontWeight: 700,
                    color: "#ffffff",
                    marginBottom: "0.6rem",
                  }}
                >
                  {proj.name}
                </h4>

                <p
                  style={{
                    color: "#94a3b8",
                    fontSize: "0.86rem",
                    lineHeight: 1.65,
                    flex: 1,
                    marginBottom: "1rem",
                  }}
                >
                  {proj.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono"
                      style={{
                        fontSize: "0.67rem",
                        padding: "0.2rem 0.55rem",
                        borderRadius: "8px",
                        background: `${proj.accent}12`,
                        border: `1px solid ${proj.accent}30`,
                        color: proj.accent,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {selectedFlagship && (
        <ArchitectureModal
          project={selectedFlagship}
          onClose={() => setSelectedFlagship(null)}
        />
      )}
    </>
  );
};

export default SectionWrapper(Works, "work");
