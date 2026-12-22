import React from "react";
import { profile, navLinks } from "../constants";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import myLogo from "../images/my-logo.jpeg";

const Footer = () => {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 5,
        borderTop: "1px solid rgba(148, 163, 184, 0.14)",
        background: "rgba(4, 7, 15, 0.88)",
        backdropFilter: "blur(16px)",
        padding: "2.75rem clamp(1.25rem, 4vw, 2.5rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1260px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "14px",
              overflow: "hidden",
              border: "1px solid rgba(0, 240, 255, 0.35)",
              boxShadow: "0 0 20px rgba(0, 240, 255, 0.2)",
              flexShrink: 0,
            }}
          >
            <img
              src={myLogo}
              alt="CJA Logo"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div>
            <div
              className="font-display"
              style={{ fontSize: "1.1rem", fontWeight: 700, color: "#f8fafc" }}
            >
              {profile.name}
            </div>
            <div
              className="font-mono"
              style={{ fontSize: "0.74rem", color: "#64748b", marginTop: "0.2rem" }}
            >
              Software Engineering Intern @ Global Cooperation • SLIIT Y3S2
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem" }}>
          {navLinks.map((lnk) => (
            <a
              key={lnk.id}
              href={`#${lnk.id}`}
              style={{
                color: "#94a3b8",
                textDecoration: "none",
                fontSize: "0.86rem",
                fontWeight: 600,
              }}
            >
              {lnk.title}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            style={{ color: "#94a3b8", padding: "0.4rem" }}
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            style={{ color: "#00F0FF", padding: "0.4rem" }}
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            style={{ color: "#10B981", padding: "0.4rem" }}
          >
            <MailIcon size={18} />
          </a>
        </div>
      </div>

      <div
        className="font-mono"
        style={{
          maxWidth: "1260px",
          margin: "1.75rem auto 0",
          paddingTop: "1.25rem",
          borderTop: "1px solid rgba(148, 163, 184, 0.08)",
          fontSize: "0.72rem",
          color: "#64748b",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <span>© {new Date().getFullYear()} {profile.name} (CJA)</span>
        <span>Built with React, Three.js WebGL &amp; Framer Motion</span>
      </div>
    </footer>
  );
};

export default Footer;
