import { useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import PortfolioArt from "./components/PortfolioArt.jsx";
import profilePhoto from "../profile.gif";
import {
  certifications,
  education,
  experience,
  impact,
  profile,
  projects,
  skillGroups,
} from "./data/portfolio.js";

const filters = ["All work", "Generative AI", "Machine learning", "Analytics"];

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, accent, description, reducedMotion }) {
  return (
    <motion.div
      className="section-heading"
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <p className="eyebrow"><span className="eyebrow-mark" />{eyebrow}</p>
        <h2>{title}<br /><em>{accent}</em></h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </motion.div>
  );
}

function ProjectCard({ project, index, reducedMotion }) {
  return (
    <motion.article
      className={`project-card${project.featured ? " project-featured" : ""}`}
      variants={reveal}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      layout
    >
      <div className="project-visual">
        <img
          className="project-photo"
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="project-scrim" aria-hidden="true" />
        <div className="project-art-frame" aria-hidden="true">
          <PortfolioArt scene={project.art} className="project-art" />
        </div>
        <span className="project-index">0{index + 1}</span>
        <span className="project-type">{project.category}</span>
      </div>
      <div className="project-body">
        <div className="project-heading-row">
          <div>
            <p className="project-kicker">{project.category}</p>
            <h3>{project.title}</h3>
          </div>
          <span className="project-arrow" aria-hidden="true"><ArrowIcon diagonal /></span>
        </div>
        <p className="project-summary">{project.summary}</p>
        {project.featured && <p className="project-details">{project.details}</p>}
        <div className="project-bottom">
          <div className="tag-list">
            {project.stack.map((item) => <span className="tech-tag" key={item}>{item}</span>)}
          </div>
          <div className="project-links">
            {project.links.map((link) => (
              <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                {link.label}<ArrowIcon diagonal />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState("All work");
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const springProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const visibleProjects = activeFilter === "All work"
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="portfolio-shell">
      <motion.div
        className="scroll-progress"
        style={{ scaleX: reducedMotion ? scrollYProgress : springProgress }}
        aria-hidden="true"
      />
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Meesam Raza home">
          <span className="brand-mark">MR<span>.</span></span>
          <span className="brand-name">MEESAM RAZA</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#toolkit" onClick={closeMenu}>Toolkit</a>
          <a className="nav-social" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
          <a className="nav-social" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowIcon diagonal /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.div
                className="availability"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="availability-dot" />{profile.availability}
              </motion.div>
              <motion.p
                className="hero-label"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                DATA SCIENCE <span>×</span> GENERATIVE AI
              </motion.p>
              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                Turning data<br />into <em>direction.</em>
              </motion.h1>
              <motion.p
                className="hero-intro"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.36 }}
              >
                I&apos;m <strong>{profile.name}</strong> — a {profile.headline} building practical
                machine-learning systems and thoughtful AI products.
              </motion.p>
              <motion.div
                className="hero-actions"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.46 }}
              >
                <a className="button-primary" href="#work">Explore my work <ArrowIcon /></a>
                <a className="button-quiet" href={profile.resume} download>Download résumé <ArrowIcon diagonal /></a>
              </motion.div>
              <div className="hero-meta">
                <span><span className="meta-pin">⌖</span>{profile.location}</span>
                <span className="meta-divider" />
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
              </div>
            </div>
            <motion.div
              className="hero-visual"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, rotate: 1.5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="visual-topline"><span>MEESAM RAZA</span><span>DATA / AI</span></div>
              <div className="portrait-stage">
                <div className="portrait-frame">
                  <img
                    className="profile-photo"
                    src={profilePhoto}
                    alt="Meesam Raza, data scientist and generative AI developer"
                  />
                </div>
                <span className="portrait-label portrait-label-top">Khairpur, Pakistan</span>
                <span className="portrait-label portrait-label-bottom">Model · Build · Deploy</span>
              </div>
              <div className="orbit-tag orbit-tag-top"><span className="orbit-spark">✳</span> ML systems</div>
              <div className="orbit-tag orbit-tag-side">GenAI <span>↗</span></div>
              <div className="visual-caption">
                <span>Research</span><i /><span>Build</span><i /><span>Ship</span>
              </div>
            </motion.div>
          </div>
          <div className="scroll-cue"><span />SCROLL TO EXPLORE</div>
        </section>

        <section className="impact-section" aria-label="Selected impact">
          <div className="impact-intro"><span className="eyebrow">Impact, in practice</span><span>01 / 04</span></div>
          <div className="impact-grid">
            {impact.map((item, index) => (
              <motion.div
                className="impact-item"
                key={item.value}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <SectionHeading
            eyebrow="Selected work"
            title="Ideas, data,"
            accent="in the real world."
            description="A selection of machine-learning, GenAI and analytics projects — from the first clean dataset to the final deployed app."
            reducedMotion={reducedMotion}
          />
          <div className="work-toolbar">
            <div className="filter-list" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  type="button"
                  className={activeFilter === filter ? "filter-chip active" : "filter-chip"}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                </button>
              ))}
            </div>
            <span className="work-count">{String(visibleProjects.length).padStart(2, "0")} PROJECTS</span>
          </div>
          <motion.div className="project-grid" layout>
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} reducedMotion={reducedMotion} />
            ))}
          </motion.div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <SectionHeading
            eyebrow="Experience"
            title="Built through"
            accent="curiosity & practice."
            description="Remote internships and virtual programs where I turned concepts into tested, evaluated work."
            reducedMotion={reducedMotion}
          />
          <div className="experience-layout">
            <div className="timeline">
              {experience.map((item, index) => (
                <motion.article
                  className="timeline-item"
                  key={item.role}
                  initial={reducedMotion ? false : { opacity: 0, x: -18 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <span className="timeline-node" />
                  <div className="timeline-heading">
                    <div><h3>{item.role}</h3><p>{item.organization}</p></div>
                    <span>{item.period}</span>
                  </div>
                  <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </motion.article>
              ))}
            </div>
            <aside className="education-card">
              <span className="card-overline">Education</span>
              <span className="education-icon" aria-hidden="true">∑</span>
              <p className="education-degree">{education.degree}</p>
              <p className="education-school">{education.school}</p>
              <div className="education-foot"><span>{education.location}</span><span>{education.expected}</span></div>
            </aside>
          </div>
        </section>

        <section className="toolkit-section section-pad" id="toolkit">
          <SectionHeading
            eyebrow="My toolkit"
            title="The right tool"
            accent="for the right problem."
            description="A practical stack spanning data preparation, model development, language-model applications and deployment."
            reducedMotion={reducedMotion}
          />
          <div className="toolkit-grid">
            {skillGroups.map((group, index) => (
              <motion.article
                className="skill-group"
                key={group.name}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: index * 0.08 }}
              >
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.name}</h3>
                <div className="skill-tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="credentials-section section-pad">
          <motion.div
            className="credentials-heading"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <p className="eyebrow"><span className="eyebrow-mark" />Continued learning</p>
              <h2>Grounded in<br /><em>the fundamentals.</em></h2>
            </div>
            <p>Certifications and focused study keep the work current, practical and well evaluated.</p>
          </motion.div>
          <div className="credential-list">
            {certifications.map((certificate, index) => (
              <motion.div
                className="credential-row"
                key={certificate.name}
                initial={reducedMotion ? false : { opacity: 0, x: -14 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.65 }}
                transition={{ duration: 0.42, delay: (index % 4) * 0.06 }}
              >
                <span className="credential-index">0{index + 1}</span>
                <div><strong>{certificate.name}</strong><span>{certificate.issuer}</span></div>
                <span className="credential-date">{certificate.date || "Certified"}</span>
                {certificate.href ? (
                  <a href={certificate.href} target="_blank" rel="noreferrer" aria-label={`Verify ${certificate.name}`}>
                    <ArrowIcon diagonal />
                  </a>
                ) : <span className="credential-static" aria-hidden="true">↗</span>}
              </motion.div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-orb" aria-hidden="true"><PortfolioArt scene="workflow" className="contact-art" /></div>
          <motion.div
            className="contact-content"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow"><span className="eyebrow-mark" />Open to what&apos;s next</p>
            <h2>Have a good<br /><em>problem to solve?</em></h2>
            <p className="contact-copy">
              I&apos;m open to AI and machine-learning opportunities, collaborations and thoughtful conversations about data.
            </p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}<ArrowIcon diagonal />
            </a>
            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
              <a href={profile.resume} download>Download résumé <ArrowIcon diagonal /></a>
            </div>
          </motion.div>
          <span className="contact-coordinate">KHAIRPUR · SINDH · PK</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">MR<span>.</span></span>
          <span className="brand-name">MEESAM RAZA</span>
        </a>
        <p>Curiosity, craft, and a little bit of code.</p>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
