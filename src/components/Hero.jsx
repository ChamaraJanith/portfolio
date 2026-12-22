import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import HologramCanvas from "./canvas/Hologram";
import { profile, heroStats } from "../constants";
import myImg from "../images/mi.png";
import myLogo from "../images/my-logo.jpeg";
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  TerminalIcon,
} from "./Icons";

const AnimatedCounter = ({ target, decimals = 0, suffix = "" }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1500;
    let raf;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span>
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
};

const Hero = () => {
  const heroRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Bidirectional parallax as user scrolls down & back up to Hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -70]), {
    stiffness: 150,
    damping: 25,
  });
  const visualY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 55]), {
    stiffness: 150,
    damping: 25,
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.78, 1], [1, 0.55, 0.15]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  useEffect(() => {
    const current = profile.typingRoles[roleIndex];
    let timeout;

    if (!isDeleting && typedText.length < current.length) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, typedText.length + 1));
      }, 34);
    } else if (!isDeleting && typedText.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, typedText.length - 1));
      }, 18);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % profile.typingRoles.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      ref={heroRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "6.5rem",
        paddingBottom: "3.5rem",
        overflow: "hidden",
      }}
    >
      {/* Ambient Radial Hero Backlight */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          right: "8%",
          width: "520px",
          height: "520px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0, 240, 255, 0.14) 0%, rgba(59, 130, 246, 0.06) 45%, transparent 70%)",
          filter: "blur(30px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <motion.div
        className="section-container"
        style={{ width: "100%", paddingTop: "1rem", paddingBottom: "1rem", opacity: heroOpacity }}
      >
        <div className="hero-layout">
          {/* Left Column: Identity & Telemetry Readout */}
          <motion.div style={{ y: textY }}>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.65rem",
                padding: "0.45rem 0.95rem",
                borderRadius: "999px",
                background: "rgba(15, 23, 42, 0.72)",
                border: "1px solid rgba(0, 240, 255, 0.28)",
                backdropFilter: "blur(12px)",
                marginBottom: "1.5rem",
              }}
            >
              <span className="pulse-dot" />
              <span
                className="font-mono"
                style={{
                  fontSize: "0.75rem",
                  color: "#e2e8f0",
                  letterSpacing: "0.06em",
                }}
              >
                {profile.roleBadge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-display"
              style={{
                fontSize: "clamp(2.55rem, 6vw, 4.75rem)",
                fontWeight: 700,
                lineHeight: 1.03,
                letterSpacing: "-0.03em",
                marginBottom: "1.1rem",
              }}
            >
              <span style={{ color: "#ffffff", display: "block" }}>CHAMARA</span>
              <span className="text-gradient" style={{ display: "block" }}>
                ABEYRATHNA
              </span>
            </motion.h1>

            {/* Dynamic Terminal Typing Readout */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.65rem",
                padding: "0.75rem 1rem",
                borderRadius: "14px",
                background: "rgba(7, 13, 26, 0.78)",
                border: "1px solid rgba(148, 163, 184, 0.16)",
                marginBottom: "1.35rem",
                minHeight: "48px",
              }}
            >
              <span style={{ color: "#00F0FF", display: "flex", flexShrink: 0 }}>
                <TerminalIcon size={17} />
              </span>
              <p
                className="font-mono"
                style={{
                  fontSize: "clamp(0.76rem, 1.3vw, 0.92rem)",
                  color: "#00F0FF",
                  lineHeight: 1.4,
                }}
              >
                {typedText}
                <span
                  style={{
                    display: "inline-block",
                    width: "8px",
                    height: "1em",
                    background: "#00F0FF",
                    marginLeft: "4px",
                    verticalAlign: "middle",
                    opacity: 0.9,
                  }}
                />
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              style={{
                color: "#94a3b8",
                fontSize: "clamp(0.95rem, 1.5vw, 1.08rem)",
                lineHeight: 1.72,
                maxWidth: "610px",
                marginBottom: "1.85rem",
              }}
            >
              {profile.summary}
            </motion.p>

            {/* KPI Telemetry Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.36 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                gap: "0.85rem",
                marginBottom: "2rem",
              }}
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="obsidian-card"
                  style={{
                    padding: "0.9rem 1rem",
                    borderRadius: "16px",
                    borderColor: `${stat.color}28`,
                  }}
                >
                  <div
                    className="font-hud"
                    style={{
                      fontSize: "clamp(1.15rem, 2vw, 1.4rem)",
                      fontWeight: 700,
                      color: stat.color,
                    }}
                  >
                    <AnimatedCounter
                      target={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.68rem",
                      color: "#94a3b8",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginTop: "0.2rem",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTAs & Social Dock */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45 }}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.85rem",
              }}
            >
              <a href="#work" className="btn-cyber-primary">
                Inspect Flagships <ArrowRightIcon size={17} />
              </a>
              <a href="#contact" className="btn-cyber-ghost">
                Hire / Collaborate
              </a>
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginLeft: "0.25rem" }}>
                {[
                  { href: profile.github, icon: <GitHubIcon size={18} />, label: "GitHub" },
                  { href: profile.linkedin, icon: <LinkedInIcon size={18} />, label: "LinkedIn" },
                  { href: `mailto:${profile.email}`, icon: <MailIcon size={18} />, label: "Email" },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.label === "Email" ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={s.label}
                    whileHover={{ y: -3, scale: 1.07 }}
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#e2e8f0",
                      background: "rgba(15, 23, 42, 0.75)",
                      border: "1px solid rgba(148, 163, 184, 0.22)",
                      textDecoration: "none",
                    }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Cinematic Holographic HUD Portrait + 3D Reactor + Official CJA Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "440px",
              y: visualY,
              scale: visualScale,
            }}
          >
            {/* 3D WebGL Hologram Orbital Reactor Canvas */}
            <div
              style={{
                position: "absolute",
                inset: "-18%",
                zIndex: 1,
                opacity: 0.82,
                pointerEvents: "none",
              }}
            >
              <HologramCanvas />
            </div>

            {/* Biometric Portrait Frame */}
            <div
              style={{
                position: "relative",
                zIndex: 3,
                width: "min(330px, 78vw)",
                aspectRatio: "4 / 4.4",
                borderRadius: "28px",
                padding: "10px",
                background:
                  "linear-gradient(145deg, rgba(0, 240, 255, 0.45), rgba(59, 130, 246, 0.24), rgba(16, 185, 129, 0.45))",
                boxShadow:
                  "0 30px 70px -15px rgba(0, 0, 0, 0.85), 0 0 50px -10px rgba(0, 240, 255, 0.28)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  borderRadius: "20px",
                  overflow: "hidden",
                  background: "#060b16",
                }}
              >
                <img
                  src={myImg}
                  alt="Chamara Janith Abeyrathna"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    filter: "contrast(1.06) saturate(1.04)",
                  }}
                />

                {/* Cinematic Vignette + Scanline */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(4, 7, 15, 0.94) 0%, rgba(4, 7, 15, 0.12) 45%, transparent 100%)",
                    pointerEvents: "none",
                  }}
                />
                <div
                  className="scanline-sweep"
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    height: "24%",
                    background:
                      "linear-gradient(to bottom, transparent, rgba(0, 240, 255, 0.12), transparent)",
                    pointerEvents: "none",
                  }}
                />

                {/* Official CJA Crest Tag on Top-Right of Portrait */}
                <div
                  style={{
                    position: "absolute",
                    top: "0.75rem",
                    right: "0.75rem",
                    width: "46px",
                    height: "46px",
                    borderRadius: "14px",
                    padding: "1.5px",
                    background: "linear-gradient(135deg, #00F0FF, #3B82F6)",
                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.6)",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "12.5px",
                      overflow: "hidden",
                      background: "#0a1222",
                    }}
                  >
                    <img
                      src={myLogo}
                      alt="CJA Crest"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center 32%",
                        transform: "scale(1.55)",
                      }}
                    />
                  </div>
                </div>

                {/* Bottom HUD Telemetry Bar inside frame */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "0.85rem",
                    left: "0.85rem",
                    right: "0.85rem",
                    padding: "0.65rem 0.85rem",
                    borderRadius: "12px",
                    background: "rgba(4, 7, 15, 0.78)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(0, 240, 255, 0.25)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div
                      className="font-mono"
                      style={{ fontSize: "0.65rem", color: "#00F0FF", letterSpacing: "0.1em" }}
                    >
                      COLOMBO • SRI LANKA
                    </div>
                    <div className="font-mono" style={{ fontSize: "0.7rem", color: "#cbd5e1" }}>
                      {profile.coordinates}
                    </div>
                  </div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.65rem",
                      color: "#10B981",
                      padding: "0.2rem 0.55rem",
                      borderRadius: "999px",
                      background: "rgba(16, 185, 129, 0.14)",
                      border: "1px solid rgba(16, 185, 129, 0.35)",
                    }}
                  >
                    AVAILABLE
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Micro-Badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="obsidian-card font-mono"
              style={{
                position: "absolute",
                top: "10%",
                left: "2%",
                zIndex: 4,
                padding: "0.55rem 0.85rem",
                borderRadius: "12px",
                fontSize: "0.7rem",
                color: "#00F0FF",
                borderColor: "rgba(0, 240, 255, 0.35)",
              }}
            >
              K8S • RABBITMQ • GEMINI
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="obsidian-card font-mono"
              style={{
                position: "absolute",
                bottom: "12%",
                right: "0%",
                zIndex: 4,
                padding: "0.55rem 0.85rem",
                borderRadius: "12px",
                fontSize: "0.7rem",
                color: "#F59E0B",
                borderColor: "rgba(245, 158, 11, 0.35)",
              }}
            >
              ESP32 IOT • LEAFLET GIS
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Down Cue */}
      <a
        href="#about"
        aria-label="Scroll to Profile"
        style={{
          position: "absolute",
          bottom: "1.35rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: "26px",
            height: "44px",
            borderRadius: "999px",
            border: "1.5px solid rgba(148, 163, 184, 0.35)",
            display: "flex",
            justifyContent: "center",
            paddingTop: "7px",
          }}
        >
          <motion.div
            animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              background: "#00F0FF",
              boxShadow: "0 0 8px #00F0FF",
            }}
          />
        </div>
      </a>
    </section>
  );
};

export default Hero;
