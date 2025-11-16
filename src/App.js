import React from "react";
import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import "./App.css";

// Layout
function Layout({ children }) {
  return (
    <div className="app-root">

      <header className="app-header">
        <div className="brand-wrap">
          <h1 className="brand">Nidhi Pandey</h1>

          <p className="subtitle">
            3rd-year B.Tech CSE (CTIS) • Cloud • Cybersecurity • Full-stack
          </p>
        </div>

        <Navbar />
      </header>

      <main className="app-main">
        {children}
      </main>

      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="nav">
      <NavLink to="/" end className="nav-link">
        Home
      </NavLink>

      <NavLink to="/projects" className="nav-link">
        Projects
      </NavLink>

      <NavLink to="/contact" className="nav-link">
        Contact
      </NavLink>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} Nidhi Pandey</div>

      <div className="small-text">
        Email: np1805689@gmail.com • GitHub: Nidhi112005
      </div>
    </footer>
  );
}

//Pages
function Home() {
  return (
    <section>
      <h2>Home</h2>

      <p className="lead">
        I am Nidhi Pandey, a dedicated 3rd-year B.Tech CSE (CTIS) student at
        ITM Vocational University, Vadodara, with a strong interest in cloud
        computing, cybersecurity, and full-stack development. I actively work
        on strengthening my technical foundation through hands-on projects,
        challenges, and consistent self-learning. I approach every task with a
        practical mindset, focusing on making solutions secure, scalable, and
        genuinely useful rather than just theoretical. I stay updated with the
        latest tools, technologies, and industry practices so I can apply them
        effectively in real-world scenarios. I am continuously improving my
        ability to create reliable, well-structured, and meaningful technical
        solutions.
      </p>

      <h3>Core Skills</h3>

      <ul className="bullets">
        <li>Cloud computing fundamentals & deployments</li>
        <li>Cybersecurity basics & secure coding</li>
        <li>Full-stack development (React + Python)</li>
      </ul>

      <h3>Objective</h3>

      <p>
        Build practical, secure, scalable applications and contribute to
        real-world impactful projects.
      </p>
    </section>
  );
}

function Projects() {

  const projects = [
    {
      id: 1,
      title: "Student Grade Tracker",
      link: "https://github.com/Nidhi200501/codealpha_task",
      description:
        "Python grade tracker with add, remove, update and average calculation features."
    },

    {
      id: 2,
      title: "Memory Card Game (Pygame)",
      link: "https://github.com/Nidhi200501/codealpha_task",
      description:
        "Interactive Pygame memory game with difficulty levels and timer."
    },

    {
      id: 3,
      title: "Shopping Cart",
      link: "https://github.com/Nidhi200501/shopping-cart.git",
      description:
        "React shopping cart app with dynamic state management."
    },

    {
      id: 4,
      title: "To-Do App",
      link: "https://github.com/Nidhi200501/react-todo-assignment.git",
      description:
        "Task manager built with React using CRUD operations."
    }
  ];

  return (
    <section>
      <h2>Projects</h2>

      <p className="hint">Click a project to view its GitHub Repo.</p>

      <div className="project-list">

        {projects.map((p) => (
          <article key={p.id} className="project-card">

            <h4>{p.title}</h4>

            <p className="muted">{p.description}</p>

            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View on GitHub
            </a>

          </article>
        ))}

      </div>
    </section>
  );
}

function Contact() {
  return (
    <section>
      <h2>Contact</h2>

      <ul className="contact-list">
        <li>
          <strong>Name:</strong> Nidhi Pandey
        </li>

        <li>
          <strong>Email:</strong>{" "}
          <a href="mailto:np1805689@gmail.com">np1805689@gmail.com</a>
        </li>

        <li>
          <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/Nidhi112005"
            target="_blank"
            rel="noopener noreferrer"
          >
            Nidhi112005
          </a>
        </li>

        <li>
          <strong>LinkedIn:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/nidhipandey01/"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/nidhipandey01/
          </a>
        </li>
      </ul>

      <p className="hint">
        Links open in a new tab. Update anytime from App.js.
      </p>
    </section>
  );
}

function NotFound() {
  const loc = useLocation();

  return (
    <section>
      <h2>404 — Page Not Found</h2>

      <p>
        No route matches <code>{loc.pathname}</code>
      </p>

      <p>
        Use the navigation above to go back.
      </p>
    </section>
  );
}

//Main
export default function App() {
  return (
    <BrowserRouter>

      <Layout>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/projects" element={<Projects />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />

        </Routes>
      </Layout>

    </BrowserRouter>
  );
}