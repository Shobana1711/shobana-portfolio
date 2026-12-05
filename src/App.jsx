import React, { useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Mail,
  Linkedin,
  Github,
  Code2,
  GraduationCap,
  ExternalLink,
  Download,
  ChevronDown,
  ChevronUp,
  Star,
  FolderGit2,
  Sparkles,
} from "lucide-react";
import { frontendProjects, backendProjects } from "./projects";

const EMAIL = "shobanabusiness2023@gmail.com"; // Confirm this is your complete and correct email before publishing.
const LINKEDIN =
  "https://www.linkedin.com/in/shobana-sundaramoorthy-1a401b211/";
const GITHUB = "https://github.com/Shobana1711";

const skills = [
  [
    "01",
    "Frontend",
    [
      "React.js",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "Tailwind CSS",
      "Material UI",
    ],
  ],
  [
    "02",
    "State & UI",
    ["Redux", "Context API", "React Router", "Reusable Components"],
  ],
  [
    "03",
    "Backend",
    ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose", "JWT"],
  ],
  [
    "04",
    "Tools & Platforms",
    ["Git", "GitHub", "Postman", "VS Code", "Netlify", "Render"],
  ],
];
const experience = [
  {
    role: "Frontend Developer / Executive – D2C",
    company: "Star Health & Allied Insurance Company Ltd.",
    date: "Sep 2023 – Present",
    points: [
      "Develop and optimize responsive web applications using React.js, JavaScript, HTML, CSS and Material UI.",
      "Collaborate with UX/UI teams to deliver accessible, consistent and user-friendly interfaces.",
      "Integrate REST APIs and render dynamic data for customer-facing workflows.",
      "Improve application performance, maintainability and usability through reusable components and code optimization.",
    ],
  },
  {
    role: "Website Designer / Freelance Developer",
    company: "Freelance",
    date: "Jan 2023 – Jul 2023",
    points: [
      "Developed the complete WooCommerce website for Towelsworld.in, focusing on responsive design and shopping experience.",
      "Customized WordPress and Elementor layouts, styling and website sections.",
      "Worked on mini projects and chatbot/API integration practice.",
    ],
  },
  {
    role: "Intern – Web Development",
    company: "DKL Technologies Pvt. Ltd.",
    date: "Aug 2022 – Dec 2022",
    points: [
      "Practiced developing and maintaining frontend pages using HTML, CSS and JavaScript.",
      "Contributed to website updates and responsive layout improvements.",
    ],
  },
  {
    role: "Database Executive",
    company: "Foxconn",
    date: "Nov 2021 – Jul 2022",
    points: [
      "Supported data management activities and maintained accurate operational records.",
    ],
  },
  {
    role: "Manager",
    company: "Jeyam Cyber Space",
    date: "Jun 2019 – Oct 2021",
    points: [
      "Managed day-to-day operations and assisted customers with online applications and digital services.",
    ],
  },
];
const testimonials = [
  {
    role: "Freelance Project Client",
    quote:
      "Shobana understood the project requirements clearly and delivered the work in the expected style. She was responsive to feedback, paid attention to the details and made sure the requested changes were completed properly. I appreciated her commitment and the overall quality of the work.",
  },
  {
    role: "Freelance Project Client",
    quote:
      "It was a good experience working with Shobana. She understood what I needed, worked through the requirements carefully and delivered the project as expected. Her approach was professional, and she made the effort to ensure the final result worked correctly.",
  },
];
const tech = [
  "React",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "HTML5",
  "CSS3",
  "Git",
  "GitHub",
  "REST APIs",
];
const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
function CountUp({ to, suffix = "" }) {
  const ref = useRef(null),
    visible = useInView(ref, { once: true }),
    [n, setN] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const duration = 1300,
      step = to / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(to, start + step);
      setN(Math.floor(start));
      if (start >= to) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [visible, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}
function Heading({ tag, title, desc }) {
  return (
    <div className="section-head">
      <span className="eyebrow">{tag}</span>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}
function ProjectCard({ p, i }) {
  return (
    <motion.article
      className="project-card"
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay: (i % 3) * 0.07 }}
      whileHover={{ y: -7 }}
    >
      <div className="project-card-top">
        <span className="project-icon">
          <Code2 size={20} />
        </span>
        <a
          href={p.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${p.name}`}
        >
          <ExternalLink size={18} />
        </a>
      </div>
      <span className="project-type">{p.type}</span>
      <h3>{p.name}</h3>
      <p>{p.desc}</p>
      <div className="tags">
        {p.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <a className="project-link" href={p.url} target="_blank" rel="noreferrer">
        View live project <ArrowUpRight size={16} />
      </a>
    </motion.article>
  );
}
function ProjectGrid({ items }) {
  return (
    <div className="project-grid">
      {items.map((p, i) => (
        <ProjectCard p={p} i={i} key={p.name} />
      ))}
    </div>
  );
}
function FeaturedProjects({ items }) {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? items : items.slice(0, 6);

  return (
    <>
      <ProjectGrid items={visibleProjects} />

      {items.length > 6 && (
        <button
          type="button"
          className="view-all-btn"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less ↑" : "View All Projects ↓"}
        </button>
      )}
    </>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false),
    [tab, setTab] = useState("Frontend"),
    [educationOpen, setEducationOpen] = useState(false);
  const nav = [
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Education",
    "Testimonials",
    "Contact",
  ];
  return (
    <div className="app">
      <header className="nav">
        <a className="logo" href="#home">
          <span>S</span> shobana<span className="mint">Sundaramoorthy</span>
        </a>
        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav className={menu ? "nav-links open" : "nav-links"}>
          {nav.map((n) => (
            <a
              key={n}
              href={"#" + n.toLowerCase()}
              onClick={() => setMenu(false)}
            >
              {n}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenu(false)}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>
      <main>
        <section className="hero wrap" id="home">
          <div className="hero-text">
            <div className="availability">
              <i /> AVAILABLE FOR OPPORTUNITIES
            </div>
            <p className="eyebrow">HELLO, I'M SHOBANA SUNDARAMOORTHY</p>
            <h1>
              I build <em>digital</em>
              <br />
              experiences for
              <br />
              the modern web<span className="mint">.</span>
            </h1>
            <p className="hero-desc">
              Frontend Developer specializing in React.js, JavaScript and
              responsive user interfaces, with MERN Full Stack Development
              training and a passion for building useful digital products.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="btn outline" href={`mailto:${EMAIL}`}>
                Get in touch <Mail size={17} />
              </a>
            </div>
            <div className="socials">
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="orbit o1" />
            <div className="orbit o2" />
            <motion.div
              className="code-window"
              initial={{ opacity: 0, scale: 0.88, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ duration: 0.9 }}
            >
              <div className="window-bar">
                <i />
                <i />
                <i />
                <span>shobana.dev</span>
              </div>
              <div className="code-body">
                <p>
                  <b>const</b> developer = {"{"}
                </p>
                <p className="indent">
                  name: <strong>'Shobana'</strong>,
                </p>
                <p className="indent">
                  role: <strong>'Frontend Developer'</strong>,
                </p>
                <p className="indent">
                  stack: [<strong>'React'</strong>, <strong>'Node.js'</strong>],
                </p>
                <p className="indent">
                  focus: <strong>'Great UX'</strong>
                </p>
                <p>{"}"}</p>
                <p>
                  <b>export default</b> developer;
                </p>
              </div>
            </motion.div>
            <motion.div
              className="float-pill react-pill"
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ⚛ React.js
            </motion.div>
            <motion.div
              className="float-pill node-pill"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.4, repeat: Infinity }}
            >
              ◈ Node.js
            </motion.div>
            <motion.div
              className="float-pill ux-pill"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            >
              ✳ UI / UX
            </motion.div>
            <div className="visual-note">
              <Sparkles size={17} />{" "}
              <span>
                Ideas into
                <br />
                <b>experiences.</b>
              </span>
            </div>
          </div>
          <a className="scroll" href="#about">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
        </section>
        <div className="tech-strip">
          <div className="tech-track">
            {[...tech, ...tech].map((t, i) => (
              <span className="tech-item" key={i}>
                <i>
                  {t === "React"
                    ? "⚛"
                    : t === "JavaScript"
                      ? "JS"
                      : t === "TypeScript"
                        ? "TS"
                        : t === "MongoDB"
                          ? "◉"
                          : t === "Node.js"
                            ? "⬡"
                            : "✦"}
                </i>
                {t}
              </span>
            ))}
          </div>
        </div>
        <section className="wrap section" id="about">
          <Reveal>
            <Heading
              tag="01 / ABOUT ME"
              title={
                <>
                  A developer with a<br />
                  <em>curious mindset.</em>
                </>
              }
              desc="I enjoy turning ideas into clean, accessible and useful web experiences."
            />
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <p className="about-lead">
                Good interfaces do more than look beautiful. They make things
                feel simple.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="body-copy">
                <p>
                  I'm a developer based in Tamil Nadu, India, with professional
                  experience across web development, digital operations and
                  customer-facing technology. My primary focus is frontend
                  development with React.js, JavaScript and responsive UI.
                </p>
                <p>
                  I have also completed the{" "}
                  <b>MERN Full Stack Development course at GUVI</b>,
                  strengthening my knowledge of Node.js, Express.js, MongoDB and
                  full-stack application development.
                </p>
                <p>
                  I value continuous learning, clear communication and building
                  products that solve real problems.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="stats">
            <div>
              <b>
                <CountUp to={6} suffix="+" />
              </b>
              <small>Years overall experience</small>
            </div>
            <div>
              <b>React</b>
              <small>Frontend specialization</small>
            </div>
            <div>
              <b>MERN</b>
              <small>Full-stack training</small>
            </div>
            <div>
              <b>
                <CountUp to={16} suffix="+" />
              </b>
              <small>Live project & API links</small>
            </div>
          </div>
        </section>
        <section className="section alt">
          <div className="wrap" id="skills">
            <Reveal>
              <Heading
                tag="02 / MY TOOLKIT"
                title={
                  <>
                    Technologies I work <em>with.</em>
                  </>
                }
                desc="A practical toolkit across frontend development, backend fundamentals and delivery."
              />
            </Reveal>
            <div className="skill-grid">
              {skills.map(([num, title, items], i) => (
                <motion.div
                  className="skill-card"
                  key={title}
                  initial={{ opacity: 0, y: 35, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: i * 0.13 }}
                  whileHover={{ y: -8, scale: 1.015 }}
                >
                  <div className="skill-card-head">
                    <span>{num}</span>
                    <h3>{title}</h3>
                  </div>
                  <div className="tags">
                    {items.map((x, j) => (
                      <motion.span
                        key={x}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.13 + j * 0.045 }}
                      >
                        {x}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap section" id="experience">
          <Reveal>
            <Heading
              tag="03 / CAREER JOURNEY"
              title={
                <>
                  Experience & <em>growth.</em>
                </>
              }
              desc="Professional roles and the experience that shaped my development journey."
            />
          </Reveal>
         
          <div className="timeline">
            {experience.map((e, i) => (
              <Reveal key={e.company + e.date} delay={i * 0.05}>
                <article className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-top">
                    <div>
                      <h3>{e.role}</h3>
                      <p>{e.company}</p>
                    </div>
                    <time>{e.date}</time>
                  </div>
                  <ul>
                    {e.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="section alt" id="projects">
          <div className="wrap">
            <Reveal>
              <Heading
                tag="04 / SELECTED WORK"
                title={
                  <>
                    A few things I've <em>built.</em>
                  </>
                }
                desc="Explore my frontend applications, full-stack practice and backend API deployments."
              />
            </Reveal>
            <div className="tabs">
              <button
                className={tab === "Frontend" ? "active" : ""}
                onClick={() => setTab("Frontend")}
              >
                Frontend & Full Stack <span>{frontendProjects.length}</span>
              </button>
              <button
                className={tab === "Backend" ? "active" : ""}
                onClick={() => setTab("Backend")}
              >
                Backend APIs <span>{backendProjects.length}</span>
              </button>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <FeaturedProjects
                  items={
                    tab === "Frontend" ? frontendProjects : backendProjects
                  }
                />
              </motion.div>
            </AnimatePresence>
            <p className="project-footnote">
              <FolderGit2 size={16} /> Project cards open the live deployed
              application or API.
            </p>
          </div>
        </section>
        <section className="wrap section" id="education">
          <Reveal>
            <Heading
              tag="05 / EDUCATION & TRAINING"
              title={
                <>
                  Always learning.
                  <br />
                  <em>Always evolving.</em>
                </>
              }
              desc="Explore my academic background and professional development."
            />
          </Reveal>
          <motion.button
            className="education-toggle"
            onClick={() => setEducationOpen(!educationOpen)}
            whileTap={{ scale: 0.99 }}
            aria-expanded={educationOpen}
          >
            <span>
              <GraduationCap size={22} /> View education & training details
            </span>
            {educationOpen ? <ChevronUp /> : <ChevronDown />}
          </motion.button>
          <AnimatePresence initial={false}>
            <motion.div
              className="education-grid"
              initial={false}
              animate={{
                height: educationOpen ? "auto" : 0,
                opacity: educationOpen ? 1 : 0,
              }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              style={{ overflow: "hidden" }}
            >
              {educationOpen && (
                <>
                  <div className="education-card">
                    <GraduationCap size={25} />
                    <span className="edu-label">FULL STACK DEVELOPMENT</span>
                    <h3>MERN Full Stack Development</h3>
                    <p>GUVI · Course Completed</p>
                    <div className="tags">
                      <span>React.js</span>
                      <span>Node.js</span>
                      <span>Express.js</span>
                      <span>MongoDB</span>
                    </div>
                  </div>
                  <div className="education-card">
                    <GraduationCap size={25} />
                    <span className="edu-label">UNDERGRADUATE</span>
                    <h3>B.Tech – Electronics & Communication Engineering</h3>
                    <p>Pondicherry University · 2015 – 2019</p>
                    <p className="edu-extra">CGPA: 7</p>
                  </div>
                  <div className="education-card">
                    <span className="edu-label">SCHOOL EDUCATION</span>
                    <h3>Higher Secondary & SSLC</h3>
                    <p>Class XII · 2014–2015</p>
                    <p>Class X · 2012–2013</p>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
        <section className="section alt" id="testimonials">
          <div className="wrap">
            <Reveal>
              <Heading
                tag="06 / CLIENT TESTIMONIALS"
                title={
                  <>
                    Kind words & <em>collaboration.</em>
                  </>
                }
                desc="Feedback shared by clients from freelance project collaborations."
              />
            </Reveal>
            <div className="testimonial-grid">
              {testimonials.map((t, i) => (
                <motion.article
                  className="testimonial-card"
                  key={t.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ y: -6 }}
                >
                  <div
                    className="testimonial-stars"
                    aria-label="Client feedback"
                  >
                    ★★★★★
                  </div>
                  <div className="quote-mark">“</div>
                  <p>{t.quote}</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.initials}</div>
                    <div>
                      <h4>{t.name}</h4>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
            <p className="testimonial-note"></p>
          </div>
        </section>
        <section className="wrap section contact-section" id="contact">
          <div className="contact-panel">
            <div>
              <span className="eyebrow">07 / GET IN TOUCH</span>
              <h2>
                Have an opportunity?
                <br />
                <em>Let's connect.</em>
              </h2>
              <p>
                I'm interested in React and frontend developer opportunities,
                and conversations about building thoughtful web experiences.
              </p>
              <a
                className="btn primary"
                href={`mailto:${EMAIL}?subject=Opportunity%20for%20Shobana`}
              >
                Email me <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="contact-orbit">
              <div className="contact-ring" />
              <div className="mail-icon">
                <Mail size={35} />
              </div>
              <span>Let's build something meaningful.</span>
            </div>
          </div>
          <div className="contact-links">
            <a href={`mailto:${EMAIL}`}>
              <Mail /> {EMAIL}
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <Linkedin /> LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              <Github /> GitHub
            </a>
          </div>
        </section>
      </main>
      <footer className="footer wrap">
        <a className="logo" href="#home">
          <span>S</span> shobana<span className="mint">Sundaramoorthy</span>
        </a>
        <p>Designed & developed with care · {new Date().getFullYear()}</p>
        <a href={GITHUB} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
