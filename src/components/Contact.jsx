import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { slideIn, textVariant } from "../utils/motion";
import EarthCanvas from "./canvas/Earth";
import SpotlightCard from "./SpotlightCard";
import { profile } from "../constants";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./Icons";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`);
      window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, "_blank");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4500);
    }, 650);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(4, 7, 15, 0.72)",
    padding: "0.9rem 1.1rem",
    color: "#f8fafc",
    borderRadius: "12px",
    outline: "none",
    border: "1px solid rgba(148, 163, 184, 0.18)",
    fontSize: "0.94rem",
    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
  };

  return (
    <>
      <motion.div variants={textVariant()}>
        <span className="section-kicker">Telemetry Uplink</span>
        <h2 className="section-title">
          Initiate <span className="text-gradient">Connection</span>
        </h2>
      </motion.div>

      <div className="contact-layout" style={{ marginTop: "2.5rem" }}>
        {/* Left: Console Form */}
        <motion.div variants={slideIn("left", "tween", 0.1, 0.7)}>
          <SpotlightCard
            accent="#00F0FF"
            style={{ padding: "clamp(1.5rem, 3vw, 2.35rem)" }}
          >
            {/* Direct Email Copy Strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "0.75rem",
                padding: "0.85rem 1rem",
                borderRadius: "14px",
                background: "rgba(0, 240, 255, 0.06)",
                border: "1px solid rgba(0, 240, 255, 0.22)",
                marginBottom: "1.65rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <span style={{ color: "#00F0FF", display: "flex" }}>
                  <MailIcon size={18} />
                </span>
                <span className="font-mono" style={{ fontSize: "0.82rem", color: "#e2e8f0" }}>
                  {profile.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.38rem 0.78rem",
                  borderRadius: "999px",
                  border: "1px solid rgba(0, 240, 255, 0.35)",
                  background: "rgba(4, 7, 15, 0.75)",
                  color: copied ? "#10B981" : "#00F0FF",
                  fontSize: "0.72rem",
                  cursor: "pointer",
                }}
              >
                {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
            >
              <label style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                <span
                  className="font-mono"
                  style={{ fontSize: "0.72rem", color: "#94a3b8", letterSpacing: "0.1em" }}
                >
                  YOUR NAME
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  style={inputStyle}
                />
              </label>

              <label style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                <span
                  className="font-mono"
                  style={{ fontSize: "0.72rem", color: "#94a3b8", letterSpacing: "0.1em" }}
                >
                  YOUR EMAIL
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  style={inputStyle}
                />
              </label>

              <label style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                <span
                  className="font-mono"
                  style={{ fontSize: "0.72rem", color: "#94a3b8", letterSpacing: "0.1em" }}
                >
                  MESSAGE PAYLOAD
                </span>
                <textarea
                  rows={4}
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your engineering team, role, or project..."
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </label>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                <button
                  type="submit"
                  className="btn-cyber-primary"
                  disabled={status === "sending"}
                >
                  {status === "sending"
                    ? "Dispatching..."
                    : status === "sent"
                    ? "Transmission Ready ✓"
                    : "Transmit Message"}
                </button>
                {status === "sent" && (
                  <span className="font-mono" style={{ fontSize: "0.76rem", color: "#10B981" }}>
                    Email client opened for direct dispatch.
                  </span>
                )}
              </div>
            </form>

            {/* Social Uplink Row */}
            <div
              style={{
                marginTop: "1.85rem",
                paddingTop: "1.35rem",
                borderTop: "1px solid rgba(148, 163, 184, 0.14)",
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
              }}
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="btn-cyber-ghost"
                style={{ padding: "0.55rem 1.05rem", fontSize: "0.84rem" }}
              >
                <GitHubIcon size={16} /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-cyber-ghost"
                style={{ padding: "0.55rem 1.05rem", fontSize: "0.84rem" }}
              >
                <LinkedInIcon size={16} /> LinkedIn
              </a>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right: 3D Fresnel Telemetry Earth */}
        <motion.div
          variants={slideIn("right", "tween", 0.15, 0.7)}
          style={{
            position: "relative",
            height: "clamp(360px, 48vw, 520px)",
            borderRadius: "24px",
            overflow: "hidden",
          }}
        >
          <EarthCanvas />
          <div
            className="font-mono"
            style={{
              position: "absolute",
              bottom: "1rem",
              left: "50%",
              transform: "translateX(-50%)",
              padding: "0.45rem 0.9rem",
              borderRadius: "999px",
              background: "rgba(4, 7, 15, 0.78)",
              border: "1px solid rgba(0, 240, 255, 0.25)",
              fontSize: "0.7rem",
              color: "#00F0FF",
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            DRAG GLOBE • COLOMBO {profile.coordinates}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
