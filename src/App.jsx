import React from "react";
import "./styles.css";

const links = {
  github: "https://github.com/Tanu2311",
  linkedin: "https://www.linkedin.com/in/tanu-mehra-a99582383",
  email: "mailto:mehratanu771@gmail.com",
  phone: "tel:+917906948070",
};

function Section({ id, eyebrow, title, children }) {
  return <section id={id} className="section"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{children}</section>;
}

function App() {
  return <div>
    <header className="topbar">
      <a className="brand" href="#home">TM<span>.</span></a>
      <nav>{["Home","About","Skills","Projects","Experience","Achievements","Education","Contact"].map(x =>
        <a key={x} href={"#" + x.toLowerCase()}>{x}</a>)}</nav>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">HELLO, I'M TANU MEHRA</p>
          <h1>Full-Stack Developer <span>Building Scalable &amp; User-Focused Web Applications</span></h1>
          <p className="lead">I build practical web applications and enjoy working across frontend interfaces, backend systems and databases.</p>
          <div className="actions"><a className="btn primary" href="/resume.pdf" target="_blank" rel="noreferrer">Download Resume ↗</a><a className="btn secondary" href="#projects">View Projects</a></div>
          <div className="hero-meta"><span>Bareilly, Uttar Pradesh, India</span><span>•</span><span>BCA · Expected 2027</span></div>
        </div>
        <div className="code-art" aria-label="Abstract coding workspace illustration">
          <div className="glow"></div><div className="window"><div className="dots"><i></i><i></i><i></i></div>
            <div className="code-lines"><b>const</b> developer = &#123;<br/><em>&nbsp; name:</em> "Tanu",<br/><em>&nbsp; focus:</em> "Full-Stack",<br/><em>&nbsp; stack:</em> ["React", "Node", "MongoDB"]<br/>&#125;;<br/><br/><strong>build</strong>(developer);</div>
          </div><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
        </div>
      </section>

      <Section id="about" eyebrow="A LITTLE ABOUT ME" title="Building with curiosity and purpose">
        <p className="body-copy">I'm a BCA student and aspiring Full-Stack Developer passionate about building practical web applications using React, Node.js, Express.js, and MongoDB. I enjoy solving technical challenges, developing secure backend systems, and turning ideas into functional products.</p>
        <div className="about-points"><div><b>01 / Practical development</b><p>Turning ideas into functional web applications.</p></div><div><b>02 / Continuous learning</b><p>Independently learning and adapting to technologies.</p></div><div><b>03 / Problem-solving</b><p>Debugging and finding effective solutions.</p></div></div>
      </Section>

      <Section id="skills" eyebrow="WHAT I WORK WITH" title="Technical skills">
        <div className="skill-grid">
          <article><h3>Programming Languages</h3><p>Python · Java · JavaScript</p></article>
          <article><h3>Frontend</h3><p>HTML · CSS · JavaScript · React.js</p></article>
          <article><h3>Backend</h3><p>Node.js · Express.js · REST APIs · JWT Authentication</p></article>
          <article><h3>Database</h3><p>MongoDB · Mongoose</p></article>
          <article><h3>Tools &amp; Libraries</h3><p>Git · GitHub · Axios · Vite · bcrypt · Nodemailer</p></article>
        </div>
      </Section>

      <Section id="projects" eyebrow="SELECTED WORK" title="Projects">
        <article className="project featured">
          <div className="project-top"><span className="tag">FEATURED · IN PROGRESS</span><span className="project-no">01</span></div>
          <h3>MarketAI — AI-Driven Digital Marketing Dashboard</h3>
          <p>A full-stack dashboard concept for managing marketing campaigns, reviewing campaign-derived analytics, checking on-page SEO basics and generating reports.</p>
          <div className="chips"><span>React</span><span>Vite</span><span>Node.js</span><span>Express</span><span>MongoDB</span><span>Mongoose</span><span>Axios</span><span>JWT</span></div>
          <ul><li>Authentication with password hashing, JWT-protected routes and email OTP password recovery.</li><li>Campaign CRUD with user-specific ownership checks.</li><li>SEO checks using Axios and Cheerio; rule-based marketing recommendations.</li><li>Campaign-derived social analytics and TXT/CSV report exports.</li></ul>
          <p className="note">Deployment status: frontend demo is on GitHub Pages. Backend deployment and MongoDB Atlas integration are pending; backend-dependent features currently run locally. “AI Insights” uses rule-based recommendations, not an external AI model. Social metrics are campaign-derived, not live social-platform data.</p>
          <div className="project-links"><a href="https://tanu2311.github.io/MarketAI/" target="_blank" rel="noreferrer">Live frontend demo ↗</a><a href="https://github.com/Tanu2311/MarketAI" target="_blank" rel="noreferrer">GitHub ↗</a></div>
        </article>
        <div className="project-grid">
          <article className="project"><div className="project-top"><span className="tag">FRONTEND PROJECT</span><span className="project-no">02</span></div><h3>Calculator</h3><p>A browser-based calculator supporting addition, subtraction, multiplication, division, percentage, clear and backspace.</p><div className="chips"><span>HTML</span><span>CSS</span><span>JavaScript</span></div><div className="project-links"><a href="https://tanu2311.github.io/codsoft_tasks_L1/" target="_blank" rel="noreferrer">Live demo ↗</a><a href="https://github.com/Tanu2311/codsoft_tasks_L1" target="_blank" rel="noreferrer">GitHub ↗</a></div></article>
          <article className="project"><div className="project-top"><span className="tag">FRONTEND PROJECT</span><span className="project-no">03</span></div><h3>Basic Quiz Generator</h3><p>A multiple-choice quiz experience with answer selection, score calculation and final result display.</p><div className="chips"><span>HTML</span><span>CSS</span><span>JavaScript</span></div><div className="project-links"><a href="https://tanu2311.github.io/codsoft_tasks_L2/" target="_blank" rel="noreferrer">Live demo ↗</a><a href="https://github.com/Tanu2311/codsoft_tasks_L2" target="_blank" rel="noreferrer">GitHub ↗</a></div></article>
        </div>
      </Section>

      <Section id="experience" eyebrow="WHERE I'VE CONTRIBUTED" title="Experience">
        <div className="timeline">
          <article><span className="date">06–11 JULY 2026</span><h3>NYC Intern Initiative — Not Your College</h3><p className="role">Intern · Product Demonstration &amp; Business Development</p><p>Selected among the Top 5 interns nationwide, securing All-India Rank 2 out of 2,700+ applicants. Contributed to DormEats through product demonstrations, pitching, vendor outreach, business development and market validation. The application was developed by the NYC team.</p></article>
          <article><span className="date">10 APR – 10 MAY 2026</span><h3>Foci Tech</h3><p className="role">Web Development Intern</p></article>
        </div>
      </Section>

      <Section id="achievements" eyebrow="RECOGNITION & COMMUNITY" title="Achievements & Leadership">
        <div className="achievement-grid">
          <article><span className="metric">AIR 2</span><h3>NYC Intern Initiative</h3><p>Among 2,700+ applicants; selected in the Top 5 interns nationwide.</p></article>
          <article><span className="metric">2 YEARS</span><h3>Merit Scholarships</h3><p>Merit Scholarship recipient in 1st and 2nd year.</p></article>
          <article><span className="metric">BRONZE</span><h3>Zonal 100 Meter Sprint</h3><p>3rd position, Dr. A.P.J. Abdul Kalam Sports Fest 2026–27.</p></article>
          <article><span className="metric">LEADERSHIP</span><h3>Teachers’ Day Event</h3><p>Core organizer; coordinated with faculty and classmates for a department event.</p></article>
          <article><span className="metric">VOLUNTEER</span><h3>TAARE SOCIAL</h3><p>Conducted four online senior engagement sessions featuring quizzes, storytelling, Antakshari, poetry sharing and wellness activities.</p></article>
        </div>
      </Section>

      <Section id="education" eyebrow="ACADEMIC BACKGROUND" title="Education">
        <div className="education-card"><span className="date">EXPECTED JUNE–JULY 2027</span><h3>Bachelor of Computer Applications (BCA)</h3><p>Shri Ram Murti Smarak College of Engineering, Technology and Research, Bareilly</p><p className="education-detail">Semester SGPA: 8.32 · 8.27 · 8.18 · 8.64</p><p className="education-detail">First-year aggregate: 79.71% · Second-year aggregate: 80.71%</p></div>
        <div className="education-card"><h3>Class XII — PCM + Computer Science</h3><p>Kendriya Vidyalaya Air Force Station, Bareilly · 2024 · 68.8%</p></div>
        <div className="education-card"><h3>Class X</h3><p>Kendriya Vidyalaya Air Force Station, Bareilly · 2022 · 84.6%</p></div>
      </Section>

      <Section id="contact" eyebrow="LET'S CONNECT" title="Have an opportunity or idea?">
        <p className="body-copy">I'm interested in software development and full-stack opportunities where I can keep learning and contribute to useful products.</p>
        <div className="contact-grid"><a href={links.email}>Email <b>mehratanu771@gmail.com</b></a><a href={links.phone}>Phone <b>+91 7906948070</b></a><a href={links.github} target="_blank" rel="noreferrer">GitHub <b>Tanu2311 ↗</b></a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <b>tanu-mehra ↗</b></a></div>
      </Section>
    </main>
    <footer><span>© {new Date().getFullYear()} Tanu Mehra</span><span>Designed &amp; built with React</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
export default App;
