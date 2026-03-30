import React from 'react';
import './App.css';

function App() {
  return (
    <div className="brand-page">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <h1 className="site-title">Robbie McCutcheon</h1>
            <p className="site-tagline">Developer · Business Systems Analyst · ISM Student</p>
          </div>

          <nav className="site-nav">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="site-main container">
        <section id="hero" className="hero">
          <img src="/23C87F29-54F9-4056-B3CA-D87E9289D354_1_102_o.jpeg" alt="Robbie McCutcheon" className="profile-photo" />
          <div className="hero-text">
            <h2>Hi — I'm <span className="name">Robbie McCutcheon</span></h2>
            <p className="headline">Information Systems Management student at The Ohio State University · Developer / Business Systems Analyst at Huntington National Bank</p>
            <p className="cta">Repository: <a href="https://github.com/Robbie-McCutcheon/professional-branding">https://github.com/Robbie-McCutcheon/professional-branding</a></p>
          </div>
        </section>

        <section id="about" className="about">
          <h3>About</h3>
          <p>I'm an Information Systems Management student at The Ohio State University and work as a Developer / Business Systems Analyst at Huntington National Bank. I focus on building reliable software solutions, improving business processes, and turning data into actionable insights.</p>
          <p>I enjoy working at the intersection of technology and business — implementing automation, building dashboards, and supporting stakeholders to deliver measurable value.</p>
          <ul className="bullets">
            <li>Full‑stack JavaScript (React, Node.js) and SQL</li>
            <li>Process improvement, automation, and reporting</li>
            <li>Agile teamwork and stakeholder collaboration</li>
          </ul>
        </section>

        <section id="experience" className="experience">
          <h3>Experience & Skills</h3>
          <div className="experience-grid">
            <article className="experience-item">
              <h4>Developer / Business Systems Analyst — Huntington National Bank</h4>
              <p>Working with cross-functional teams to implement software solutions, automate reporting, and improve business processes. Responsibilities include requirements gathering, development support, and delivering stakeholder-facing dashboards.</p>
            </article>

            <article className="experience-item">
              <h4>Information Systems Management Student — The Ohio State University</h4>
              <p>Pursuing studies in information systems, with coursework in database management, systems analysis, and software development. Strong focus on applying technical skills to solve business problems.</p>
            </article>

            <article className="skills-item">
              <h4>Skills</h4>
              <ul className="bullets">
                <li>JavaScript (React, Node.js), HTML & CSS</li>
                <li>SQL, data analysis and reporting</li>
                <li>Process automation, stakeholder collaboration, Agile</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="contact" className="contact">
          <h3>Contact</h3>
          <p>Email: <a href="mailto:mccutcheon.robbie@gmail.com">mccutcheon.robbie@gmail.com</a></p>
          <p>Connect: <a href="https://linkedin.com/in/robbie-mccutcheon">LinkedIn</a> · <a href="https://github.com/Robbie-McCutcheon">GitHub</a></p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Robbie McCutcheon — <a href="https://github.com/Robbie-McCutcheon/professional-branding">Repo</a></p>
        </div>
      </footer>
    </div>
  );
}

export default App;