import {motion} from "framer-motion";
import education  from "../data/education";

function Education(){
    return (
        <section id="education" className="section">
            <h2>Education</h2>

            <div className="education-timeline">
                {education.map((item)=>(
                    <motion.article key={item.id}
                    className="education-card"
                    initial={{opacity: 0, y:30}}
                    whileInView={{opacity:1, y:0}}
                    transition={{duration:0.5}}
                    viewport={{once:true}}
                    whileHover={{y:-5}}
                    >
                        <span className="education-duration">
                            {item.duration}
                        </span>
                        <h3>{item.degree}</h3>
                        <h4>{item.university}</h4>
                        <p className="education-location">
                            {item.location}
                        </p>

                        <div className="education-gpa">
                            <span>GPA:</span>
                            <strong>{item.gpa}</strong>
                        </div>

                        {item.coursework.length>0 && (
                            <div className="education-coursework">
                                <h4>Relevant Coursework</h4>

                                <div className="education-technologies">
                                    {item.coursework.map((course)=>(
                                        <span className="technology-tag"
                                        key={course}>
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.article>
                ))}
            </div>
        </section>
    );
}

export default Education;