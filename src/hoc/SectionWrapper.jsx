import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { staggerContainer } from "../utils/motion";

const SectionWrapper = (Component, idName) =>
  function HOC() {
    const sectionRef = useRef(null);

    // Continuous bidirectional scroll-linked depth reveal (works scrolling down & up)
    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ["start end", "end start"],
    });

    const rawY = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [36, 0, 0, -28]);
    const rawOpacity = useTransform(scrollYProgress, [0, 0.12, 0.9, 1], [0.25, 1, 1, 0.35]);
    const y = useSpring(rawY, { stiffness: 140, damping: 24, mass: 0.4 });
    const opacity = useSpring(rawOpacity, { stiffness: 160, damping: 26 });

    return (
      <motion.section
        ref={sectionRef}
        variants={staggerContainer(0.07, 0.03)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.08 }}
        className="section-container"
        style={{ perspective: "1200px" }}
      >
        <span className="hash-span" id={idName}>
          &nbsp;
        </span>
        <motion.div style={{ y, opacity }}>
          <Component />
        </motion.div>
      </motion.section>
    );
  };

export default SectionWrapper;
