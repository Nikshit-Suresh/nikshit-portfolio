import {motion} from "framer-motion";

function About(){
    return (
        <motion.section 
        id="about"
        className="section"
        initial={{opacity: 0, y:50}}
        whileInView={{ opacity:1,y:0}}
        transition={{duration:0.5}}
        viewport={{once:false,amount:0.5}}>
            <h2>About Me</h2>

            <div className="about-content">
                <p> 
                    I'm a Software Engineer with a strong foundation in backend 
                    development, application security and AI assisted software 
                    engineering.
                </p>

                <p>
                    During my time in Infosys, I developed and enhanced enterprise
                    banking applications for Citibank using Java, Spring Boot and 
                    Microservices. My work focused on building reliable backend 
                    services, optimizing database performance and resolving production issues 
                    and strengthening application security.
                </p>

                <p>
                    I earned my Master's in Computer Science from Syracuse university,
                    where I also conducted research on LLMs, exploring the correctness, reliability and 
                    security of AI generated code. I explore prompt engineering to improve 
                    code quality with the help of prompts.
                </p>

                <p>
                    Currently, I'm bringing together my industry experience and AI 
                    research by developing an AI-Powered Code Review Platform using 
                    Java 21, Spring Boot and the OpenAI API. I'm particularly 
                    interested in building secure, scalable backend systems and 
                    integrating artificial intelligence into modern software engineering workflow.
                </p>
            </div>
        </motion.section>
    );
}

export default About;