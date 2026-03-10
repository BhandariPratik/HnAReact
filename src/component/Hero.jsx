import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="hero">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Designing Future Architecture</h1>
        <p>Creative architecture studio delivering iconic spaces</p>

        <button className="hero-btn">
          View Projects
        </button>
      </motion.div>

    </section>
  );
};

export default Hero;