import { Fragment, useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiArrowRight, FiX, FiChevronLeft, FiChevronRight, FiPlay, FiFileText,
} from 'react-icons/fi';
import { profile, research, software, brs, moreOnGithub, piston, design, skills, about, community, photoSearch, moodboard, church, myAudio, earlyWork } from './content';
import { ScalingChart, ModelsChart, CplChart, SchemaDiagram } from './components/Charts';

const TABS = [
  { id: 'about', label: 'About me' },
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'software', label: 'Software' },
  { id: 'product', label: 'Product & Marketing' },
  { id: 'design', label: 'Design', beyond: true },
  { id: 'community', label: 'Community', beyond: true },
];
const HIDDEN_TABS = [{ id: 'resumes', label: 'Resumes' }];
const charts = { scaling: ScalingChart, models: ModelsChart };

function readHash() {
  const h = window.location.hash.replace('#', '');
  return [...TABS, ...HIDDEN_TABS].some((t) => t.id === h) ? h : 'about';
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

function Sheet({ open, onClose, children, label, center = false }) {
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
        <motion.div className={`sheet-backdrop${center ? ' center' : ''}`} onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.aside
            className={`sheet${center ? ' sheet-center' : ''}`} role="dialog" aria-modal="true" aria-label={label}
            onClick={(e) => e.stopPropagation()}
            {...(center
              ? {
                  initial: { rotateY: -75, scale: 0.8, opacity: 0 },
                  animate: { rotateY: 0, scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 140, damping: 20, mass: 0.9, opacity: { duration: 0.25 } } },
                  exit: { rotateY: 60, scale: 0.85, opacity: 0, transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } },
                }
              : {
                  initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' },
                  transition: { type: 'spring', damping: 30, stiffness: 260 },
                })}
          >
            <button className="icon-btn sheet-close" onClick={onClose} aria-label="Close"><FiX /></button>
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PanelIntro({ title, text, scribble }) {
  return (
    <div className="panel-intro">
      {scribble && <p className="scribble">{scribble}</p>}
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

/* ---------- AI & Data ---------- */

const lum = (h) => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };

function CityMoodboard() {
  const [c, setC] = useState(0);
  const city = moodboard.cities[c];
  const max = Math.max(...city.themes.map((t) => t[1]));
  return (
    <section className="mb">
      <div className="mb-text">
        <p className="meta">{moodboard.meta}</p>
        <h3>{moodboard.title}</h3>
        <p>{moodboard.text}</p>
        <ol className="mb-steps">
          {moodboard.method.map((m, i) => (
            <li key={m.title}><span className="step-num">{i + 1}</span><div><strong>{m.title}</strong> {m.text}</div></li>
          ))}
        </ol>
        <Tags items={moodboard.tools} />
        <a className="text-link" href={moodboard.href} target="_blank" rel="noopener noreferrer">
          View the code on GitHub <FiArrowUpRight aria-hidden />
        </a>
      </div>
      <div className="mb-board">
        <span className="tape" aria-hidden />
        <div className="mb-tabs" role="tablist" aria-label="Choose a city">
          {moodboard.cities.map((ct, i) => (
            <button key={ct.name} role="tab" aria-selected={i === c} className={i === c ? 'on' : ''} onClick={() => setC(i)}>{ct.name}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={city.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <p className="mb-label">{city.name}’s palette</p>
            <div className="mb-palette">
              {city.palette.map((hex, i) => (
                <motion.span key={hex} style={{ background: hex, color: lum(hex) > 0.6 ? '#2b3747' : '#fff' }} title={hex} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.05 }}>
                  <em>{hex}</em>
                </motion.span>
              ))}
            </div>
            <p className="mb-label">What people photograph</p>
            <ul className="mb-themes">
              {city.themes.map(([t, n]) => (
                <li key={t}>
                  <span>{t}</span>
                  <span className="mb-bar"><motion.span initial={{ width: 0 }} animate={{ width: `${(n / max) * 100}%` }} transition={{ duration: 0.5 }} /></span>
                  <span className="mb-n">{n}</span>
                </li>
              ))}
            </ul>
            <p className="mb-mood"><strong>{city.positive}%</strong> of captions read as positive · {city.posts} posts</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function AiData() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const p = research.find((r) => r.id === open);
  const Chart = p?.chart ? charts[p.chart] : null;
  return (
    <>
      <PanelIntro
        scribble="the nerdy side"
        title="Questions I’ve answered with data"
        text="Each project starts with a real question. Open one to see how I tested it and what I found, limits included."
      />
      <div className="card-grid four">
        {research.map((r, i) => (
          <motion.button
            key={r.id} className="card project-card" onClick={() => setOpen(r.id)}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, rotate: [-1.5, 1, -0.8, 1.2][i % 4] }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4, rotate: 0 }}
          >
            <span className="tape" aria-hidden />
            <span className="stat">{r.stat}</span>
            <span className="stat-label">{r.statLabel}</span>
            <span className="card-title">{r.title}</span>
            <span className="card-sub">{r.subtitle}</span>
            <span className="card-cta">Open case <FiArrowRight aria-hidden /></span>
          </motion.button>
        ))}
      </div>
      <CityMoodboard />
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
            {p.paper && (
              <a className="text-link" href={p.paper} target="_blank" rel="noopener noreferrer">
                {p.paperLabel || 'Read the full research paper (PDF)'} <FiArrowUpRight aria-hidden />
              </a>
            )}
            {p.code && (
              <a className="text-link" href={p.code} target="_blank" rel="noopener noreferrer">
                View the code on GitHub <FiArrowUpRight aria-hidden />
              </a>
            )}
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
    <div className="video-wrap polaroid-frame">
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

function BrsWalkthrough() {
  const [i, setI] = useState(0);
  const steps = brs.walkthrough;
  const s = steps[i];
  return (
    <div className="brs-walk">
      <div className="browser">
        <div className="browser-bar" aria-hidden><span /><span /><span /></div>
        <AnimatePresence mode="wait">
          <motion.img key={s.src} src={s.src} alt={`Bug Report System: ${s.title}`} loading="lazy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
        </AnimatePresence>
      </div>
      <div className="walk-steps" role="tablist" aria-label="App walkthrough">
        {steps.map((st, n) => (
          <button key={st.title} role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => setI(n)}>
            <span>{n + 1}</span> {st.title}
          </button>
        ))}
      </div>
      <p className="walk-text">{s.text}</p>
      <div className="walk-nav">
        <button className="icon-btn" aria-label="Previous step" onClick={() => setI((i - 1 + steps.length) % steps.length)}><FiChevronLeft /></button>
        <span>{i + 1} / {steps.length}</span>
        <button className="icon-btn" aria-label="Next step" onClick={() => setI((i + 1) % steps.length)}><FiChevronRight /></button>
      </div>
    </div>
  );
}

const MA_HELP = [
  'STORE              list the store',
  'DOWNLOAD 1-4       download a range of store items',
  'DOWNLOADA <artist> download everything by an artist',
  'DOWNLOADG <genre>  download every song in a genre',
  'SONGS / BOOKS      list your library',
  'PLAYSONG <n>       play song n from your library',
  'BOOKTOC <n>        chapters of audiobook n',
  'SEARCH <title> · SEARCHA <artist> · SEARCHG <genre> · SEARCHP <text>',
  'MAKEPL <name> · ADDTOPL <name> <song n> · PRINTPL <name>',
  'SORTBYYEAR · SORTBYNAME · SORTBYLENGTH',
];

function MyAudioDemo() {
  const store = myAudio.store;
  const [lines, setLines] = useState(['MyAudio> type HELP, or tap a command below']);
  const [lib, setLib] = useState([]);
  const [pls, setPls] = useState({});
  const [cmd, setCmd] = useState('');
  const [hist, setHist] = useState([]);
  const outRef = useRef(null);
  useEffect(() => { if (outRef.current) outRef.current.scrollTop = outRef.current.scrollHeight; }, [lines]);
  const info = (c, n) => `${n}. ${c.title} (${c.year}) · ${c.type === 'SONG' ? `${c.artist} · ${c.genre} · ${c.length} min` : `${c.artist}, narrated by ${c.narrator}`}`;
  const run = (raw) => {
    const input = raw.trim();
    if (!input) return;
    const [head, ...rest] = input.split(/\s+/);
    const act = head.toUpperCase();
    const arg = rest.join(' ');
    const lc = arg.toLowerCase();
    const out = [];
    let nextLib = lib;
    const add = (items) => {
      items.forEach((c) => {
        if (nextLib.some((x) => x.id === c.id)) out.push(`${c.type === 'SONG' ? 'Song' : 'Audiobook'} ${c.title} already downloaded`);
        else { nextLib = [...nextLib, c]; out.push(`${c.type === 'SONG' ? 'SONG' : 'AUDIOBOOK'} ${c.title} added to library`); }
      });
    };
    const songs = () => nextLib.filter((c) => c.type === 'SONG');
    switch (act) {
      case 'HELP': out.push(...MA_HELP); break;
      case 'STORE': store.forEach((c, i) => out.push(info(c, i + 1))); break;
      case 'DOWNLOAD': {
        const m = arg.match(/^(\d+)(?:\s*-\s*|\s+)?(\d+)?$/);
        if (!m) { out.push('Usage: DOWNLOAD 1-4'); break; }
        const from = +m[1]; const to = +(m[2] || m[1]);
        if (from < 1 || to > store.length || from > to) { out.push(`Store index must be 1 to ${store.length}`); break; }
        add(store.slice(from - 1, to)); break;
      }
      case 'DOWNLOADA': { const hits = store.filter((c) => c.artist.toLowerCase() === lc); if (!hits.length) out.push(`No content by ${arg} in the store`); add(hits); break; }
      case 'DOWNLOADG': { const hits = store.filter((c) => c.genre && c.genre.toLowerCase() === lc); if (!hits.length) out.push(`No ${arg.toUpperCase()} songs in the store`); add(hits); break; }
      case 'SONGS': if (!songs().length) out.push('No songs yet. Try DOWNLOAD 1-4'); songs().forEach((c, i) => out.push(info(c, i + 1))); break;
      case 'BOOKS': { const b = nextLib.filter((c) => c.type === 'AUDIOBOOK'); if (!b.length) out.push('No audiobooks yet. Try DOWNLOAD 10-11'); b.forEach((c, i) => out.push(info(c, i + 1))); break; }
      case 'PLAYSONG': { const c = songs()[+arg - 1]; out.push(c ? `▶ Now playing ${c.title} by ${c.artist} (${c.length} min)` : 'Song not found'); break; }
      case 'BOOKTOC': { const c = nextLib.filter((x) => x.type === 'AUDIOBOOK')[+arg - 1]; if (!c) out.push('Audiobook not found'); else c.chapters.forEach((t, i) => out.push(`Chapter ${i + 1}. ${t}`)); break; }
      case 'SEARCH': { const i = store.findIndex((c) => c.title.toLowerCase() === lc); out.push(i < 0 ? `No matches for ${arg}` : info(store[i], i + 1)); break; }
      case 'SEARCHA': { const h = store.map((c, i) => [c, i]).filter(([c]) => c.artist.toLowerCase() === lc); if (!h.length) out.push(`No matches for ${arg}`); h.forEach(([c, i]) => out.push(info(c, i + 1))); break; }
      case 'SEARCHG': { const h = store.map((c, i) => [c, i]).filter(([c]) => c.genre && c.genre.toLowerCase() === lc); if (!h.length) out.push(`No matches for ${arg}`); h.forEach(([c, i]) => out.push(info(c, i + 1))); break; }
      case 'SEARCHP': { const h = store.map((c, i) => [c, i]).filter(([c]) => JSON.stringify(c).toLowerCase().includes(lc)); if (!lc || !h.length) out.push(`No matches for ${arg}`); else h.forEach(([c, i]) => out.push(info(c, i + 1))); break; }
      case 'SORTBYYEAR': case 'SORTBYNAME': case 'SORTBYLENGTH': {
        const key = { SORTBYYEAR: (c) => c.year, SORTBYNAME: (c) => c.title, SORTBYLENGTH: (c) => c.length }[act];
        const sorted = [...songs()].sort((x, y) => (key(x) > key(y) ? 1 : key(x) < key(y) ? -1 : 0));
        nextLib = [...sorted, ...nextLib.filter((c) => c.type !== 'SONG')];
        if (!sorted.length) out.push('No songs to sort');
        sorted.forEach((c, i) => out.push(info(c, i + 1))); break;
      }
      case 'MAKEPL': if (!arg) out.push('Usage: MAKEPL Workout'); else if (pls[lc]) out.push(`Playlist ${arg} already exists`); else { setPls({ ...pls, [lc]: { name: arg, items: [] } }); out.push(`Playlist ${arg} created`); } break;
      case 'ADDTOPL': {
        const m = arg.match(/^(.+)\s+(\d+)$/); const pl = m && pls[m[1].toLowerCase()]; const c = m && songs()[+m[2] - 1];
        if (!pl) out.push('Usage: ADDTOPL <playlist> <song n>. Make one with MAKEPL first');
        else if (!c) out.push('Song not found in your library');
        else { setPls({ ...pls, [m[1].toLowerCase()]: { ...pl, items: [...pl.items, c] } }); out.push(`${c.title} added to ${pl.name}`); }
        break;
      }
      case 'PRINTPL': { const pl = pls[lc]; if (!pl) out.push('Playlist not found'); else if (!pl.items.length) out.push(`${pl.name} is empty`); else pl.items.forEach((c, i) => out.push(info(c, i + 1))); break; }
      case 'PLAYLISTS': { const k = Object.values(pls); if (!k.length) out.push('No playlists yet'); k.forEach((p, i) => out.push(`${i + 1}. ${p.name}`)); break; }
      case 'CLEAR': setLines([]); setCmd(''); return;
      default: out.push(`Unknown command ${head}. Type HELP`);
    }
    setLib(nextLib);
    setLines((l) => [...l, `> ${input}`, ...out].slice(-200));
    setHist((h) => [...h, input]);
    setCmd('');
  };
  const quick = ['STORE', 'DOWNLOAD 1-4', 'SONGS', 'SEARCHA Alessia Cara', 'DOWNLOADG ROCK', 'SORTBYYEAR', 'PLAYSONG 1'];
  return (
    <div className="ma-demo">
      <span className="tape" aria-hidden />
      <div className="ma-term" onClick={() => document.getElementById('ma-input')?.focus()}>
        <div className="ma-bar"><span /><span /><span /><em>MyAudio · {lib.length} in library</em></div>
        <div className="ma-out" ref={outRef} aria-live="polite">
          {lines.map((l, i) => <div key={i} className={l.startsWith('> ') ? 'cmd' : ''}>{l}</div>)}
        </div>
        <form className="ma-in" onSubmit={(e) => { e.preventDefault(); run(cmd); }}>
          <span>MyAudio&gt;</span>
          <input id="ma-input" value={cmd} onChange={(e) => setCmd(e.target.value)} autoComplete="off" spellCheck="false" aria-label="Type a MyAudio command"
            onKeyDown={(e) => { if (e.key === 'ArrowUp' && hist.length) { e.preventDefault(); setCmd(hist[hist.length - 1]); } }} />
        </form>
      </div>
      <div className="ma-quick">
        {quick.map((q) => <button key={q} type="button" onClick={() => run(q)}>{q}</button>)}
      </div>
    </div>
  );
}

function PhotoSearchDemo() {
  const locs = [...new Set(photoSearch.photos.map((p) => p.location))];
  const [loc, setLoc] = useState(locs[0]);
  const years = [...new Set(photoSearch.photos.filter((p) => p.location === loc).map((p) => p.year))];
  const [year, setYear] = useState(years[0]);
  const y = years.includes(year) ? year : years[0];
  const hit = photoSearch.photos.find((p) => p.location === loc && p.year === y);
  return (
    <div className="ps-demo">
      <span className="tape" aria-hidden />
      <div className="ps-form">
        <label>Location
          <select value={loc} onChange={(e) => setLoc(e.target.value)}>
            {locs.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label>Year
          <select value={y} onChange={(e) => setYear(Number(e.target.value))}>
            {years.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
      </div>
      <AnimatePresence mode="wait">
        <motion.figure key={hit.src} className="ps-result" initial={{ opacity: 0, rotate: -3, y: 10 }} animate={{ opacity: 1, rotate: 1.5, y: 0 }} exit={{ opacity: 0, y: -6 }}>
          <img src={hit.src} alt={`${hit.subject}, ${hit.location}`} loading="lazy" />
          <figcaption>{hit.subject}, {hit.year}</figcaption>
        </motion.figure>
      </AnimatePresence>
      <pre className="ps-sql"><code>{photoSearch.sql}</code></pre>
    </div>
  );
}

function Software() {
  const [game, voiture] = software;
  return (
    <>
      <PanelIntro scribble="I like making things move" title="Things I’ve built" text="Graphics, databases and the code underneath the ideas." />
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
      <div className="brs">
        <div className="feature brs-top">
          <BrsWalkthrough />
          <div className="feature-text">
            <p className="meta">{brs.meta}</p>
            <h3>{brs.title}</h3>
            <p>{brs.text}</p>
            <Tags items={brs.tools} />
            <a className="text-link" href={brs.href} target="_blank" rel="noopener noreferrer">
              View the code on GitHub <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </div>
        <h4 className="hand-head small">how we ran it</h4>
        <ol className="brs-process">
          {brs.process.map((p, i) => (
            <motion.li key={p.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <strong>{p.title}</strong>
              <p>{p.text}</p>
              {p.img && <a href={p.img} target="_blank" rel="noopener noreferrer"><img className="brs-step-img" src={p.img} alt={p.imgAlt} loading="lazy" /></a>}
            </motion.li>
          ))}
        </ol>
      </div>
      <div className="feature">
        <PhotoSearchDemo />
        <div className="feature-text">
          <p className="meta">{photoSearch.meta}</p>
          <h3>{photoSearch.title}</h3>
          <p>{photoSearch.text}</p>
          <Tags items={photoSearch.tools} />
          <p className="hint">Give the search a try. It runs on the same data as the original.</p>
        </div>
      </div>
      <div className="feature flip">
        <MyAudioDemo />
        <div className="feature-text">
          <p className="meta">{myAudio.meta}</p>
          <h3>{myAudio.title}</h3>
          <p>{myAudio.text}</p>
          <Tags items={myAudio.tools} />
          <p className="hint">Try it: type commands, or tap one. It runs the same store as the original app. The original prompts you for each value; here you type it on one line.</p>
          <a className="text-link" href={myAudio.href} target="_blank" rel="noopener noreferrer">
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
      <PanelIntro scribble="where the data met the design" title={piston.title} text={piston.meta} />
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
        <div className="ad-stage polaroid-frame">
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

function Flipbook({ pages, title }) {
  const all = [...pages, 'blank', 'blue'];
  const leaves = [];
  for (let i = 0; i < all.length; i += 2) leaves.push([all[i], all[i + 1]]);
  const total = leaves.length;
  const [flipped, setFlipped] = useState(0);
  const [moving, setMoving] = useState(null);
  const turn = (dir) => {
    if (moving !== null) return;
    const nextVal = Math.min(Math.max(flipped + dir, 0), total);
    if (nextVal === flipped) return;
    setMoving(dir > 0 ? flipped : flipped - 1);
    setFlipped(nextVal);
  };
  useEffect(() => {
    all.slice(Math.max(0, (flipped - 2) * 2), (flipped + 3) * 2).forEach((src) => { if (src.includes('/')) { const im = new Image(); im.src = src; } });
  }, [flipped]); // eslint-disable-line react-hooks/exhaustive-deps
  const face = (src, n, near) => {
    if (src === 'blue') return <div className="page-blue" />;
    if (src === 'blank') return <div className="page-blank" />;
    if (!near) return <div className="page-blank" />;
    return <img src={src} alt={`${title}, page ${n}`} draggable="false" />;
  };
  const shift = flipped === 0 ? '-25%' : flipped === total ? '25%' : '0%';
  return (
    <div className="flipbook-wrap">
      <div className="flipbook" style={{ transform: `translateX(${shift})` }}>
        {leaves.map(([front, back], i) => {
          const isFlipped = i < flipped;
          const z = i === moving ? 100 : isFlipped ? i + 1 : total - i + 1;
          const near = Math.abs(i - flipped) <= 2;
          return (
            <motion.div
              key={i} className="leaf"
              style={{ zIndex: z }}
              initial={false}
              animate={{ rotateY: isFlipped ? -180 : 0 }}
              transition={{ duration: 0.7, ease: [0.45, 0.05, 0.35, 1] }}
              onAnimationComplete={() => setMoving((m) => (m === i ? null : m))}
              onClick={() => turn(isFlipped ? -1 : 1)}
            >
              <div className={`leaf-face front${i === 0 ? ' cover' : ''}`}>{face(front, i * 2 + 1, near)}</div>
              <div className="leaf-face back">{face(back, i * 2 + 2, near)}</div>
            </motion.div>
          );
        })}
      </div>
      <div className="gallery-nav">
        <button className="icon-btn" onClick={() => turn(-1)} disabled={flipped === 0} aria-label="Previous page"><FiChevronLeft /></button>
        <span>{flipped === 0 ? 'Cover' : flipped === total ? 'Back cover' : `Spread ${flipped} of ${total - 1}`}</span>
        <button className="icon-btn" onClick={() => turn(1)} disabled={flipped === total} aria-label="Next page"><FiChevronRight /></button>
      </div>
      <p className="hint center">Click a page to turn it</p>
    </div>
  );
}

function Church() {
  const { sample } = church;
  const [tab, setTab] = useState('attendance');
  const [grid, setGrid] = useState(sample.present);
  const toggle = (r, c) => setGrid((g) => g.map((row, i) => (i === r ? row.map((v, j) => (j === c ? 1 - v : v)) : row)));
  const t = church.tabs.find((x) => x.id === tab);
  return (
    <div className="church">
      <div className="church-head">
        <span className="tape" aria-hidden />
        <p className="community-role">{church.short}</p>
        <h3>{church.title}</h3>
        <div className="church-roles">
          {church.roles.map((r) => (
            <div key={r.role}>
              <h4>{r.role}</h4>
              <p className="meta">{r.when}</p>
              <p>{r.text}</p>
              {r.points && <ul className="role-points">{r.points.map((x) => <li key={x}>{x}</li>)}</ul>}
            </div>
          ))}
        </div>
      </div>
      <div className="church-posters">
        <h4 className="hand-head small">marketing for the church</h4>
        <div className="poster-row">
          {church.posters.map((p, i) => (
            <figure key={p.src} className="polaroid" style={{ '--tilt': `${i ? 2 : -2}deg` }}>
              <div className="poster-img"><img src={p.src} alt={p.caption} loading="lazy" /></div>
              <figcaption>{p.caption}</figcaption>
              <p className="poster-text">{p.text}</p>
            </figure>
          ))}
        </div>
      </div>
      <div className="hub">
        <h4 className="hand-head small">the class, in one spreadsheet</h4>
        <p>{church.hubIntro}</p>
        <div className="sheet-ui">
          <div className="sheet-body">
            {tab === 'attendance' && (
              <table>
                <thead><tr><th>Student</th>{sample.weeks.map((w) => <th key={w}>{w}</th>)}<th>Present</th><th>Rate</th></tr></thead>
                <tbody>
                  {sample.students.map((st, r) => {
                    const n = grid[r].reduce((a, b) => a + b, 0);
                    return (
                      <tr key={st}>
                        <td>{st}</td>
                        {grid[r].map((v, c) => (
                          <td key={c} className="cb"><input type="checkbox" checked={!!v} onChange={() => toggle(r, c)} aria-label={`${st}, ${sample.weeks[c]}`} /></td>
                        ))}
                        <td className="num">{n}</td>
                        <td className="num"><span className={n / grid[r].length < 0.7 ? 'low' : ''}>{Math.round((n / grid[r].length) * 100)}%</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
            {tab === 'info' && (
              <table>
                <thead><tr><th>Student</th><th>Birthday</th><th>Parent contact</th><th>Dietary</th></tr></thead>
                <tbody>{sample.info.map((x) => <tr key={x.name}><td>{x.name}</td><td>{x.dob}</td><td>{x.contact}</td><td>{x.diet}</td></tr>)}</tbody>
              </table>
            )}
            {tab === 'plan' && (
              <table>
                <thead><tr><th>Week</th><th>Lesson</th><th>Lead</th><th>Notes</th></tr></thead>
                <tbody>{sample.plan.map((x) => <tr key={x.week}><td>{x.week}</td><td>{x.topic}</td><td>{x.lead}</td><td>{x.note}</td></tr>)}</tbody>
              </table>
            )}
            {tab === 'points' && (
              <table>
                <thead><tr><th>Student</th><th>Points</th><th /></tr></thead>
                <tbody>{sample.students.map((st, i) => <tr key={st}><td>{st}</td><td className="num">{sample.points[i]}</td><td><span className="pts-bar" style={{ width: `${sample.points[i] * 6}px` }} /></td></tr>)}</tbody>
              </table>
            )}
          </div>
          <div className="sheet-tabs" role="tablist">
            {church.tabs.map((x) => (
              <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'on' : ''} onClick={() => setTab(x.id)}>{x.label}</button>
            ))}
          </div>
        </div>
        <p className="hub-note">{t.text}</p>
        {tab === 'attendance' && <code className="formula">=COUNTIF(B2:BA2, TRUE)  ·  =Present / 52</code>}
        <Tags items={church.skills} />
      </div>
    </div>
  );
}

function Process({ steps }) {
  return (
    <section className="process">
      <h4 className="hand-head small">how it came together</h4>
      <ol>
        {steps.map((st, i) => (
          <li key={st.title}>
            <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <strong>{st.title}</strong>
              <p>{st.text}</p>
              {st.images && (
                <div className={`process-imgs n${st.images.length}`}>
                  {st.images.map((im) => (
                    <figure key={im.src} className={im.small ? 'small' : undefined}>
                      <a href={im.src} target="_blank" rel="noopener noreferrer"><img src={im.src} alt={im.caption} loading="lazy" /></a>
                      <figcaption>{im.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Carousel({ images, title, idx, setIdx }) {
  const n = images.length;
  const go = (i) => setIdx(Math.min(Math.max(i, 0), n - 1));
  return (
    <div className="carousel">
      <div className="carousel-window">
        <motion.div
          className="carousel-track"
          animate={{ x: `${-idx * 100}%` }}
          transition={{ type: 'spring', stiffness: 260, damping: 32 }}
          drag={n > 1 ? 'x' : false} dragDirectionLock dragElastic={0.18} dragMomentum={false}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(e, { offset, velocity }) => {
            if (offset.x < -60 || velocity.x < -400) go(idx + 1);
            else if (offset.x > 60 || velocity.x > 400) go(idx - 1);
          }}
        >
          {images.map((src, i) => (
            <div className="carousel-slide" key={src}>
              <img src={src} alt={`${title}, piece ${i + 1} of ${n}`} draggable="false" />
            </div>
          ))}
        </motion.div>
        {n > 1 && idx > 0 && <button className="carousel-arrow left" onClick={() => go(idx - 1)} aria-label="Previous"><FiChevronLeft /></button>}
        {n > 1 && idx < n - 1 && <button className="carousel-arrow right" onClick={() => go(idx + 1)} aria-label="Next"><FiChevronRight /></button>}
        {n > 1 && <span className="carousel-count">{idx + 1}/{n}</span>}
      </div>
      {n > 1 && (
        <div className="carousel-dots">
          {images.map((src, i) => (
            <button key={src} className={i === idx ? 'on' : ''} onClick={() => go(i)} aria-label={`Show piece ${i + 1}`} />
          ))}
        </div>
      )}
    </div>
  );
}


function EarlyWork() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const p = earlyWork.pieces.find((x) => x.src === open);
  return (
    <section className="early">
      <h4 className="hand-head small">where it started</h4>
      <p className="early-intro">{earlyWork.intro}</p>
      <div className="filmstrip">
        <div className="film-frames">
          {earlyWork.pieces.map((x, i) => (
            <motion.button key={x.src} className="film-frame" onClick={() => setOpen(x.src)}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }} aria-label={`${x.title}, see the process`}>
              <span className="film-img"><img src={x.src} alt={x.alt} loading="lazy" /><span className="film-date">{`'${x.year.slice(2)}`}</span></span>
              <span className="film-label"><span className="film-num">{String(i + 1).padStart(2, '0')}A</span> {x.title}</span>
            </motion.button>
          ))}
        </div>
      </div>
      <div className="film-notes">
        {earlyWork.pieces.map((x) => (
          <p key={x.src}><strong>{x.title}.</strong> {x.text} <button className="text-link inline" onClick={() => setOpen(x.src)}>See the process <FiArrowRight aria-hidden /></button></p>
        ))}
      </div>
      <Sheet open={!!p} onClose={close} label={p?.title} center>
        {p && (
          <article className="detail">
            <p className="meta">High school graphic design · {p.year}</p>
            <h3>{p.title}</h3>
            <figure className="chart"><img src={p.src} alt={p.alt} /></figure>
            <Process steps={p.process} />
          </article>
        )}
      </Sheet>
    </section>
  );
}

function Design() {
  const [open, setOpen] = useState(null);
  const [idx, setIdx] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const close = useCallback(() => setOpen(null), []);
  const d = open === null ? null : design[open];
  const mainIdx = design.map((p, i) => i).filter((i) => !design[i].more);
  const moreIdx = design.map((p, i) => i).filter((i) => design[i].more);
  const show = (i) => {
    design[i].images.forEach((src) => { const im = new Image(); im.src = src; });
    setOpen(i); setIdx(0);
  };
  const move = useCallback((step) => d && setIdx((x) => Math.min(Math.max(x + step, 0), d.images.length - 1)), [d]);
  useEffect(() => {
    if (!d) return;
    const k = (e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [d, move]);
  return (
    <>
      <PanelIntro scribble="the creative side" title="Selected design work" text="Brand systems, illustration, editorial covers and an accessible ebook. Click any piece to see the full set, plus the moodboards, sketches and drafts behind it." />
      <div className="design-grid">
        {mainIdx.map((i, k) => { const p = design[i]; return (
          <motion.button
            key={p.title} className={`design-tile t${k}`} onClick={() => show(i)}
            initial={{ opacity: 0, y: 16, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: [-2, 2.5, -1.5, 3, -3, 1.5][k % 6], transition: { delay: (k % 6) * 0.06, type: 'spring', stiffness: 180, damping: 22 } }}
            whileHover={{ rotate: 0, y: -6, scale: 1.03, zIndex: 2, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="tape" aria-hidden />
            <span className="tile-img"><img src={p.cover || p.images[0]} alt="" loading="lazy" /></span>
            <span className="tile-title">{p.title}</span>
            <span className="tile-meta">{p.meta}{p.images.length > 1 ? ` · ${p.images.length} pieces` : ''}</span>
          </motion.button>
        ); })}
      </div>
      {showMore && (
      <div className="design-grid more-grid" id="more-design">
        {moreIdx.map((i, k) => { const p = design[i]; return (
          <motion.button
            key={p.title} className={`design-tile t${k}`} onClick={() => show(i)}
            initial={{ opacity: 0, y: 16, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: [-2, 2.5, -1.5, 3, -3, 1.5][k % 6], transition: { delay: (k % 6) * 0.06, type: 'spring', stiffness: 180, damping: 22 } }}
            whileHover={{ rotate: 0, y: -6, scale: 1.03, zIndex: 2, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="tape" aria-hidden />
            <span className="tile-img"><img src={p.cover || p.images[0]} alt="" loading="lazy" /></span>
            <span className="tile-title">{p.title}</span>
            <span className="tile-meta">{p.meta}{p.images.length > 1 ? ` · ${p.images.length} pieces` : ''}</span>
          </motion.button>
        ); })}
      </div>
      )}
      <div className="more-toggle"><button className="btn small ghost" aria-expanded={showMore} aria-controls="more-design" onClick={() => setShowMore((v) => !v)}>{showMore ? 'Show less' : `More design work (${moreIdx.length})`}</button></div>
      <Sheet open={!!d} onClose={close} label={d?.title} center>
        {d && (
          <article className="detail">
            <p className="meta">{d.meta}</p>
            <h3>{d.title}</h3>
            {d.video ? (
              <figure className="chart video-figure"><video src={d.video} poster={d.images[0]} controls playsInline preload="none" aria-label={`${d.title}, animated video`} /></figure>
            ) : d.book ? <Flipbook pages={d.book} title={d.title} /> : (
            <Carousel images={d.images} title={d.title} idx={idx} setIdx={setIdx} />
            )}
            <p>{d.text}</p>
            {d.code && (
              <>
                <h4>{d.codeLabel}</h4>
                <pre className="code"><code>{d.code}</code></pre>
              </>
            )}
            {d.process && <Process steps={d.process} />}
          </article>
        )}
      </Sheet>
      <EarlyWork />
    </>
  );
}

/* ---------- About (home) ---------- */

function Polaroid({ src, caption, tilt = -3, children, className = '' }) {
  return (
    <figure className={`polaroid ${className}`} style={{ '--tilt': `${tilt}deg` }}>
      <span className="tape" aria-hidden />
      <div className="polaroid-img">{src ? <img src={src} alt={caption} /> : children}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Community() {
  return (
    <>
      <div className="community-split">
        <PanelIntro scribble="where I give back" title="My community" text="Outside of school and work, I teach Sunday school, ran a summer camp group, design for my church and help lead a student association. It’s where a lot of my organising, teaching and design happens." />
        <div className="community-photos">
          <figure className="snap tilt-l">
            <span className="tape" aria-hidden />
            <img src="work/community-team.jpg" alt="Four of us smiling together at a church event" loading="lazy" />
            <figcaption>the girls, always</figcaption>
          </figure>
          <figure className="snap tilt-r">
            <span className="tape" aria-hidden />
            <img src="work/community-hangout.jpg" alt="A group of us relaxing in a library room after an event" loading="lazy" />
            <figcaption>snacks + good company</figcaption>
          </figure>
        </div>
      </div>
      <section className="home-block">
        <h2 className="hand-head">student leadership</h2>
        <div className="community">
          <div className="community-main">
            <span className="tape" aria-hidden />
            <p className="community-role">{community.role}</p>
            <h3>{community.title}</h3>
            <ul className="community-events">
              {community.events.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>
          <div className="community-stat">
            <span className="big-num">{community.reach}</span>
            <span>{community.reachLabel}</span>
          </div>
        </div>
      </section>
      <section className="home-block">
        <h2 className="hand-head">my church</h2>
        <Church />
      </section>
    </>
  );
}

const INK = '#3f5269';
const line = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
const thin = { ...line, strokeWidth: 1.6, opacity: 0.55 };

function DoorIcon({ id }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-hidden="true" shapeRendering="geometricPrecision" fill="none">
      <defs>
        <linearGradient id="door-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4ebf2" />
          <stop offset="1" stopColor="#d3deea" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#door-bg)" />
      <circle cx="100" cy="100" r="62" fill="#fff" opacity="0.7" />
      <circle cx="100" cy="100" r="74" {...thin} />
      {id === 'ai-data' && (
        <g>
          <line x1="64" y1="128" x2="136" y2="128" {...line} />
          <rect x="70" y="104" width="12" height="24" fill="#fff" {...line} />
          <rect x="90" y="88" width="12" height="40" fill="#fff" {...line} />
          <rect x="110" y="96" width="12" height="32" fill="#fff" {...line} />
          <path d="M70 84 L96 70 L112 78 L134 62" {...line} />
          <circle cx="134" cy="62" r="3.5" fill={INK} />
          <circle cx="96" cy="70" r="3" fill={INK} />
        </g>
      )}
      {id === 'software' && (
        <g>
          <rect x="58" y="66" width="84" height="64" rx="6" fill="#fff" {...line} />
          <line x1="58" y1="80" x2="142" y2="80" {...line} />
          <circle cx="67" cy="73" r="1.8" fill={INK} /><circle cx="74" cy="73" r="1.8" fill={INK} /><circle cx="81" cy="73" r="1.8" fill={INK} />
          <path d="M88 94 L78 105 L88 116 M112 94 L122 105 L112 116 M104 90 L96 120" {...line} />
        </g>
      )}
      {id === 'product' && (
        <g>
          <path d="M82 112 L88 136 L100 136 L96 117" fill="#fff" {...line} />
          <path d="M72 88 L118 68 Q122 66 122 71 L122 129 Q122 134 118 132 L72 112 Z" fill="#fff" {...line} />
          <rect x="60" y="88" width="12" height="24" rx="3" fill="#fff" {...line} />
          <path d="M134 88 Q141 100 134 112" {...line} />
          <path d="M145 80 Q156 100 145 120" {...line} />
        </g>
      )}
      {id === 'design' && (
        <g>
          <path d="M100 58 L132 112 L68 112 Z" fill="#fff" {...line} />
          <path d="M100 58 L100 112" {...line} strokeWidth="2" />
          <path d="M100 58 L84 112" {...line} strokeWidth="1.6" opacity="0.6" />
          <path d="M50 112 L150 112 L132 136 L68 136 Z" fill="#fff" {...line} />
          <path d="M50 112 L76 124 L68 136 M150 112 L124 124 L132 136 M76 124 L124 124" {...line} strokeWidth="2" />
          <path d="M44 148 Q58 142 72 148 T100 148 T128 148 T156 148" {...line} strokeWidth="2" opacity="0.6" />
        </g>
      )}
      {id === 'community' && (
        <g>
          <circle cx="66" cy="103" r="8" fill="#fff" {...line} />
          <path d="M53 134 V128 Q53 118 66 118 Q79 118 79 128 V134" {...line} />
          <circle cx="134" cy="103" r="8" fill="#fff" {...line} />
          <path d="M121 134 V128 Q121 118 134 118 Q147 118 147 128 V134" {...line} />
          <circle cx="100" cy="88" r="12" fill="#fff" {...line} />
          <path d="M84 134 V123 Q84 108 100 108 Q116 108 116 123 V134" {...line} />
          <path d="M100 66 C92 59 86 54 90 49 C93 45 98 47 100 51 C102 47 107 45 110 49 C114 54 108 59 100 66 Z" fill="#fff" {...line} strokeWidth="2.6" />
        </g>
      )}
    </svg>
  );
}

const DOORS = [
  { id: 'ai-data', label: 'AI & Data', note: 'nosy questions, nerdy answers', tilt: -4, chart: true },
  { id: 'software', label: 'Software', note: 'bugs squashed, apps shipped', tilt: 3, src: 'work/carnival-game-poster.jpg' },
  { id: 'product', label: 'Product & Marketing', note: 'my startup era', tilt: -2, src: 'work/piston-three-mistakes.jpg' },
  { id: 'design', label: 'Design', note: 'pixels, paper & way too many fonts', tilt: 4, src: 'work/tritons-truck.jpg' },
  { id: 'community', label: 'Community', note: 'where my heart lives', tilt: -3, src: 'work/church/fall-fair.jpg' },
];

const NOTE_TILT = [-1, 1.2, 0.8, -1.4];

const PICKS = [
  { tab: 'ai-data', palette: ['#1e1f24', '#5a575c', '#9f9193', '#c1c2c5', '#b63f2f', '#3c83ae'], kicker: 'AI engineering · Full-stack web app', title: 'City moodboards', hook: 'Turned 733 Instagram images into living moodboards for five cities, using CLIP for scene labels, k-means for colour and TextBlob for caption sentiment.' },
  { tab: 'ai-data', bars: [{ n: '1 node', h: 100 }, { n: '4 nodes', h: 60 }, { n: '8 nodes', h: 75 }], kicker: 'Data science · Distributed systems', title: 'When more machines stop helping', hook: 'Benchmarked a tweet recommender on 57,763 tweets across 1 to 8 nodes. Cosine similarity ran 5x faster than K-means, and K-means got slower past 4 nodes.' },
  { tab: 'ai-data', img: 'work/segmentation-chart.jpg', kicker: 'Machine learning · Business analytics', title: 'Customer segmentation', hook: 'Grouped 440 wholesale clients into 3 segments with K-Means, then mined Apriori rules (92% confidence, lift 1.85) to recommend product bundles.' },
];

function About({ go }) {
  const [group, setGroup] = useState(skills[0].group);
  return (
    <>
      <section className="home-hero">
        <motion.div className={`hero-photo n${Math.max(profile.photos.length, 1)}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
          {profile.photos.length === 0 ? (
            <Polaroid caption="hi, it’s me!" tilt={-4} className="stack s0">
              <div className="photo-placeholder"><span>CY</span></div>
            </Polaroid>
          ) : (
            profile.photos.map((ph, i) => (
              <Polaroid key={ph.src} src={ph.src} caption={ph.caption} tilt={[-3, 3, -2][i]} className={`stack s${i}`} />
            ))
          )}
        </motion.div>
        <div className="hero-copy">
          <motion.p className="scribble" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>hello there,</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            I’m Carole, a computer science grad who builds AI and data projects people can actually use.
          </motion.h1>
          <motion.p className="what-i-do" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            I build and compare machine learning models, dig into messy data, and turn the results into clear decisions. I’m looking for AI engineering and data roles.
          </motion.p>
          <div className="hero-actions">
            <a className="btn primary" href={`mailto:${profile.email}`}><FiMail aria-hidden /> Email me</a>
            <button className="btn" onClick={() => { go('resumes'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><FiFileText aria-hidden /> My resumes</button>
          </div>
          <div className="about-text">
            {about.intro.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="notes">
            {about.facts.map((f, i) => (
              <motion.div key={f.k} className={`note-card n${i}`} initial={{ opacity: 0, y: 10, rotate: NOTE_TILT[i % 4] }} animate={{ opacity: 1, y: 0, rotate: NOTE_TILT[i % 4] }} transition={{ delay: 0.35 + i * 0.08 }} whileHover={{ rotate: 0, y: -3 }}>
                <span className="note-k">{f.k}</span>
                <span className="note-v">{f.v}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-block start-here">
        <h2 className="hand-head">start here</h2>
        <p className="doors-intro">Short on time? These three show my AI and data work best.</p>
        <div className="picks">
          {PICKS.map((k, i) => (
            <motion.button key={k.title} className="pick" onClick={() => { go(k.tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }}>
              <span className="pick-img">
                {k.palette ? (
                  <span className="pick-palette">{k.palette.map((c) => <span key={c} style={{ background: c }} />)}</span>
                ) : k.bars ? (
                  <span className="pick-bars" aria-hidden>{k.bars.map((b) => <span key={b.n} style={{ height: `${b.h}%` }}><em>{b.n}</em></span>)}</span>
                ) : <img src={k.img} alt="" loading="lazy" />}
              </span>
              <span className="pick-body">
                <span className="pick-kicker">{k.kicker}</span>
                <span className="pick-title">{k.title}</span>
                <span className="pick-hook">{k.hook}</span>
                <span className="pick-cta">See it <FiArrowRight aria-hidden /></span>
              </span>
            </motion.button>
          ))}
        </div>
      </section>


      <section className="home-block">
        <h2 className="hand-head">the path so far</h2>
        <ol className="timeline">
          {about.timeline.map((t, i) => (
            <motion.li key={t.what} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <span className="when">{t.when}</span>
              <span className="what">{t.what}</span>
              <span className="detail-line">{t.detail}</span>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="home-block">
        <h2 className="hand-head">my toolbox</h2>
        <div className="toolbox-tabs" role="tablist" aria-label="Skill groups">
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
      </section>

      <section className="home-block doors-block">
        <h2 className="hand-head">see what I do</h2>
        <p className="doors-intro">Pick a photo to open that side of my work.</p>
        <div className="doors">
          {DOORS.map((d, i) => (
            <motion.button
              key={d.id} className="door" onClick={() => { go(d.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              initial={{ opacity: 0, y: 24, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: d.tilt }} viewport={{ once: true }}
              whileHover={{ rotate: 0, y: -6, scale: 1.03 }} transition={{ delay: i * 0.08 }}
            >
              <span className="tape" aria-hidden />
              <span className="door-img"><DoorIcon id={d.id} /></span>
              <span className="door-label">{d.label}</span>
              <span className="door-note"><span>{d.note}</span><FiArrowRight className="door-arrow" aria-hidden /></span>
            </motion.button>
          ))}
        </div>
      </section>
    </>
  );
}

function Resumes() {
  return (
    <>
      <PanelIntro scribble="the paperwork" title="Resumes" text="Three versions, each tuned for a different kind of role. Click one to open the PDF." />
      <div className="resumes">
        {profile.resumes.map((r, i) => (
          <motion.a key={r.href} className="resume-card" href={r.href} target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -5 }}>
            <span className="resume-thumb"><img src={r.img} alt={`Preview of the ${r.label} resume`} loading="lazy" /></span>
            <span className="resume-body">
              <span className="pick-kicker">Best for</span>
              <span className="resume-best">{r.best}</span>
              <span className="pick-title">{r.label}</span>
              <span className="pick-hook">Highlights {r.note}.</span>
              <span className="pick-cta">Open PDF <FiArrowUpRight aria-hidden /></span>
            </span>
          </motion.a>
        ))}
      </div>
    </>
  );
}

const PANELS = { resumes: Resumes, 'ai-data': AiData, software: Software, product: Product, design: Design, community: Community, about: About };

/* ---------- page ---------- */

function ContactLinks() {
  return (
    <div className="contact-links">
      {profile.email && <a className="btn primary" href={`mailto:${profile.email}`}><FiMail aria-hidden /> {profile.email}</a>}
      <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden /> LinkedIn</a>
      <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden /> GitHub</a>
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
          <a href="#about" className="wordmark" onClick={(e) => { e.preventDefault(); go('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            Carole Youssef
          </a>
          <div className="topbar-links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
            <button className={`btn small ghost${tab === 'resumes' ? ' on' : ''}`} onClick={() => { go('resumes'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><FiFileText aria-hidden /> Resumes</button>
            <a href="#contact" className="btn small" onClick={toContact}>Contact</a>
          </div>
        </div>
      </header>

      <main>
        <nav className="switcher-bar" aria-label="Choose an area">
          <div className="wrap">
            <div className="switcher" role="tablist">
              {TABS.map((t, i) => (
                <Fragment key={t.id}>
                {t.beyond && !TABS[i - 1].beyond && <span className="switcher-sep" aria-hidden>Beyond code</span>}
                <button role="tab" aria-selected={tab === t.id} aria-controls="panel" className={tab === t.id ? 'on' : ''} onClick={() => go(t.id)}>
                  {tab === t.id && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="lbl">{t.label}</span>
                </button>
                </Fragment>
              ))}
            </div>
          </div>
        </nav>

        <section id="panel" className="wrap panel" role="tabpanel" aria-label={[...TABS, ...HIDDEN_TABS].find((t) => t.id === tab).label}>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <Panel go={go} />
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="wrap footer-inner">
          <h2>Let’s talk.</h2>
          <p>Want to collaborate, grab a coffee or just say hi? I’d love to hear from you.</p>
          <ContactLinks />
          <p className="small">© {new Date().getFullYear()} Carole Youssef</p>
        </div>
      </footer>
    </MotionConfig>
  );
}
