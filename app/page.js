import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { FiExternalLink, FiMail, FiFileText } from "react-icons/fi";
import Effects, { CopyEmail } from "./effects";
import { links, projects, skills, achievements } from "./data";

const ext = { target: "_blank", rel: "noreferrer" };
const socials = [["GitHub", links.github, FaGithub], ["LinkedIn", links.linkedin, FaLinkedin], ["LeetCode", links.leetcode, SiLeetcode]];
const Tags = ({ list }) => <ul className="tags">{list.map((t) => <li key={t}>{t}</li>)}</ul>;

export default function Home() {
  return (<>
    <Effects />
    <header>
      <nav>
        <a className="logo" href="#home">VC<i>.</i></a>
        <div className="menu">{["Experience", "Projects", "About", "Skills", "Achievements"].map((n) => <a key={n} href={"#" + n.toLowerCase()}>{n}</a>)}</div>
        <a className="btn ghost" href={links.resume} {...ext}><FiFileText /> Resume</a>
      </nav>
    </header>
    <main>
      <section id="home" className="hero">
        <h1><span>Vineet Singh</span><br /><span>Chilwal<i>.</i></span></h1>
        <h2>Full-stack developer <i>&amp;</i> machine learning</h2>
        <p>I study Electronics &amp; Communication (AI &amp; ML) at NSUT Delhi. I build backends and web apps, and research deep learning for drone RF signals.</p>
        <div className="row">
          <a className="btn" href="#experience">View experience</a>
          {socials.map(([n, url, Icon]) => <a key={n} className="icon" href={url} aria-label={n} title={n} {...ext}><Icon /></a>)}
          <a className="icon" href={"mailto:" + links.email} aria-label="Email"><FiMail /></a>
        </div>
      </section>

      <section id="experience">
        <h3 className="reveal">Experience</h3>
        <div className="split reveal timeline">
          <div><small>May – Jul 2026</small><h4>Accenture</h4><p>Software Engineer Intern (AEH), Bengaluru</p></div>
          <article className="card">
            <ul>
              <li>Rebuilt a Flask REST API in FastAPI with 5 endpoints: GridFS file storage, ML data extraction, receipt validation, JWT login and health checks.</li>
              <li>Added API-key and Bearer authentication, per-IP rate limiting, Motor and Pydantic.</li>
              <li>Locust tests: <b>25.57 vs 14.20 requests/sec</b> and <b>700.9 vs 2193.1 ms</b> average response time.</li>
            </ul>
            <Tags list={["FastAPI", "Flask", "MongoDB", "Locust"]} />
          </article>
        </div>
      </section>

      <section id="projects">
        <h3 className="reveal">Featured projects</h3>
        <div className="stack">
          {projects.map((p) => (
            <article key={p.name} className="card reveal">
              <div>
              <h4>{p.name}</h4>
              <p>{p.text}</p>
              <Tags list={p.tags} />
              <div className="row">
                <a className="icon" href={p.repo} aria-label={p.name + " on GitHub"} title="GitHub" {...ext}><FaGithub /></a>
                {p.live && <a className="icon" href={p.live} aria-label={p.name + " live site"} title="Live site" {...ext}><FiExternalLink /></a>}
              </div>
              </div>
              <dl>{p.stats.map(([v, k]) => <div key={k}><dt>{v}</dt><dd>{k}</dd></div>)}</dl>
            </article>
          ))}
        </div>
        <article className="card reveal research">
          <h4>Research</h4>
          <p>Co-authored ‘When Normalisation Fails: BatchNorm Collapse in RF-Based Drone Classification Under Noise’, accepted for presentation at IEEE ICSC 2027 — the 11th International Conference on Signal Processing and Communication, Noida, Jan 2027.</p>
        </article>
      </section>

      <section id="about">
        <h3 className="reveal">About &amp; education</h3>
        <div className="split reveal">
          <p>I work across software and core electronics. Off the keyboard, I captain a football team, volunteered with NSS and help run events at DevComm.</p>
          <article className="card">
            <small>2023 – 2027</small><h4>Netaji Subhas University of Technology</h4>
            <p>B.Tech, ECE (AI &amp; ML) · CGPA 9.07/10</p>
            <p>Class XII, Mayo International School · 2022 · 91.8%</p>
            <p>Class X, Sun Valley International School · 2020 · 97.6%</p>
          </article>
        </div>
      </section>

      <section id="skills">
        <h3 className="reveal">Skills &amp; expertise</h3>
        {Object.entries(skills).map(([group, list]) => (
          <div key={group} className="reveal">
            <h5>{group}</h5>
            <ul className="chips">{list.map((s) => {
              const [name, icon] = s.split(":");
              return <li key={name}>{icon && <img src={"https://cdn.simpleicons.org/" + icon} alt="" width="18" height="18" />}{name}</li>;
            })}</ul>
          </div>
        ))}
      </section>

      <section id="achievements">
        <h3 className="reveal">Achievements</h3>
        <div className="grid three">{achievements.map(([t, d]) => <article key={t} className="card reveal"><h4>{t}</h4><p>{d}</p></article>)}</div>
      </section>

      <section id="contact">
        <h3 className="reveal">Get in touch</h3>
        <div className="row reveal"><a href={"mailto:" + links.email}>{links.email}</a><CopyEmail email={links.email} /></div>
        <div className="grid three">{socials.map(([n, url, Icon]) => <a key={n} className="card reveal row" href={url} {...ext}><Icon /> {n}</a>)}</div>
      </section>
    </main>
    <footer>Designed and built by Vineet Singh Chilwal</footer>
  </>);
}