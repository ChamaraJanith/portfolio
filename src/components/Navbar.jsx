import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { navLinks, profile } from "../constants";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import myLogo from "../images/my-logo.jpeg";

const Navbar = () => {
  const [active, setActive] = useState("about");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const sections = navLinks
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);
      const scrollPos = window.scrollY + 190;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActive(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        padding: scrolled ? "0.65rem clamp(1rem, 4vw, 2.25rem)" : "1rem clamp(1rem, 4vw, 2.25rem)",
        transition: "padding 0.3s ease",
      }}
    >
      {/* Top Scroll Telemetry Beam */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "2.5px",
          background: "linear-gradient(90deg, #00F0FF, #3B82F6, #10B981)",
          transformOrigin: "0%",
          scaleX,
          zIndex: 70,
          boxShadow: "0 0 14px rgba(0, 240, 255, 0.75)",
        }}
      />

      <nav
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          padding: "0.55rem 1.05rem",
          borderRadius: "999px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(7, 11, 24, 0.85)" : "rgba(7, 11, 24, 0.48)",
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          border: "1px solid rgba(148, 163, 184, 0.16)",
          boxShadow: scrolled
            ? "0 18px 42px -15px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
            : "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          transition: "all 0.3s ease",
        }}
      >
        {/* Official CJA Brand Logo Emblem */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            textDecoration: "none",
            color: "#ffffff",
          }}
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: 3 }}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              padding: "1.5px",
              background: "linear-gradient(135deg, #00F0FF 0%, #3B82F6 100%)",
              boxShadow: "0 0 22px rgba(0, 240, 255, 0.32)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "10.5px",
                overflow: "hidden",
                background: "#0a1222",
              }}
            >
              <img
                src={myLogo}
                alt="CJA Logo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 32%",
                  transform: "scale(1.55)",
                }}
              />
            </div>
          </motion.div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
            <span className="font-display" style={{ fontWeight: 700, fontSize: "0.94rem" }}>
              Chamara Abeyrathna
            </span>
            <span
              className="font-mono"
              style={{ fontSize: "0.64rem", color: "#00F0FF", letterSpacing: "0.08em" }}
            >
              SOFTWARE ENGINEER
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul
          className="nav-desktop-list"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
            listStyle: "none",
          }}
        >
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id} style={{ position: "relative" }}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setActive(link.id)}
                  style={{
                    position: "relative",
                    zIndex: 2,
                    display: "inline-block",
                    padding: "0.45rem 0.95rem",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    color: isActive ? "#ffffff" : "#94a3b8",
                    transition: "color 0.2s ease",
                  }}
                >
                  {link.title}
                </a>
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "999px",
                      background: "rgba(0, 240, 255, 0.12)",
                      border: "1px solid rgba(0, 240, 255, 0.28)",
                      zIndex: 1,
                    }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Quick Socials & Mobile Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="nav-social-icon"
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#cbd5e1",
              background: "rgba(148, 163, 184, 0.08)",
              border: "1px solid rgba(148, 163, 184, 0.16)",
              textDecoration: "none",
            }}
          >
            <GitHubIcon size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="nav-social-icon"
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#00F0FF",
              background: "rgba(0, 240, 255, 0.08)",
              border: "1px solid rgba(0, 240, 255, 0.22)",
              textDecoration: "none",
            }}
          >
            <LinkedInIcon size={16} />
          </a>

          <button
            type="button"
            className="nav-mobile-btn"
            aria-label="Toggle Menu"
            onClick={() => setToggle((prev) => !prev)}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "rgba(148, 163, 184, 0.1)",
              border: "1px solid rgba(148, 163, 184, 0.2)",
              color: "#fff",
              display: "none",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                width: "16px",
                height: "1.5px",
                background: "#fff",
                transform: toggle ? "rotate(45deg) translateY(4px)" : "none",
                transition: "transform 0.2s",
              }}
            />
            <span
              style={{
                width: "16px",
                height: "1.5px",
                background: "#fff",
                opacity: toggle ? 0 : 1,
                transition: "opacity 0.2s",
              }}
            />
            <span
              style={{
                width: "16px",
                height: "1.5px",
                background: "#fff",
                transform: toggle ? "rotate(-45deg) translateY(-4px)" : "none",
                transition: "transform 0.2s",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {toggle && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            className="obsidian-card"
            style={{
              maxWidth: "320px",
              margin: "0.75rem 0 0 auto",
              padding: "1.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => {
                  setActive(link.id);
                  setToggle(false);
                }}
                style={{
                  padding: "0.65rem 0.9rem",
                  borderRadius: "12px",
                  textDecoration: "none",
                  color: active === link.id ? "#00F0FF" : "#e2e8f0",
                  background:
                    active === link.id ? "rgba(0, 240, 255, 0.08)" : "transparent",
                  fontWeight: 600,
                }}
              >
                {link.title}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 820px) {
          .nav-desktop-list { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
