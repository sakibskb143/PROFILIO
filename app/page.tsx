"use client";

import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Orbit,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

const resume =
  "https://drive.google.com/file/d/1Rltxdblg3-tUVjm9FTslcmv4Hg3inpVS/view";
const socials = {
  github: "https://github.com/sakibskb143",
  linkedin: "https://www.linkedin.com/in/md-sakib-81a510337/",
  email: "mailto:sakibskb143@gmail.com",
};
const nav = [
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["certifications", "Credentials"],
  ["contact", "Contact"],
];
const skillGroups = [
  [
    "Programming languages",
    ["C", "C++", "Python", "Java", "PHP", "JavaScript (ES6+)", "Kotlin"],
    Code2,
  ],
  [
    "Frontend development",
    [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Responsive Web Design",
    ],
    Layers3,
  ],
  [
    "Backend development",
    [
      "Node.js",
      "Express.js",
      "REST API Integration",
      "Laravel",
      "Firebase Authentication",
    ],
    Orbit,
  ],
  ["Databases", ["MySQL", "MongoDB", "SQLite", "Firebase"], Database],
  [
    "Tools & platforms",
    ["Git", "GitHub", "Postman", "VS Code", "Google Colab", "Jupyter Notebook"],
    Sparkles,
  ],
  [
    "AI & machine learning",
    [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "Data Preprocessing",
      "EDA",
      "ML Fundamentals",
    ],
    Orbit,
  ],
];
const projects = [
  {
    num: "01",
    title: "Achar Bari",
    type: "Bengali pickle e-commerce platform",
    desc: "A responsive storefront for traditional Bengali pickle products, shaped around discovery, trust, and a memorable checkout flow.",
    stack: ["React.js", "Vite", "Tailwind", "Firebase"],
    features: ["Taste Finder", "Build Your Own Achar Box", "Authentication"],
    github: "https://github.com/sakibskb143/achar-bari-client",
    live: "https://ephemeral-vacherin-a7502c.netlify.app",
  },
  {
    num: "02",
    title: "University Course & Result Management",
    type: "Academic administration system",
    desc: "A web application for managing university courses and academic results with database-driven backend functionality.",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind"],
    features: ["Course management", "Result management", "Database operations"],
    github:
      "https://github.com/sakibskb143/University-Course-and-Result-Management-System",
  },
  {
    num: "03",
    title: "Blood Bank Management System",
    type: "Web-based management application",
    desc: "A practical PHP and MySQL application focused on structured blood bank workflows and accessible information management.",
    stack: ["PHP", "MySQL", "HTML", "CSS"],
    features: [
      "Database-driven workflows",
      "Blood bank management",
      "Web application development",
    ],
    github: "https://github.com/sakibskb143/Blood_BanK_Management_System",
  },
];

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
function SectionHead({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="section-head">
      <span className="eyebrow">
        {index} / {eyebrow}
      </span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("about");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(
        (window.scrollY / (h.scrollHeight - window.innerHeight)) * 100,
      );
      const ids = nav.map(([id]) => id);
      const current = ids.find((id) => {
        const el = document.getElementById(id);
        return (
          el &&
          el.getBoundingClientRect().top < 180 &&
          el.getBoundingClientRect().bottom > 180
        );
      });
      if (current) setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [dark]);
  const jump = (id: string) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <main>
      <div className="progress" style={{ width: `${progress}%` }} />
      <header className="nav-wrap">
        <nav className="nav container">
          <button
            className="wordmark"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span>MD</span> SAKIB
          </button>
          <div className={`nav-links ${menu ? "open" : ""}`}>
            {nav.map(([id, label]) => (
              <button
                key={id}
                className={active === id ? "active" : ""}
                onClick={() => jump(id)}
              >
                {label}
              </button>
            ))}
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className="resume-link"
            >
              Résumé <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="nav-actions">
            <button
              className="icon-btn"
              aria-label="Toggle theme"
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              className="menu-btn"
              aria-label="Toggle menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
      </header>
      <section className="hero container" id="home">
        <Reveal>
          <div className="hero-kicker">
            <span className="dot" /> Computer Science & Engineering ·
            Chattogram, Bangladesh
          </div>
          <h1>
            Building useful
            <br />
            <em>things for the web.</em>
          </h1>
          <div className="hero-bottom">
            <div>
              <p className="hero-copy">
                I’m MD SAKIB — a developer focused on responsive, scalable, and
                user-friendly web applications. I enjoy solving complex problems
                and continuously exploring what’s next.
              </p>
              <div className="hero-cta">
                <button
                  className="button primary"
                  onClick={() => jump("projects")}
                >
                  Explore my work <ArrowDownRight size={17} />
                </button>
                <a
                  className="button ghost"
                  href={resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download résumé <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="socials">
                <a href={socials.github} target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub
                </a>
                <a href={socials.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn
                </a>
                <a href={socials.email}>
                  <Mail size={17} /> Email
                </a>
              </div>
            </div>
            <div className="hero-note">
              <span className="eyebrow">Currently</span>
              <strong>
                Coursework complete.
                <br />
                Thesis in progress.
              </strong>
              <span className="muted">
                Open to learning & early-career opportunities.
              </span>
            </div>
          </div>
        </Reveal>
      </section>
      <section className="stats container">
        <div>
          <strong>
            700<span>+</span>
          </strong>
          <small>Problems solved</small>
        </div>
        <div>
          <strong>
            3.84<span>/4.00</span>
          </strong>
          <small>Current CGPA</small>
        </div>
        <div>
          <strong>03</strong>
          <small>Featured projects</small>
        </div>
      </section>
      <section id="about" className="section container">
        <Reveal>
          <SectionHead
            index="01"
            eyebrow="The person"
            title="About me"
            intro="A frontend-minded builder with a growing interest in the systems behind the screen."
          />
          <div className="about-grid">
            <div className="portrait">
              <img src="/profile.jpg" alt="Portrait of MD SAKIB" />
              <span className="portrait-caption">
                MD SAKIB · Chattogram · 2026
              </span>
            </div>
            <div className="about-text">
              <p className="lead">
                Motivated Computer Science and Engineering student at Premier
                University with a strong foundation in frontend development and
                modern web technologies.
              </p>
              <p>
                Proficient in HTML5, CSS3, JavaScript, React.js, Next.js, and
                Tailwind CSS, with hands-on experience building responsive,
                interactive, and user-friendly applications. Experienced in
                reusable components, RESTful APIs, and authentication.
              </p>
              <p>
                Solved 700+ programming problems across Codeforces and LeetCode,
                demonstrating strong problem-solving and analytical thinking. I
                also bring foundational knowledge of Python and Machine
                Learning.
              </p>
              <div className="mini-cards">
                <div>
                  <span>01</span>
                  <strong>Frontend craft</strong>
                  <small>Interfaces that feel considered.</small>
                </div>
                <div>
                  <span>02</span>
                  <strong>Problem solving</strong>
                  <small>700+ challenges completed.</small>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      <section id="skills" className="section section-alt">
        <div className="container">
          <Reveal>
            <SectionHead
              index="02"
              eyebrow="The toolkit"
              title="Technical skills"
              intro="A practical toolkit, organized by the kinds of problems it helps me solve."
            />
            <div className="skills-grid">
              {skillGroups.map(([title, items, Icon], i) => {
                const I = Icon as typeof Code2;
                return (
                  <div
                    className={`skill-card ${i === 1 ? "wide" : ""}`}
                    key={title as string}
                  >
                    <div className="card-top">
                      <I size={19} />
                      <span>0{i + 1}</span>
                    </div>
                    <h3>{title as string}</h3>
                    <div className="chips">
                      {(items as string[]).map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
      <section id="experience" className="section container">
        <Reveal>
          <SectionHead
            index="03"
            eyebrow="The record"
            title="Professional experience"
          />
          <div className="timeline">
            <div className="timeline-meta">
              <span>Oct — Nov 2026</span>
              <span>
                Chattogram, Bangladesh
                <br />
                On-site
              </span>
            </div>
            <div className="timeline-body">
              <span className="tag">Industrial attachment</span>
              <h3>Website Development Trainee</h3>
              <h4>Authentic Four Technology</h4>
              <ul>
                <li>
                  Contributed to Achar Bari, a Bengali pickle e-commerce
                  platform.
                </li>
                <li>
                  Built responsive interfaces with React.js, ES6+, and Tailwind
                  CSS.
                </li>
                <li>
                  Implemented product categorization, checkout, order
                  confirmation, Taste Finder, and Build Your Own Achar Box.
                </li>
                <li>
                  Collaborated on practical e-commerce solutions with a focus on
                  usability.
                </li>
              </ul>
              <div className="chips">
                <span>React.js</span>
                <span>JavaScript</span>
                <span>Tailwind CSS</span>
                <span>E-commerce</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      <section id="projects" className="section section-alt">
        <div className="container">
          <Reveal>
            <SectionHead
              index="04"
              eyebrow="Selected work"
              title="Projects that shipped"
              intro="A few practical builds where product thinking meets implementation detail."
            />
            <div className="projects">
              {projects.map((p, i) => (
                <article
                  className={`project-card ${i === 0 ? "featured" : ""}`}
                  key={p.title}
                >
                  <div className="project-visual">
                    <span>{p.num}</span>
                    <div className="visual-lines">
                      <i />
                      <i />
                      <i />
                    </div>
                    <small>{p.stack.slice(0, 2).join(" · ")}</small>
                  </div>
                  <div className="project-content">
                    <span className="eyebrow">{p.type}</span>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="chips">
                      {p.features.map((f) => (
                        <span key={f}>{f}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a href={p.github} target="_blank" rel="noreferrer">
                        <Github size={16} /> Source <ArrowUpRight size={14} />
                      </a>
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer">
                          Live demo <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <section id="education" className="section container">
        <Reveal>
          <SectionHead index="05" eyebrow="The foundation" title="Education" />
          <div className="education-card">
            <div className="edu-icon">
              <GraduationCap size={25} />
            </div>
            <div>
              <span className="eyebrow">
                Nov 2022 — 2027 · Chattogram, Bangladesh
              </span>
              <h3>Bachelor of Science in Computer Science & Engineering</h3>
              <h4>Premier University</h4>
              <p>Coursework completed; thesis in progress.</p>
            </div>
            <div className="cgpa">
              <span>CGPA</span>
              <strong>3.84</strong>
              <small>/ 4.00</small>
            </div>
          </div>
        </Reveal>
      </section>
      <section id="certifications" className="section section-alt">
        <div className="container">
          <Reveal>
            <SectionHead
              index="06"
              eyebrow="The extra mile"
              title="Credentials & training"
            />
            <div className="cert-grid">
              <div className="cert-card">
                <span>01</span>
                <Sparkles size={20} />
                <h3>AI/ML Bootcamp 2025</h3>
                <p>IEEE Computer Society — Premier University Student Branch</p>
                <small>Bootcamp · 2025</small>
              </div>
              <div className="cert-card">
                <span>02</span>
                <Code2 size={20} />
                <h3>Machine Learning with Python</h3>
                <p>IICT, CUET — EDGE Project</p>
                <small>Training · 80 hours</small>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section id="contact" className="section contact container">
        <Reveal>
          <div className="contact-inner">
            <div>
              <SectionHead
                index="07"
                eyebrow="Start a conversation"
                title="Let’s work together"
                intro="I’m always interested in discussing software opportunities, exciting projects, and collaborations."
              />
              <div className="contact-details">
                <a href={socials.email}>
                  <Mail size={18} /> sakibskb143@gmail.com
                </a>
                <span>
                  <MapPin size={18} /> Chattogram, Bangladesh
                </span>
              </div>
            </div>
            <form
              action="mailto:sakibskb143@gmail.com"
              method="post"
              encType="text/plain"
            >
              <label>
                Name
                <input name="name" required placeholder="Your name" />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Subject
                <input
                  name="subject"
                  required
                  placeholder="What’s on your mind?"
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me a little about it..."
                />
              </label>
              <button className="button primary" type="submit">
                Send message <Send size={16} />
              </button>
              <small className="form-note">
                Opens your email client with a pre-filled message.
              </small>
            </form>
          </div>
        </Reveal>
      </section>
      <footer className="footer">
        <div className="container footer-inner">
          <button
            className="wordmark"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span>MD</span> SAKIB
          </button>
          <span>© 2026 · Built with curiosity.</span>
          <div>
            <a href={socials.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
