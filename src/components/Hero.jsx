import profilePhoto from "../assets/profile-new.jpg";
import {motion} from "framer-motion";

function Hero(){
    return(
        <section className="hero">
            <motion.div className="hero-text"
            initial={{opacity: 0, y:50}}
            animate={{opacity:1, y: 0}}
            transition = {{duration:1}}
            >
                <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Software Engineer | Backend & AI-Driven Development
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Hi, I'm Nikshit Suresh Nallapagari
        </motion.h1>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          Building scalable, secure, and intelligent software solutions.
        </motion.h3>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Software Engineer with 2+ years of industry experience in Java,
          Spring Boot, Microservices, and REST API development, complemented
          by a Master's in Computer Science from Syracuse University.
          Experienced in building enterprise banking applications, optimizing
          backend performance, strengthening application security, and
          exploring AI-powered software engineering solutions.
        </motion.p>

        <p className="location">
          Mumbai, India • Open to Relocation
        </p>

        <div className="buttons">
          <a
            href="/resume/NIKSHIT SURESH NALLAPAGARI.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            Resume
          </a>

          <a
            href="https://www.linkedin.com/in/nikshit-suresh-nallapagari-b661b5181"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Nikshit-Suresh"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="#contact" className="secondary">
            Contact Me
          </a>
        </div>
      </motion.div>

      <div className="hero-photo">
        <motion.img
          src={profilePhoto}
          alt="Nikshit"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.5,
          }}
        />
      </div>    
      </section>
    );
}

export default Hero;