import React from "react";
import { motion } from "framer-motion";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import SpotlightCard from "./SpotlightCard";
import myLogo from "../images/my-logo.jpeg";
import { LayersIcon, GlobeIcon, CpuIcon, ShieldCheckIcon, ArrowRightIcon } from "./Icons";

const serviceIcons = [
  <LayersIcon size={24} key="layers" />,
  <GlobeIcon size={24} key="globe" />,
  <CpuIcon size={24} key="cpu" />,
  <ShieldCheckIcon size={24} key="shield" />,
];

const clientPromises = [
  {
    title: "Production-First Engineering",
    detail: "Containerized microservices, clean REST/Socket APIs, and graceful fallback design.",
    accent: "#00F0FF",
  },
  {
    title: "Verified Quality & Testing",
    detail: "593/593 automated Jest/Supertest checks and Artillery load verification.",
    accent: "#10B981",
  },
  {
    title: "Full Product Ownership",
    detail: "From Figma & 3D WebGL UI to Kubernetes deployment and ESP32 IoT hardware.",
    accent: "#3B82F6",
  },
];

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <span className="section-kicker">Who I Am &amp; Client Value</span>
        <h2 className="section-title">
          Engineering <span className="text-gradient">High-End Digital Products</span>
        </h2>
      </motion.div>

      {/* Brand Identity & Client Executive Summary Banner */}
      <motion.div
        variants={fadeIn("up", "tween", 0.08, 0.65)}
        style={{ marginTop: "1.75rem" }}
      >
        <SpotlightCard
          accent="#00F0FF"
          style={{ padding: "clamp(1.35rem, 3vw, 2rem)" }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "1.75rem",
            }}
          >
            {/* Official CJA Full Brand Card */}
            <div
              style={{
                width: "130px",
                height: "130px",
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(0, 240, 255, 0.35)",
                boxShadow: "0 16px 36px -12px rgba(0, 240, 255, 0.3)",
                flexShrink: 0,
              }}
            >
              <img
                src={myLogo}
                alt="Chamara Janith Abeyrathna - Software Engineer Brand Mark"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div style={{ flex: "1 1 320px" }}>
              <p
                style={{
                  color: "#cbd5e1",
                  fontSize: "clamp(0.96rem, 1.35vw, 1.06rem)",
                  lineHeight: 1.75,
                  marginBottom: "1.15rem",
                }}
              >
                I&apos;m <strong style={{ color: "#ffffff" }}>Chamara Janith Abeyrathna</strong> —
                a Year 3 Software Engineering undergraduate at{" "}
                <strong style={{ color: "#00F0FF" }}>SLIIT (GPA 3.44)</strong> and{" "}
                <strong style={{ color: "#10B981" }}>
                  Software Engineering Intern at Global Cooperation (Pvt) Ltd
                </strong>
                . For clients and engineering teams, I turn complex ideas into dependable,
                scalable software — from cloud-native microservices and AI-powered web apps to
                real-time GIS platforms and custom ESP32 IoT systems.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "0.85rem",
                  marginBottom: "1.25rem",
                }}
              >
                {clientPromises.map((item) => (
                  <div
                    key={item.title}
                    style={{
                      padding: "0.75rem 0.9rem",
                      borderRadius: "12px",
                      background: "rgba(4, 7, 15, 0.65)",
                      border: `1px solid ${item.accent}28`,
                    }}
                  >
                    <div
                      className="font-display"
                      style={{
                        fontSize: "0.86rem",
                        fontWeight: 700,
                        color: item.accent,
                        marginBottom: "0.2rem",
                      }}
                    >
                      {item.title}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "#94a3b8", lineHeight: 1.5 }}>
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="btn-cyber-ghost"
                style={{ padding: "0.6rem 1.25rem", fontSize: "0.85rem" }}
              >
                Discuss Your Product <ArrowRightIcon size={15} />
              </a>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 4 Core Capability Pillars */}
      <div
        style={{
          marginTop: "2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            variants={fadeIn("up", "tween", 0.08 * index, 0.6)}
          >
            <SpotlightCard
              accent={service.accent}
              style={{ padding: "1.65rem", height: "100%" }}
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
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: service.accent,
                    background: `${service.accent}16`,
                    border: `1px solid ${service.accent}40`,
                    boxShadow: `0 0 24px -8px ${service.accent}`,
                  }}
                >
                  {serviceIcons[index]}
                </div>
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.68rem",
                    color: "#64748b",
                    letterSpacing: "0.14em",
                  }}
                >
                  {service.code}
                </span>
              </div>

              <h3
                className="font-display"
                style={{
                  fontSize: "1.18rem",
                  fontWeight: 700,
                  color: "#f8fafc",
                  marginBottom: "0.35rem",
                }}
              >
                {service.title}
              </h3>

              <div
                className="font-mono"
                style={{
                  fontSize: "0.75rem",
                  color: service.accent,
                  marginBottom: "0.75rem",
                }}
              >
                {service.subtitle}
              </div>

              <p style={{ fontSize: "0.88rem", color: "#94a3b8", lineHeight: 1.65 }}>
                {service.description}
              </p>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
