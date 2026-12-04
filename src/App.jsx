import { useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { profile, research, moreOnGithub, piston, build, design, skills } from './content';
import { ScalingChart, ModelsChart, CplChart } from './components/Charts';

const charts = { scaling: ScalingChart, models: ModelsChart };

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="wordmark">Carole Youssef</a>
        <nav aria-label="Main">
          <a href="#research">Research</a>
          <a href="#case-study">Case study</a>
          <a href="#design">Design</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function ContactButtons({ inverted }) {
  const cls = inverted ? 'btn btn-light' : 'btn btn-outline';
  return (
    <div className="btn-row">
      {profile.email && (
        <a className={inverted ? 'btn btn-light' : 'btn btn-primary'} href={`mailto:${profile.email}`}>
          <FiMail aria-hidden /> Email me
        </a>
      )}
      <a className={cls} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        <FiLinkedin aria-hidden /> LinkedIn
      </a>
      <a className={cls} href={profile.github} target="_blank" rel="noopener noreferrer">
        <FiGithub aria-hidden /> GitHub
      </a>
      {profile.resume && (
        <a className={cls} href={profile.resume} target="_blank" rel="noopener noreferrer">
          <FiFileText aria-hidden /> Resume
        </a>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <p className="eyebrow">Data & AI research · Product design · Visual design</p>
        <h1>
          I find the answer in the <span className="cool">data</span>,<br />
          then <span className="warm">design</span> how people see it.
        </h1>
        <p className="lede">
          I’m Carole, a computer science graduate from Toronto Metropolitan University. I benchmark recommender systems,
          compare ML models, dig into ad funnels to find what’s actually working, and then design the brand and visuals
          around it. Based in Toronto, relocating to Dubai.
        </p>
        <div className="btn-row">
          <a className="btn btn-primary" href="#research">See my research</a>
          <a className="btn btn-outline" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, intro }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Research() {
  return (
    <section className="section" id="research">
      <div className="container">
        <SectionHead
          kicker="01 · Research & data"
          title="Questions I’ve answered with data"
          intro="Each project starts with a real question, explains how I tested it, and says what I found, including the limits."
        />
        <div className="research-list">
          {research.map((p, i) => {
            const Chart = p.chart ? charts[p.chart] : null;
            return (
              <article className={`research-item ${i % 2 ? 'flip' : ''}`} key={p.id}>
                <div className="research-text">
                  <p className="meta">{p.meta}</p>
                  <h3>{p.title}</h3>
                  <p className="subtitle">{p.subtitle}</p>
                  <h4>The question</h4>
                  <p>{p.question}</p>
                  <h4>How I tested it</h4>
                  <p>{p.method}</p>
                  <h4>What I found</h4>
                  <ul className="findings">
                    {p.findings.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Tags items={p.tools} />
                </div>
                <div className="research-visual">
                  {Chart ? (
                    <Chart />
                  ) : (
                    <figure className="chart">
                      <img src={p.image} alt={p.imageAlt} loading="lazy" />
                      <figcaption>{p.imageAlt}.</figcaption>
                    </figure>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="more">
          <h3>More on GitHub</h3>
          <div className="more-grid">
            {moreOnGithub.map((m) => (
              <a className="more-card" key={m.title} href={m.href} target="_blank" rel="noopener noreferrer">
                <span className="more-title">
                  {m.title} <FiArrowUpRight aria-hidden />
                </span>
                <span>{m.text}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudy() {
  return (
    <section className="section dark" id="case-study">
      <div className="container">
        <SectionHead kicker="02 · Product & growth case study" title={piston.title} />
        <p className="meta on-dark">{piston.meta}</p>

        <div className="case-grid">
          <div>
            <h4>The situation</h4>
            <p>{piston.context}</p>
            <h4>What I found in the data</h4>
            <ul className="findings">
              {piston.found.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div className="chart-card">
            <CplChart data={piston.cpl} average={piston.average} />
          </div>
        </div>

        <div className="case-grid">
          <div>
            <h4>What I did</h4>
            <ul className="findings">
              {piston.did.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>What happened</h4>
            <p>{piston.outcome}</p>
          </div>
        </div>

        <div className="ad-grid">
          {piston.images.map((img) => (
            <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
          ))}
        </div>
        <p className="note on-dark">{piston.note}</p>
      </div>
    </section>
  );
}

function Build() {
  return (
    <section className="section" id="build">
      <div className="container">
        <SectionHead kicker="03 · Things I’ve built" title={build.title} />
        <div className="case-grid">
          <div>
            <p className="meta">{build.meta}</p>
            <p>{build.text}</p>
            <Tags items={build.tools} />
          </div>
          <video
            className="video"
            src={build.video}
            poster={build.poster}
            controls
            muted
            playsInline
            preload="none"
            aria-label="Gameplay recording of the 3D carnival shooting game"
          />
        </div>
      </div>
    </section>
  );
}

function Lightbox({ src, onClose }) {
  if (!src) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged image" onClick={onClose}>
      <img src={src} alt="" />
      <button className="lightbox-close" onClick={onClose} aria-label="Close">×</button>
    </div>
  );
}

function Design() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section tinted" id="design">
      <div className="container">
        <SectionHead
          kicker="04 · Visual & graphic design"
          title="Brand, campaign and editorial work"
          intro="Concept pieces made for brands I don’t work with are labelled as concept work."
        />
        <div className="design-grid">
          {design.map((d) => (
            <article className={`design-card ${d.wide ? 'wide' : ''} ${d.contain ? 'contain' : ''}`} key={d.title}>
              <div className={`design-images n${d.images.length}`}>
                {d.images.map((src) => (
                  <button key={src} className="img-btn" onClick={() => setOpen(src)} aria-label={`Enlarge ${d.title}`}>
                    <img src={src} alt={d.title} loading="lazy" />
                  </button>
                ))}
              </div>
              <div className="design-text">
                <h3>{d.title}</h3>
                <p className="meta">{d.meta}</p>
                <p>{d.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Lightbox src={open} onClose={() => setOpen(null)} />
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div>
          <SectionHead kicker="05 · About" title="Logic and creativity, on purpose" />
          <p>
            I studied computer science because I like finding real answers, and I kept designing because I like making
            those answers land with people. The work I enjoy most sits between the two: digging into data to find what
            actually works, then shaping the product, brand or story around it.
          </p>
          <p>
            I’m looking for roles in data and AI research, product design and data science, ideally at creative tech,
            media and gaming companies in Dubai and the UAE.
          </p>
        </div>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <h4>{s.group}</h4>
              <Tags items={s.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-inner">
        <h2>Let’s talk</h2>
        <p>
          Open to data and AI research, product design and data science roles in Dubai and the UAE, and to
          conversations in Canada.
        </p>
        <ContactButtons inverted />
        <p className="small">© {new Date().getFullYear()} Carole Youssef</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#research">Skip to work</a>
      <Header />
      <main>
        <Hero />
        <Research />
        <CaseStudy />
        <Build />
        <Design />
        <About />
      </main>
      <Footer />
    </>
  );
}
