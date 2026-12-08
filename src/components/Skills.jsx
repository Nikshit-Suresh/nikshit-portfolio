import {motion} from "framer-motion";
import skills from "../data/skills";

function Skills(){
    return (
        <section id="skills" className="section">
            <h2>Technical Skills</h2>
            <p className="skills-description">
                Technologies, frameworks and tools I use 
                to build scalable, secure and intelligent 
                software solutions.
            </p>

            <div className="technical-skills-grid">
                {skills.map((skill, index) => (
                    <motion.article
                        key={skill.id}
                        className="technical-skill-card"
                        initial={{opacity:0, y:30}}
                        whileInView={{opacity:1, y:0}}
                        transition={{
                            duration: 0.4,
                            delay: index*0.05
                        }}
                        viewport={{once:true}}
                        whileHover={{y:-5}}>
                            <h3>{skill.category}</h3>
                            <div className="skill-tags">
                                {skill.technologies.map((technology)=>(
                                    <span key={technology}>
                                        {technology}
                                    </span>
                                ))}
                            </div>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}

export default Skills;