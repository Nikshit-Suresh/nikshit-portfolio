
import { motion } from "framer-motion";
import contact from "../data/contact";

function Contact() {
  return (
    <>
      <section id="contact" className="section contact-section">
        <h2>Let's Connect</h2>

        <p className="contact-description">
          {contact.description}
        </p>

        <div className="contact-availability">
          <span className="availability-dot"></span>
          {contact.availability}
        </div>

        <div className="contact-grid">
          {contact.links.map((link) => (
            <motion.a
              key={link.id}
              href={link.url}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="contact-link-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <h3>{link.name}</h3>

              <p>{link.description}</p>
            </motion.a>
          ))}
        </div>

        <p className="contact-location">
          {contact.location} • {contact.relocation}
        </p>
      </section>

      <footer className="portfolio-footer">
        <p>
          © {new Date().getFullYear()} Nikshit Suresh Nallapagari.
          All rights reserved.
        </p>

        <p>
          Built with React, Vite & Framer Motion.
        </p>
      </footer>
    </>
  );
}

export default Contact;