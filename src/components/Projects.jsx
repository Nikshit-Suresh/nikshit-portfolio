
import { motion } from "framer-motion";
import projects from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Featured Projects</h2>

      <p className="projects-description">
        A collection of projects demonstrating my
        experience in backend engineering, artificial
        intelligence, machine learning, and software
        development.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <motion.article
            key={project.id}
            className={`project-card ${
              project.featured ? "featured-project" : ""
            }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            <div className="project-header">
              <span className="project-category">
                {project.category}
              </span>

              <span className="project-status">
                {project.status}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <h4>Key Features</h4>

            <ul className="project-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span
                  className="technology-tag"
                  key={technology}
                >
                  {technology}
                </span>
              ))}
            </div>

            {(project.github || project.demo) && (
              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Source Code
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;