import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiArrowRight, FiX, FiChevronLeft, FiChevronRight, FiPlay,
} from 'react-icons/fi';
import { profile, research, software, moreOnGithub, piston, design, skills, about } from './content';
import { ScalingChart, ModelsChart, CplChart, SchemaDiagram } from './components/Charts';

const TABS = [
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'software', label: 'Software' },
  { id: 'product', label: 'Product & Marketing' },
  { id: 'design', label: 'Design' },
  { id: 'about', label: 'About me' },
];
const charts = { scaling: ScalingChart, models: ModelsChart };

function readHash() {
  const h = window.location.hash.replace('#', '');
  return TABS.some((t) => t.id === h) ? h : 'ai-data';
}

function useHashTab() {
  const [tab, setTab] = useState(readHash);
  useEffect(() => {
    const on = () => setTab(readHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = useCallback((id) => {
    try { history.replaceState(null, '', `#${id}`); } catch { /* sandboxed preview */ }
    setTab(id);
  }, []);
  return [tab, go];
}

/* ---------- shared bits ---------- */

function Tags({ items }) {
  return <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Sheet({ open, onClose, children, label }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="sheet-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.aside
            className="sheet" role="dialog" aria-modal="true" aria-label={label}
            onClick={(e) => e.stopPropagation()}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 260 }}
          >
            <button className="icon-btn sheet-close" onClick={onClose} aria-label="Close"><FiX /></button>
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PanelIntro({ title, text }) {
  return (
    <div className="panel-intro">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

/* ---------- AI & Data ---------- */

function AiData() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const p = research.find((r) => r.id === open);
  const Chart = p?.chart ? charts[p.chart] : null;
  return (
    <>
      <PanelIntro
        title="Questions I’ve answered with data"
        text="Each project starts with a real question. Open one to see how I tested it and what I found, limits included."
      />
      <div className="card-grid three">
        {research.map((r, i) => (
          <motion.button
            key={r.id} className="card project-card" onClick={() => setOpen(r.id)}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
          >
            <span className="stat">{r.stat}</span>
            <span className="stat-label">{r.statLabel}</span>
            <span className="card-title">{r.title}</span>
            <span className="card-sub">{r.subtitle}</span>
            <span className="card-cta">Open case <FiArrowRight aria-hidden /></span>
          </motion.button>
        ))}
      </div>
      <Sheet open={!!p} onClose={close} label={p?.subtitle}>
        {p && (
          <article className="detail">
            <p className="meta">{p.meta}</p>
            <h3>{p.title}</h3>
            <p className="detail-sub">{p.subtitle}</p>
            {Chart ? <Chart /> : (
              <figure className="chart"><img src={p.image} alt={p.imageAlt} /><figcaption>{p.imageAlt}.</figcaption></figure>
            )}
            <h4>The question</h4><p>{p.question}</p>
            <h4>How I tested it</h4><p>{p.method}</p>
            <h4>What I found</h4>
            <ul className="findings">{p.findings.map((f) => <li key={f}>{f}</li>)}</ul>
            <Tags items={p.tools} />
          </article>
        )}
      </Sheet>
    </>
  );
}

/* ---------- Software ---------- */

function GameVideo({ p }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="video-wrap">
      {playing ? (
        <video src={p.video} poster={p.poster} controls autoPlay muted playsInline aria-label="Gameplay recording of the 3D carnival game" />
      ) : (
        <button className="video-poster" onClick={() => setPlaying(true)} aria-label="Play the gameplay video">
          <img src={p.poster} alt="" />
          <span className="play"><FiPlay aria-hidden /> Watch it play</span>
        </button>
      )}
    </div>
  );
}

function Software() {
  const [game, voiture] = software;
  return (
    <>
      <PanelIntro title="Things I’ve built" text="Graphics, databases and the code underneath the ideas." />
      <div className="feature">
        <GameVideo p={game} />
        <div className="feature-text">
          <p className="meta">{game.meta}</p>
          <h3>{game.title}</h3>
          <p>{game.text}</p>
          <Tags items={game.tools} />
        </div>
      </div>
      <div className="feature flip">
        <SchemaDiagram />
        <div className="feature-text">
          <p className="meta">{voiture.meta}</p>
          <h3>{voiture.title}</h3>
          <p>{voiture.text}</p>
          <Tags items={voiture.tools} />
          <a className="text-link" href={voiture.href} target="_blank" rel="noopener noreferrer">
            View the code on GitHub <FiArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
      <div className="card-grid two">
        {moreOnGithub.map((m) => (
          <a className="card more-card" key={m.title} href={m.href} target="_blank" rel="noopener noreferrer">
            <span className="card-title small">{m.title} <FiArrowUpRight aria-hidden /></span>
            <span className="card-sub">{m.text}</span>
          </a>
        ))}
      </div>
    </>
  );
}

/* ---------- Product & Marketing ---------- */

const STEPS = [
  { id: 'found', label: 'What I found' },
  { id: 'did', label: 'What I did' },
  { id: 'happened', label: 'What happened' },
];

function Product() {
  const [step, setStep] = useState('found');
  const [ad, setAd] = useState(0);
  const lists = { found: piston.found, did: piston.did };
  return (
    <>
      <PanelIntro title={piston.title} text={piston.meta} />
      <div className="kpis">
        {[
          ['$3.9K', 'past ad spend analysed'],
          ['$21 vs $42', 'cost per lead, best ads vs average'],
          ['49%', 'of ad clicks ever reached the page'],
          ['13+', 'new ads designed in the new brand'],
        ].map(([n, l], i) => (
          <motion.div key={l} className="kpi" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <span className="kpi-n">{n}</span>
            <span className="kpi-l">{l}</span>
          </motion.div>
        ))}
      </div>
      <div className="feature top">
        <div className="feature-text">
          <h4>The situation</h4>
          <p>{piston.context}</p>
          <div className="stepper" role="tablist" aria-label="Case study steps">
            {STEPS.map((s) => (
              <button key={s.id} role="tab" aria-selected={step === s.id} className={step === s.id ? 'on' : ''} onClick={() => setStep(s.id)}>
                {s.label}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              {step === 'happened' ? <p>{piston.outcome}</p> : (
                <ul className="findings">{lists[step].map((f) => <li key={f}>{f}</li>)}</ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <CplChart data={piston.cpl} average={piston.average} />
      </div>
      <div className="ad-viewer">
        <div className="ad-stage">
          <AnimatePresence mode="wait">
            <motion.img key={ad} src={piston.images[ad].src} alt={piston.images[ad].alt}
              initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
          </AnimatePresence>
        </div>
        <div className="ad-side">
          <h4>The ads</h4>
          <p className="ad-caption">{piston.images[ad].alt}</p>
          <div className="thumbs">
            {piston.images.map((im, i) => (
              <button key={im.src} className={i === ad ? 'on' : ''} onClick={() => setAd(i)} aria-label={`Show ad: ${im.alt}`}>
                <img src={im.src} alt="" />
              </button>
            ))}
          </div>
          <p className="note">{piston.note}</p>
        </div>
      </div>
    </>
  );
}

/* ---------- Design ---------- */

function Design() {
  const [open, setOpen] = useState(null);
  const [idx, setIdx] = useState(0);
  const close = useCallback(() => setOpen(null), []);
  const d = open === null ? null : design[open];
  const show = (i) => { setOpen(i); setIdx(0); };
  const move = useCallback((dir) => d && setIdx((x) => (x + dir + d.images.length) % d.images.length), [d]);
  useEffect(() => {
    if (!d) return;
    const k = (e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [d, move]);
  return (
    <>
      <PanelIntro title="Selected design work" text="Brand systems, illustration, editorial covers and an accessible ebook. Click any piece to see the full set." />
      <div className="design-grid">
        {design.map((p, i) => (
          <motion.button
            key={p.title} className={`design-tile t${i}`} onClick={() => show(i)}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
          >
            <img src={p.cover || p.images[0]} alt="" loading="lazy" />
            <span className="tile-info">
              <span className="tile-title">{p.title}</span>
              <span className="tile-meta">{p.meta}{p.images.length > 1 ? ` · ${p.images.length} pieces` : ''}</span>
            </span>
          </motion.button>
        ))}
      </div>
      <Sheet open={!!d} onClose={close} label={d?.title}>
        {d && (
          <article className="detail">
            <p className="meta">{d.meta}</p>
            <h3>{d.title}</h3>
            <div className="gallery">
              <AnimatePresence mode="wait">
                <motion.img key={d.images[idx]} src={d.images[idx]} alt={`${d.title}, piece ${idx + 1} of ${d.images.length}`}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} />
              </AnimatePresence>
              {d.images.length > 1 && (
                <div className="gallery-nav">
                  <button className="icon-btn" onClick={() => move(-1)} aria-label="Previous"><FiChevronLeft /></button>
                  <span>{idx + 1} / {d.images.length}</span>
                  <button className="icon-btn" onClick={() => move(1)} aria-label="Next"><FiChevronRight /></button>
                </div>
              )}
            </div>
            <p>{d.text}</p>
            {d.code && (
              <>
                <h4>{d.codeLabel}</h4>
                <pre className="code"><code>{d.code}</code></pre>
              </>
            )}
          </article>
        )}
      </Sheet>
    </>
  );
}

/* ---------- About ---------- */

function About() {
  const [group, setGroup] = useState(skills[0].group);
  return (
    <>
      <div className="about">
        <div className="about-text">
          <h2>Logic and creativity, on purpose.</h2>
          {about.intro.map((t) => <p key={t}>{t}</p>)}
        </div>
        <dl className="facts">
          {about.facts.map((f) => (
            <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
          ))}
        </dl>
      </div>

      <h3 className="sub-head">The path so far</h3>
      <ol className="timeline">
        {about.timeline.map((t, i) => (
          <motion.li key={t.what} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <span className="when">{t.when}</span>
            <span className="what">{t.what}</span>
            <span className="detail-line">{t.detail}</span>
          </motion.li>
        ))}
      </ol>

      <h3 className="sub-head">Toolbox</h3>
      <div className="stepper" role="tablist" aria-label="Skill groups">
        {skills.map((s) => (
          <button key={s.group} role="tab" aria-selected={group === s.group} className={group === s.group ? 'on' : ''} onClick={() => setGroup(s.group)}>
            {s.group}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.ul key={group} className="tags big" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {skills.find((s) => s.group === group).items.map((t, i) => (
            <motion.li key={t} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>{t}</motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </>
  );
}

const PANELS = { 'ai-data': AiData, software: Software, product: Product, design: Design, about: About };

/* ---------- page ---------- */

function ContactLinks() {
  return (
    <div className="contact-links">
      {profile.email && <a className="btn primary" href={`mailto:${profile.email}`}><FiMail aria-hidden /> {profile.email}</a>}
      <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden /> LinkedIn</a>
      <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden /> GitHub</a>
      {profile.resume && <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>}
    </div>
  );
}

export default function App() {
  const [tab, go] = useHashTab();
  const Panel = PANELS[tab];
  const toContact = (e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); };
  return (
    <MotionConfig reducedMotion="user">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#ai-data" className="wordmark" onClick={(e) => { e.preventDefault(); go('ai-data'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            Carole Youssef
          </a>
          <div className="topbar-links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href="#contact" className="btn small" onClick={toContact}>Contact</a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero wrap">
          <motion.p className="hello" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Hi, I’m Carole.</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            I find the answer in the data, then design how people see it.
          </motion.h1>
          <motion.p className="lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            Computer science graduate working across AI and data research, software, product and visual design.
            Based in Toronto, relocating to Dubai.
          </motion.p>
        </section>

        <nav className="switcher-bar" aria-label="Choose an area">
          <div className="wrap">
            <div className="switcher" role="tablist">
              {TABS.map((t) => (
                <button key={t.id} role="tab" aria-selected={tab === t.id} aria-controls="panel" className={tab === t.id ? 'on' : ''} onClick={() => go(t.id)}>
                  {tab === t.id && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="lbl">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>

        <section id="panel" className="wrap panel" role="tabpanel" aria-label={TABS.find((t) => t.id === tab).label}>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <Panel />
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="wrap footer-inner">
          <h2>Let’s talk.</h2>
          <p>Open to data and AI research, product design and data science roles in Dubai and the UAE, and to conversations in Canada.</p>
          <ContactLinks />
          <p className="small">© {new Date().getFullYear()} Carole Youssef</p>
        </div>
      </footer>
    </MotionConfig>
  );
}
