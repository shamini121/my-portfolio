import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";
import "./App.css";
import profilePhoto from "./assets/profile.jpg";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Projects", "/projects"],
  ["Experience", "/experience"],
  ["Certifications", "/certifications"],
  ["Contact", "/contact"],
];

function Particles() {
  return (
    <div className="particles">
      {Array.from({ length: 35 }, (_, i) => (
        <span
          key={i}
          style={{
            "--i": i,
            "--x": `${(i * 37) % 100}%`,
            "--delay": `${(i % 9) * -1.7}s`,
          }}
        />
      ))}
    </div>
  );
}

function ScrollTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return null;
}

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        S<span>.</span>D
      </NavLink>

      <nav>
        {links.map(([name, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {name}
          </NavLink>
        ))}
      </nav>

      <a className="nav-contact" href="mailto:shaminiddesingu3007@gmail.com">
        LET'S TALK ↗
      </a>
    </header>
  );
}

function PageTitle({ tag, title, description }) {
  return (
    <div className="page-title reveal">
      <span className="eyebrow">{tag}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function Home() {
  return (
    <main className="hero-page">
      <div className="hero-grid">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="live-dot" /> AVAILABLE FOR OPPORTUNITIES
          </span>

          <h1 className="hero-heading">
            DESIGNING
            <br />
            <span>THE FUTURE</span>
            <br />
            WITH CODE<span className="yellow-dot">.</span>
          </h1>

          <p className="hero-intro">
            Hello, I'm <strong>Shamini D.</strong>
            <br />
            A Computer Science Engineering student passionate about UI/UX
            design, creative interfaces and front-end development.
          </p>

          <div className="hero-buttons">
            <NavLink to="/projects" className="primary-btn">
              EXPLORE MY WORK ↗
            </NavLink>
            <NavLink to="/about" className="outline-btn">
              MORE ABOUT ME
            </NavLink>
          </div>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/shamini-desingu-09895932/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>
            <a
              href="https://github.com/Shamini121"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB ↗
            </a>
            <a href="mailto:shaminiddesingu3007@gmail.com">
              EMAIL ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="photo-frame">
            <img src={profilePhoto} alt="Shamini D" />
          </div>
          <div className="floating-label label-top">CREATIVE MIND ✳</div>
          <div className="floating-label label-bottom">
            CSE STUDENT / UI DESIGNER
          </div>
          <div className="visual-number">01</div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>PORTFOLIO — 2026</span>
        <span>CREATIVITY MEETS TECHNOLOGY</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="page">
      <PageTitle
        tag="01 / ABOUT ME"
        title="A LITTLE ABOUT ME."
        description="The person behind the creativity and the code."
      />

      <div className="about-layout">
        <div className="about-photo reveal">
          <img src={profilePhoto} alt="Shamini" />
          <span>SHAMINI D. / 2026</span>
        </div>

        <div className="about-text reveal">
          <h2>
            Curious mind.
            <br />
            <span>Creative approach.</span>
          </h2>
          <p>
            I am Shamini D, a Computer Science and Engineering student at
            Achariya College of Engineering Technology, Pondicherry.
          </p>
          <p>
            I have a strong passion for UI/UX design and front-end
            development. I enjoy creating user-friendly interfaces and
            transforming ideas into meaningful digital experiences.
          </p>
          <p>
            I believe creativity and technology work best together. My goal
            is to continue learning, exploring design and building useful
            digital products.
          </p>

          <div className="stats">
            <div><strong>8.6</strong><small>CGPA</small></div>
            <div><strong>2027</strong><small>GRADUATION</small></div>
            <div><strong>03</strong><small>PROJECTS</small></div>
          </div>
        </div>
      </div>
    </main>
  );
}

const technicalSkills = [
  "HTML", "CSS", "React.js", "Python", "Java", "Git", "GitHub"
];

function Skills() {
  return (
    <main className="page">
      <PageTitle
        tag="02 / MY SKILLS"
        title="WHAT I BRING."
        description="Technologies, tools and personal strengths I use to turn ideas into reality."
      />

      <div className="skills-grid">
        {technicalSkills.map((skill, i) => (
          <div className="skill-card reveal" key={skill}>
            <span className="skill-index">0{i + 1}</span>
            <h2>{skill}</h2>
            <div className="skill-line"><span /></div>
            <small>TECHNICAL SKILL</small>
          </div>
        ))}
      </div>

      <div className="extra-skills reveal">
        <h2>BEYOND THE CODE</h2>
        <div className="tag-list">
          {[
            "Communication",
            "Teamwork & Collaboration",
            "Leadership",
            "Creativity",
            "Problem-Solving",
            "English",
            "Tamil",
          ].map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </main>
  );
}

const projects = [
  {
    number: "01",
    title: "Paw Care",
    year: "2026",
    type: "ANIMAL SAFETY WEBSITE",
    description:
      "Designed and developed a website to promote animal safety, pet care awareness and user-friendly animal services.",
    stack: ["React.js", "Java", "Spring Boot", "Supabase", "PostgreSQL"],
  },
  {
    number: "02",
    title: "Face Recognition Attendance System",
    year: "2025",
    type: "PYTHON PROJECT",
    description:
      "Developed a Python-based attendance system using facial recognition and image processing to automate attendance recording.",
    stack: ["Python", "Face Recognition", "Image Processing"],
  },
  {
    number: "03",
    title: "Object Detecting Radar",
    year: "2024",
    type: "ARDUINO PROJECT",
    description:
      "Built an Arduino-based radar system using ultrasonic sensors with a graphical display of object positions.",
    stack: ["Arduino", "Ultrasonic Sensors", "Embedded Systems"],
  },
];

function Projects() {
  return (
    <main className="page">
      <PageTitle
        tag="03 / SELECTED WORK"
        title="BUILT WITH PURPOSE."
        description="A collection of academic projects and practical ideas."
      />

      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card reveal" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div className="project-info">
              <small>{project.type} / {project.year}</small>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="tag-list">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
            <span className="project-arrow">↗</span>
          </article>
        ))}
      </div>
    </main>
  );
}

const internships = [
  {
    year: "2026",
    company: "Twilight IT Solutions Pvt. Ltd.",
    details: "Assisted in DevOps tasks and gained practical industry exposure.",
  },
  {
    year: "2025",
    company: "Lemeniz Technologies Pvt. Ltd.",
    details: "Learned .NET framework fundamentals, C# programming and web application development concepts.",
  },
  {
    year: "2024",
    company: "CloudLogic Technologies Pvt. Ltd.",
    details: "Completed 40+ hours of Web Technology training covering HTML and CSS.",
  },
];

function Experience() {
  return (
    <main className="page">
      <PageTitle
        tag="04 / EXPERIENCE"
        title="LEARNING BY DOING."
        description="My internship journey and practical industry exposure."
      />

      <div className="timeline">
        {internships.map((item) => (
          <div className="timeline-item reveal" key={item.year}>
            <div className="timeline-year">{item.year}</div>
            <div className="timeline-content">
              <h2>{item.company}</h2>
              <p>{item.details}</p>
            </div>
            <span className="timeline-star">✳</span>
          </div>
        ))}
      </div>

      <section className="education-panel reveal">
        <span className="eyebrow">EDUCATION</span>
        <h2>B.Tech — Computer Science and Engineering</h2>
        <p>Achariya College of Engineering Technology, Pondicherry</p>
        <div className="education-meta">
          <span>2023 – 2027</span>
          <strong>CGPA 8.6</strong>
        </div>
      </section>
    </main>
  );
}

const certificates = [
  "Artificial Intelligence: Concepts and Techniques — NPTEL",
  "Cloud Computing — NPTEL",
  "Power BI — Workshop",
  "MongoDB — Basic",
  "Typewriting Junior — Second Class",
];

function Certifications() {
  return (
    <main className="page">
      <PageTitle
        tag="05 / CERTIFICATIONS"
        title="ALWAYS LEARNING."
        description="Knowledge gained through courses, workshops and certifications."
      />

      <div className="certificate-list">
        {certificates.map((certificate, i) => (
          <div className="certificate-card reveal" key={certificate}>
            <span>0{i + 1}</span>
            <h2>{certificate}</h2>
            <span className="certificate-star">✳</span>
          </div>
        ))}
      </div>
    </main>
  );
}

function Contact() {
  return (
    <main className="page contact-page">
      <PageTitle
        tag="06 / GET IN TOUCH"
        title="LET'S CONNECT."
        description="Have an idea, an opportunity or a project in mind? Let's talk."
      />

      <div className="contact-panel reveal">
        <h2>
          GOOD IDEAS
          <br />
          START WITH A
          <br />
          <span>CONVERSATION.</span>
        </h2>

        <div className="contact-details">
          <a href="mailto:shaminiddesingu3007@gmail.com">
            <small>EMAIL ME</small>
            shaminiddesingu3007@gmail.com ↗
          </a>

          <a
            href="https://www.linkedin.com/in/shamini-desingu-09895932/"
            target="_blank"
            rel="noreferrer"
          >
            <small>LINKEDIN</small>
            linkedin.com/in/shamini-desingu-09895932 ↗
          </a>

          <a
            href="https://github.com/Shamini121"
            target="_blank"
            rel="noreferrer"
          >
            <small>GITHUB</small>
            github.com/Shamini121 ↗
          </a>
        </div>
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 SHAMINI D.</span>
      <span>DESIGNED WITH CREATIVITY ✳</span>
      <a href="mailto:shaminiddesingu3007@gmail.com">SAY HELLO ↗</a>
    </footer>
  );
}

function AnimatedApp() {
  return (
    <>
      <ScrollTop />

      <div className="app-shell">
        <Particles />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </>
  );
}
export default AnimatedApp;