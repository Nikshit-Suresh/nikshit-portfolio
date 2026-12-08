import {motion} from "framer-motion";
import experience from "../data/experience";

function Experience(){
    return (
        <motion.section
           id="experience"
            className="section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.1 }}
        >
      <h2>Professional Experience</h2>

      <div className="experience-timeline">
        {experience.map((item) => (
          <motion.article
            key={item.id}
            className="experience-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="experience-header">
              <span className="experience-type">
                {item.type}
              </span>

              <h3>{item.role}</h3>

              <h4>{item.company}</h4>

              <p className="experience-duration">
                {item.duration} | {item.location}
              </p>

              {item.client && (
                <p className="experience-client">
                  Client: {item.client}
                </p>
              )}
            </div>

            <p className="experience-description">
              {item.description}
            </p>

            {item.metrics.length > 0 && (
              <div className="experience-metrics">
                {item.metrics.map((metric) => (
                  <div
                    className="metric-card"
                    key={metric.label}
                  >
                    <h3>{metric.value}</h3>
                    <p>{metric.label}</p>
                  </div>
                ))}
              </div>
            )}

            <h4>Key Contributions</h4>

            <ul className="experience-achievements">
              {item.achievements.map((achievement) => (
                <li key={achievement}>
                  {achievement}
                </li>
              ))}
            </ul>

            <div className="experience-technologies">
              {item.technologies.map((technology) => (
                <span
                  className="technology-tag"
                  key={technology}
                >
                  {technology}
                </span>
              ))}
            </div>
          </motion.article>
        ))
        }
      </div> 
      </motion.section>
    );
}

export default Experience;