import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Modern Villa",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  },
  {
    title: "Corporate Office",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
  },
  {
    title: "Luxury Apartment",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
  }
];

const Projects = () => {
  return (
    <section className="projects">

      <h2>Featured Projects</h2>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            className="project-card"
            whileHover={{ scale: 1.05 }}
          >
            <img src={project.image} alt="" />

            <div className="project-overlay">
              <h3>{project.title}</h3>
            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
};

export default Projects;