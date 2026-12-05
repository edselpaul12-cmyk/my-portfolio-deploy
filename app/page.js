import Interactions from "./Interactions";

const nav = [
  ["home", "Home"],
  ["work", "Projects"],
  ["services", "Services"],
  ["skills", "Skills"],
  ["background", "Background"],
  ["contact", "Contact"],
];

const projects = [
  {
    cls: "app",
    img: "/studytabai.png",
    label: "View Study Ta Bai app full size",
    alt: "Study Ta Bai login screen with email and password fields and a Sign In button",
    kicker: "Project 01 · Android app",
    title: "Study Ta Bai",
    text: "An Android study app with user registration and login, connected to Firebase for authentication and cloud data storage.",
    tags: ["Android", "Firebase", "Authentication"],
  },
  {
    cls: "",
    img: "/notezone.png",
    label: "View Note Zone design full size",
    alt: "Note Zone welcome screen with study illustrations and a Get Started button",
    kicker: "Project 02 · Mobile app UI",
    title: "Note Zone",
    text: "A welcome screen for a note-taking app that helps students organize ideas and track study habits. Warm colors and one clear button keep it inviting.",
    tags: ["UI design", "Mobile"],
  },
  {
    cls: "game",
    img: "/gamehub.png",
    label: "View Game Hub design full size",
    alt: "Game Hub main menu with player profile, level bar and menu buttons",
    kicker: "Project 03 · Game UI",
    title: "Game Hub",
    text: "A main menu with a player profile, level progress, and large glowing buttons for play, inventory, rank stats, store, and settings.",
    tags: ["UI design", "Desktop"],
  },
];

const services = [
  ["New websites", "Business sites, landing pages, and personal portfolios, designed and built from scratch."],
  ["Redesign and fixes", "Make an existing site responsive, faster, or easier to read, and fix layout bugs on phones."],
  ["Setup and launch", "Put your site online, connect it to a domain, and show you how to update it yourself."],
];

const skills = [
  ["Front-end engineering", "Semantic, accessible interfaces that adapt from small phones to wide desktops.", ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive design", "Accessibility basics"]],
  ["Data and back-end foundations", "Structuring and storing data, and connecting an interface to it.", ["SQL / MySQL", "Database design", "REST APIs", "Firebase"]],
  ["Workflow and design", "How work moves from idea to a live site without surprises.", ["Git & GitHub", "VS Code", "Figma", "Vercel deployment", "Browser DevTools"]],
  ["Currently exploring", "Where I\u2019m pushing my skills next.", ["TypeScript", "React", "Performance and SEO", "AI-assisted development"]],
];

const education = [
  ["Holy Cross of Davao College", "College, Information Technology · 2025 – Present"],
  ["Rizal Memorial Colleges", "Junior High School and Senior High School · 2019 – 2025"],
  ["Lingig Elementary School", "Elementary · 2013 – 2019"],
];

const facts = [
  ["Name", "Edsel Paul Ortiz"],
  ["Role", "Web Developer"],
  ["Location", "Davao, Philippines"],
  ["Work", "Freelance, open to projects"],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header>
        <div className="wrap bar">
          <a className="brand" href="/Edsel_Paul_Ortiz_Resume_New.pdf" target="_blank" rel="noopener" title="View my resume">
            Edsel Paul Ortiz
          </a>
          <nav id="nav" aria-label="Main">
            <ul>
              {nav.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="tools">
            <button className="icon-btn" id="theme" type="button" aria-label="Switch to light mode"></button>
            <a className="resume-btn" href="/Edsel_Paul_Ortiz_Resume_New.pdf" target="_blank" rel="noopener">Resume</a>
            <button className="icon-btn menu-btn" id="menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">&#9776;</button>
          </div>
        </div>
        <div id="progress" aria-hidden="true"></div>
      </header>

      <main id="main">
        <section className="hero" id="home">
          <div className="wrap hero-grid">
            <div>
              <h1>Edsel <em>Paul</em> Ortiz</h1>
              <p className="role">Web Developer</p>
              <p>I build fast, responsive websites that work on any screen. I care about clean code, clear layouts, and sites that are easy for people to use and easy for clients to maintain.</p>
              <div className="actions">
                <a className="btn primary" href="#contact">Hire me</a>
                <a className="btn" href="#work">View my projects</a>
              </div>
            </div>
            <div className="photo">
              <img src="/edselprofile.jpg" alt="Portrait of Edsel Paul Ortiz" width="280" height="350" />
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <span className="eyebrow">01 &mdash; Projects</span>
            <h2>Featured <em>Projects</em></h2>
            <p className="muted intro">Interface designs I&apos;ve put together, from a calm study app to a neon game menu. Each has its own look, built around the people who&apos;d use it.</p>
            <div className="projects">
              {projects.map((p) => (
                <article key={p.title} className={`card project ${p.cls}`}>
                  <button className="shot" type="button" aria-label={p.label}>
                    <img src={p.img} alt={p.alt} loading="lazy" />
                    <span aria-hidden="true">View full</span>
                  </button>
                  <div className="info">
                    <span className="kicker">{p.kicker}</span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <span className="eyebrow">02 &mdash; Services</span>
            <h2>My <em>Services</em></h2>
            <div className="grid three">
              {services.map(([title, text]) => (
                <article className="card" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <span className="eyebrow">03 &mdash; Skills</span>
            <h2>My <em>Skills</em></h2>
            <div className="grid skills">
              {skills.map(([title, text, tags]) => (
                <article className="card" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ul className="tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="background">
          <div className="wrap about-grid">
            <div>
              <span className="eyebrow">04 &mdash; Background</span>
              <h2>My <em>Background</em></h2>
              <p>I&apos;m a web developer in Davao who builds websites for people and small businesses. I turn a rough idea into a finished site: planning the layout, writing the code, and testing it on real phones, tablets, and desktops.</p>
              <p>You get clear communication, honest timelines, and a site you can actually update.</p>
              <h3 className="sub">Education</h3>
              <ol className="timeline">
                {education.map(([school, detail]) => (
                  <li key={school}>
                    <h3>{school}</h3>
                    <p className="muted">{detail}</p>
                  </li>
                ))}
              </ol>
            </div>
            <ul className="facts">
              {facts.map(([k, v]) => (
                <li key={k}><span>{k}</span><span>{v}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <span className="eyebrow">05 &mdash; Contact</span>
            <h2>Let&apos;s <em>work</em> together</h2>
            <p>Have a website in mind? Send me a short message about what you need and when you need it. I&apos;ll reply with next steps.</p>
            <div className="actions">
              <a className="btn primary" href="mailto:edselpaul12@gmail.com?subject=Project%20inquiry">Email me</a>
              <button className="btn" type="button" id="copy">Copy email</button>
            </div>
            <ul className="contact-list">
              <li><a href="mailto:edselpaul12@gmail.com"><span>Email</span><span>edselpaul12@gmail.com</span></a></li>
              <li><a href="tel:+639690184435"><span>Phone</span><span>0969-018-4435</span></a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>&copy; <span id="year">2026</span> Edsel Paul Ortiz</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
      <div id="toast" role="status" aria-live="polite"></div>
      <dialog id="viewer" aria-label="Project preview">
        <img alt="" />
        <button className="icon-btn" type="button" aria-label="Close preview">&#10005;</button>
      </dialog>

      <Interactions />
    </>
  );
}
