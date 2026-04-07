import { startTransition, useEffect, useRef, useState } from 'react';
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import jupiterPhoto from './assets/planets/jupiter.jpg';
import neptunePhoto from './assets/planets/neptune.jpg';
import saturnPhoto from './assets/planets/saturn.jpg';
import {
  contactChannels,
  contactIntro,
  constructResearchNotes,
  heroMetrics,
  labObservations,
  labSignals,
  manifestCards,
  nasaResearchNotes,
  navRoutes,
  profilePrinciples,
  profileStats,
  routeHighlights,
  swissResearchNotes,
  workFeature,
  workflowSteps,
  workPosters,
  workProcess,
} from './siteData';

const STORAGE_KEY = 'personal-webpage-theme';
const ORBIT_PATHS = {
  one: 'M 160 310 a 220 132 -14 1 1 440 0 a 220 132 -14 1 1 -440 0',
  two: 'M 250 310 a 130 88 10 1 1 260 0 a 130 88 10 1 1 -260 0',
  three: 'M 105 310 a 275 180 -8 1 1 550 0 a 275 180 -8 1 1 -550 0',
};

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);

  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function useSnapNavigation(ref) {
  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return undefined;
    }

    let wheelTotal = 0;
    let resetTimer;
    let unlockTimer;
    let locked = false;

    const getPanels = () => Array.from(node.querySelectorAll('[data-snap-panel="true"]'));

    const getCurrentIndex = () => {
      if (!getPanels().length) {
        return 0;
      }

      return Math.round(node.scrollTop / Math.max(node.clientHeight, 1));
    };

    const snapToIndex = (nextIndex) => {
      const panels = getPanels();
      const boundedIndex = Math.max(0, Math.min(panels.length - 1, nextIndex));

      if (!panels[boundedIndex]) {
        return;
      }

      locked = true;
      node.scrollTo({
        top: boundedIndex * node.clientHeight,
        behavior: 'auto',
      });

      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => {
        locked = false;
      }, 220);
    };

    const onWheel = (event) => {
      if (event.ctrlKey) {
        return;
      }

      if (locked) {
        event.preventDefault();
        return;
      }

      wheelTotal += event.deltaY;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        wheelTotal = 0;
      }, 120);

      if (Math.abs(wheelTotal) < 110) {
        return;
      }

      event.preventDefault();
      const direction = wheelTotal > 0 ? 1 : -1;
      wheelTotal = 0;
      snapToIndex(getCurrentIndex() + direction);
    };

    const onKeyDown = (event) => {
      const nextKeys = ['PageDown', 'ArrowDown', ' '];
      const previousKeys = ['PageUp', 'ArrowUp'];

      if (nextKeys.includes(event.key)) {
        event.preventDefault();
        snapToIndex(getCurrentIndex() + 1);
      } else if (previousKeys.includes(event.key)) {
        event.preventDefault();
        snapToIndex(getCurrentIndex() - 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        snapToIndex(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        snapToIndex(getPanels().length - 1);
      }
    };

    const onResize = () => {
      node.scrollTo({
        top: getCurrentIndex() * node.clientHeight,
        behavior: 'auto',
      });
    };

    node.addEventListener('wheel', onWheel, { passive: false });
    node.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.clearTimeout(resetTimer);
      window.clearTimeout(unlockTimer);
      node.removeEventListener('wheel', onWheel);
      node.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [ref]);
}

function SnapDeck({ children, className = '' }) {
  const ref = useRef(null);

  useSnapNavigation(ref);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className={`snap-deck ${className}`.trim()} ref={ref} tabIndex={0}>
      {children}
    </div>
  );
}

function ShapeGlyph({ shape, tone }) {
  return (
    <div className={`shape-glyph shape-glyph--${shape} shape-glyph--${tone}`} aria-hidden="true">
      <span className="shape-glyph__mark" />
      <span className="shape-glyph__orbit" />
    </div>
  );
}

function StripedDisc({ className = '' }) {
  return (
    <div className={`striped-disc ${className}`.trim()} aria-hidden="true">
      <span className="striped-disc__divider" />
      <span className="striped-disc__face" />
    </div>
  );
}

function LabModeToggle({ mode, onChange }) {
  return (
    <div className="lab-mode-toggle">
      <button
        className={`lab-mode-toggle__button${mode === 'legible' ? ' lab-mode-toggle__button--active' : ''}`}
        onClick={() => onChange('legible')}
        type="button"
      >
        Legible
      </button>
      <button
        className={`lab-mode-toggle__button${mode === 'cinematic' ? ' lab-mode-toggle__button--active' : ''}`}
        onClick={() => onChange('cinematic')}
        type="button"
      >
        Cinematic
      </button>
    </div>
  );
}

function OrbitDiagram({ compact = false }) {
  return (
    <div className={`orbit-diagram${compact ? ' orbit-diagram--compact' : ''}`} aria-hidden="true">
      <div className="orbit-diagram__dotfield" />
      <div className="orbit-diagram__axis orbit-diagram__axis--horizontal" />
      <div className="orbit-diagram__axis orbit-diagram__axis--vertical" />
      <div className="orbit-diagram__vector orbit-diagram__vector--one" />
      <div className="orbit-diagram__vector orbit-diagram__vector--two" />
      <svg className="orbit-diagram__svg" viewBox="0 0 760 620">
        <path className="orbit-diagram__orbit-path orbit-diagram__orbit-path--one" d={ORBIT_PATHS.one} />
        <path className="orbit-diagram__orbit-path orbit-diagram__orbit-path--two" d={ORBIT_PATHS.two} />
        <path className="orbit-diagram__orbit-path orbit-diagram__orbit-path--three" d={ORBIT_PATHS.three} />

        <g className="orbit-diagram__body orbit-diagram__body--one">
          <circle className="orbit-diagram__planet-light orbit-diagram__planet-light--ringed" cx="0" cy="0" r="18" />
          <ellipse className="orbit-diagram__planet-light-ring" cx="0" cy="0" rx="30" ry="11" />
          <image className="orbit-diagram__planet-dark orbit-diagram__planet-dark--saturn" height="64" href={saturnPhoto} width="64" x="-32" y="-32" />
          <animateMotion dur="18s" path={ORBIT_PATHS.one} repeatCount="indefinite" />
        </g>

        <g className="orbit-diagram__body orbit-diagram__body--two">
          <circle className="orbit-diagram__planet-light orbit-diagram__planet-light--blue" cx="0" cy="0" r="11" />
          <image className="orbit-diagram__planet-dark orbit-diagram__planet-dark--neptune" height="38" href={neptunePhoto} width="38" x="-19" y="-19" />
          <animateMotion dur="11s" path={ORBIT_PATHS.two} repeatCount="indefinite" />
        </g>

        <g className="orbit-diagram__body orbit-diagram__body--three">
          <circle className="orbit-diagram__planet-light orbit-diagram__planet-light--gold" cx="0" cy="0" r="9" />
          <image className="orbit-diagram__planet-dark orbit-diagram__planet-dark--jupiter" height="34" href={jupiterPhoto} width="34" x="-17" y="-17" />
          <animateMotion dur="26s" path={ORBIT_PATHS.three} repeatCount="indefinite" />
        </g>

        <circle className="orbit-diagram__sun-core" cx="380" cy="310" r="52" />
        <circle className="orbit-diagram__sun-halo orbit-diagram__sun-halo--inner" cx="380" cy="310" r="73" />
        <circle className="orbit-diagram__sun-halo orbit-diagram__sun-halo--outer" cx="380" cy="310" r="91" />
        <text className="orbit-diagram__sun-text" textAnchor="middle" x="380" y="316">
          K / S
        </text>

        <circle className="orbit-diagram__probe" cx="645" cy="238" r="5" />
      </svg>

      <span className="orbit-diagram__callout orbit-diagram__callout--top">transfer orbit</span>
      <span className="orbit-diagram__callout orbit-diagram__callout--left">primary body</span>
      <span className="orbit-diagram__callout orbit-diagram__callout--bottom">outer marker</span>
    </div>
  );
}

function WorkCoverPoster() {
  return (
    <div className="work-cover-poster" aria-hidden="true">
      <div className="work-cover-poster__masthead">
        <div className="work-cover-poster__fineprint">
          <span>Mission cover / dominant event / restrained palette</span>
          <p>SHAT and Project-04 references both hinge on one oversized industrial centerpiece crossing a calm field.</p>
        </div>

        <div className="work-cover-poster__stamp">
          <strong>Project - 02</strong>
          <StripedDisc />
        </div>
      </div>

      <div className="work-cover-poster__dossier">
        <div className="artifact-folder artifact-folder--back">
          <span className="artifact-folder__num">02</span>
        </div>
        <div className="artifact-folder artifact-folder--front">
          <span className="artifact-folder__tag">Case-study dossier</span>
          <strong className="artifact-folder__title">
            Kim Seunghyun
            <br />
            Mission Cover
          </strong>
          <div className="artifact-folder__lines">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="artifact-cassette">
          <span className="artifact-cassette__label" />
          <span className="artifact-cassette__reel" />
          <span className="artifact-cassette__reel" />
        </div>
      </div>

      <div className="work-cover-poster__band">
        <div className="work-cover-poster__band-accent" />
        <div className="work-cover-poster__band-lines" />
        <div className="work-cover-poster__band-bars">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="work-cover-poster__assembly">
        <div className="work-cover-poster__halo" />
        <div className="work-cover-poster__disc" />
        <div className="work-cover-poster__disc-core" />
        <div className="work-cover-poster__stem" />
      </div>

      <div className="work-cover-poster__word">W.O.R.K.</div>

      <div className="work-cover-poster__chip">
        <span>R/P</span>
        <small>Research poster</small>
      </div>

      <div className="poster-stripe" />

      <div className="work-cover-poster__footer">
        <div className="work-cover-poster__badge">
          <span className="work-cover-poster__badge-mark">
            <span />
          </span>
          <small>Kim Seunghyun / work index</small>
        </div>
        <div className="work-cover-poster__microcopy" />
        <div className="work-cover-poster__dots">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

function ProjectAtlas() {
  return (
    <div className="project-atlas">
      <article className="project-atlas__hero">
        <p className="project-atlas__eyebrow">Poster family / asymmetrical spread</p>
        <h3>One large field carries the emotion. The case-study entries orbit around it as smaller stations.</h3>
        <p>
          The Galleria and Swiss references both avoid equal-weight boxes. They let a main poster event
          dominate, then use the remaining space for concise metadata.
        </p>
        <div className="project-atlas__graphic">
          <span className="project-atlas__graphic-disc" />
          <span className="project-atlas__graphic-line project-atlas__graphic-line--one" />
          <span className="project-atlas__graphic-line project-atlas__graphic-line--two" />
        </div>
      </article>

      <div className="project-atlas__list">
        {workPosters.map((item) => (
          <article className={`atlas-entry atlas-entry--${item.accent}`} key={item.number}>
            <header className="atlas-entry__header">
              <span>{item.number}</span>
              <p>{item.category}</p>
            </header>
            <h4>{item.title}</h4>
            <p>{item.summary}</p>
            <small>{item.note}</small>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProcessBlueprint() {
  return (
    <div className="process-blueprint">
      <div className="process-blueprint__ruler" aria-hidden="true">
        <span>0000</span>
        <span>2500</span>
        <span>5000</span>
      </div>

      <div className="process-blueprint__rows">
        {workProcess.map((item, index) => (
          <article className="process-blueprint__row" key={item.title}>
            <span>0{index + 1}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="process-blueprint__note">
        Apollo-era documentation works because the argument order is visible before the reader starts.
      </p>
    </div>
  );
}

function VoidTarget({ mode }) {
  return (
    <div className={`void-target void-target--${mode}`} aria-hidden="true">
      <div className="void-target__field" />
      <div className="void-target__scanline" />
      <div className="void-target__planet" />
      <div className="void-target__target" />
      <div className="void-target__morse">- .... .. -. -.- / - .... . -. / -... ..- .. .-.. -..</div>
      <div className="void-target__code">03 / DEEP SPACE / SIGNAL ROUTE</div>
      <div className="void-target__stack">
        <span>THINK</span>
        <span>THEN</span>
        <span className="void-target__stack-accent">BUILD.</span>
      </div>
      <div className="void-target__whisper">some signals stay visible only after the noise drops away</div>
    </div>
  );
}

function TelemetryBoard() {
  return (
    <div className="telemetry-board">
      <div className="telemetry-board__head">
        <span>Telemetry deck</span>
        <strong>03B</strong>
      </div>

      <div className="telemetry-board__screen" aria-hidden="true">
        <div className="telemetry-board__grid" />
        <div className="telemetry-board__curve telemetry-board__curve--one" />
        <div className="telemetry-board__curve telemetry-board__curve--two" />
        <div className="telemetry-board__curve telemetry-board__curve--three" />
        <div className="telemetry-board__bars">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="telemetry-board__scan" />
      </div>

      <div className="telemetry-board__readouts">
        {labSignals.map((item) => (
          <article className="telemetry-readout" key={item.title}>
            <div className="telemetry-readout__top">
              <p>{item.title}</p>
              <span>{item.value}</span>
            </div>
            <div className="telemetry-readout__bar">
              <span style={{ width: item.value }} />
            </div>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function SourceArchive() {
  return (
    <div className="source-archive">
      <div className="source-archive__header">
        <div className="source-archive__seal">
          <div className="source-archive__seal-ring" />
        </div>
        <div className="source-archive__intro">
          <p className="project-atlas__eyebrow">Observed across the inspiration set</p>
          <h3>The references repeat a small vocabulary of moves, then scale those moves hard.</h3>
        </div>
      </div>

      <div className="source-archive__notes">
        {labObservations.map((item) => (
          <article className="source-note" key={item.title}>
            <span>{item.title}</span>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="poster-stripe poster-stripe--faint" />
    </div>
  );
}

function TrajectoryDiagram() {
  return (
    <div className="trajectory-diagram" aria-hidden="true">
      <div className="trajectory-diagram__scale" />
      <div className="trajectory-diagram__curve trajectory-diagram__curve--one" />
      <div className="trajectory-diagram__curve trajectory-diagram__curve--two" />
      <div className="trajectory-diagram__curve trajectory-diagram__curve--three" />
      <div className="trajectory-diagram__target" />
      <div className="trajectory-diagram__marker trajectory-diagram__marker--left">0000</div>
      <div className="trajectory-diagram__marker trajectory-diagram__marker--top">5000 m</div>
      <div className="trajectory-diagram__marker trajectory-diagram__marker--right">lift-off</div>
    </div>
  );
}

function PanelRail({ code, label, instruction }) {
  return (
    <aside className="panel-rail">
      <div>
        <p className="panel-rail__code">{code}</p>
        <p className="panel-rail__label">{label}</p>
      </div>
      <p className="panel-rail__instruction">{instruction}</p>
    </aside>
  );
}

function NoteList({ items }) {
  return (
    <ul className="note-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function HomePage() {
  return (
    <SnapDeck className="snap-deck--index">
      <section className="snap-panel snap-panel--hero" data-snap-panel="true">
        <PanelRail code="00A" instruction="Pull for Swiss layout" label="Thesis" />
        <div className="panel-copy panel-copy--hero">
          <p className="doc-stamp">Document 00 / Personal Index / Mission Graphics Rebuild</p>
          <p className="eyebrow">
            Mid-century retro-futurism
            <span className="eyebrow__dot" />
            Research-led rebuild
          </p>
          <h1 className="display-lockup">
            Kim
            <br />
            Seunghyun
            <span>front-end systems / interface research / visual direction</span>
          </h1>
          <p className="panel-body panel-body--hero">
            A routed personal index rebuilt as a sequence of quieter poster statements rather than one continuous content wall.
          </p>
          <div className="metrics-strip">
            {heroMetrics.map((item) => (
              <div className="metrics-strip__item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="panel-visual panel-visual--hero">
          <OrbitDiagram />
          <div className="caption-row">
            <span>planetary orbit</span>
            <span>snap panels</span>
            <span>restricted palette</span>
          </div>
        </div>
      </section>

      <section className="snap-panel snap-panel--swiss" data-snap-panel="true">
        <PanelRail code="00B" instruction="Pull for geometric assembly" label="Swiss Style" />
        <div className="panel-copy">
          <p className="panel-kicker">Research translation</p>
          <h2 className="panel-title">
            Swiss layout means asymmetry, modular spacing, and enough air for the headline to
            breathe.
          </h2>
          <p className="panel-body">
            The page now uses negative space as structure. Type sits flush-left, the large gesture
            happens once, and the supporting information is allowed to stay smaller and calmer.
          </p>
          <NoteList items={swissResearchNotes} />
        </div>
        <div className="panel-visual panel-visual--swiss">
          <div className="swiss-composition">
            <div className="swiss-composition__circle" />
            <div className="swiss-composition__line swiss-composition__line--one" />
            <div className="swiss-composition__line swiss-composition__line--two" />
            <div className="swiss-composition__line swiss-composition__line--three" />
            <div className="swiss-composition__text">
              <span>grid</span>
              <span>type</span>
              <span>air</span>
            </div>
          </div>
        </div>
      </section>

      <section className="snap-panel snap-panel--construct" data-snap-panel="true">
        <PanelRail code="00C" instruction="Pull for NASA / Apollo" label="Bauhaus + Constructivism" />
        <div className="panel-copy">
          <p className="panel-kicker">Research translation</p>
          <h2 className="panel-title">
            Bauhaus and Constructivism push the design toward assembly, function, and industrial
            clarity.
          </h2>
          <p className="panel-body">
            Instead of decorative widgets, the page builds meaning from circles, squares, triangles,
            rulers, labels, and long geometric relationships. The graphic system should feel
            engineered, not embellished.
          </p>
          <NoteList items={constructResearchNotes} />
        </div>
        <div className="panel-visual panel-visual--construct">
          <div className="shape-field">
            {manifestCards.map((item) => (
              <article className="shape-card" key={item.title}>
                <ShapeGlyph shape={item.shape} tone={item.tone} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="snap-panel snap-panel--nasa" data-snap-panel="true">
        <PanelRail code="00D" instruction="Use the tabs to change route" label="NASA + Apollo" />
        <div className="panel-copy">
          <p className="panel-kicker">Research translation</p>
          <h2 className="panel-title">
            NASA and Apollo references add launch energy, document logic, and maximum graphic impact
            without clutter.
          </h2>
          <p className="panel-body">
            This is where the site becomes more than abstract modernism. The labels, trajectory
            bands, stripes, and long horizontal structures all come from mission-control graphics and
            NASA-era document systems.
          </p>
          <NoteList items={nasaResearchNotes} />
        </div>
        <div className="panel-visual panel-visual--nasa">
          <TrajectoryDiagram />
          <div className="route-poster-grid">
            {routeHighlights.map((item) => (
              <NavLink className={`route-poster route-poster--${item.accent}`} key={item.route} to={item.route}>
                <span>{item.number}</span>
                <strong>{item.title}</strong>
                <p>{item.summary}</p>
              </NavLink>
            ))}
          </div>
        </div>
      </section>
    </SnapDeck>
  );
}

function ProfilePage() {
  return (
    <SnapDeck className="snap-deck--profile">
      <section className="snap-panel snap-panel--profile" data-snap-panel="true">
        <PanelRail code="01A" instruction="Pull for profile principles" label="Dossier" />
        <div className="panel-copy">
          <p className="panel-kicker">Personal page as document</p>
          <h2 className="panel-title">
            A profile page can feel like a mission dossier instead of a default personal card.
          </h2>
          <p className="panel-body">
            The research direction works best when the personal material is framed as a deliberate
            record: one strong portrait gesture, controlled metadata, and enough room for the reader
            to understand who is behind the system.
          </p>
          <div className="metrics-strip metrics-strip--profile">
            {profileStats.map((item) => (
              <div className="metrics-strip__item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="panel-visual panel-visual--profile">
          <div className="portrait-assembly" aria-hidden="true">
            <div className="portrait-assembly__halo" />
            <div className="portrait-assembly__head" />
            <div className="portrait-assembly__shoulder" />
            <div className="portrait-assembly__bar" />
          </div>
        </div>
      </section>

      <section className="snap-panel snap-panel--principles" data-snap-panel="true">
        <PanelRail code="01B" instruction="Pull for workflow" label="Application" />
        <div className="panel-copy">
          <p className="panel-kicker">Research applied to identity</p>
          <h2 className="panel-title">
            The page uses the research to frame identity with more discipline and less noise.
          </h2>
        </div>
        <div className="panel-visual panel-visual--principles">
          <div className="principle-stack">
            {profilePrinciples.map((item, index) => (
              <article className="principle-poster" key={item.title}>
                <span className="principle-poster__index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="snap-panel snap-panel--workflow" data-snap-panel="true">
        <PanelRail code="01C" instruction="Use the tabs to change route" label="Workflow" />
        <div className="panel-copy">
          <p className="panel-kicker">Launch sequence</p>
          <h2 className="panel-title">My working method reads best as a visible sequence, not a hidden process.</h2>
        </div>
        <div className="panel-visual panel-visual--workflow">
          <div className="workflow-list">
            {workflowSteps.map((item) => (
              <div className="workflow-list__row" key={item.step}>
                <span>{item.step}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SnapDeck>
  );
}

function WorkPage() {
  return (
    <SnapDeck className="snap-deck--work">
      <section className="snap-panel snap-panel--work-cover" data-snap-panel="true">
        <PanelRail code="02A" instruction="Pull for project posters" label="Case-study logic" />
        <div className="panel-copy">
          <p className="panel-kicker">Research applied to work</p>
          <h2 className="panel-title">{workFeature.title}</h2>
          <p className="panel-body">{workFeature.summary}</p>
          <NoteList items={workFeature.bullets} />
        </div>
        <div className="panel-visual panel-visual--work-cover">
          <WorkCoverPoster />
        </div>
      </section>

      <section className="snap-panel snap-panel--work-atlas" data-snap-panel="true">
        <PanelRail code="02B" instruction="Pull for process" label="Project statements" />
        <div className="panel-copy">
          <p className="panel-kicker">Poster pages</p>
          <h2 className="panel-title">
            Work reads better when one object dominates and the supporting notes stay peripheral.
          </h2>
        </div>
        <div className="panel-visual panel-visual--work-atlas">
          <ProjectAtlas />
        </div>
      </section>

      <section className="snap-panel snap-panel--work-blueprint" data-snap-panel="true">
        <PanelRail code="02C" instruction="Use the tabs to change route" label="Process framing" />
        <div className="panel-copy">
          <p className="panel-kicker">Story structure</p>
          <h2 className="panel-title">
            Case studies stay clearer when the reader can see the order of the argument immediately.
          </h2>
        </div>
        <div className="panel-visual panel-visual--work-blueprint">
          <ProcessBlueprint />
        </div>
      </section>
    </SnapDeck>
  );
}

function LabPage() {
  const [labMode, setLabMode] = useState('legible');

  return (
    <SnapDeck className={`snap-deck--lab snap-deck--dark snap-deck--lab-${labMode}`}>
      <section className="snap-panel snap-panel--lab-target" data-snap-panel="true">
        <PanelRail code="03A" instruction="Pull for telemetry" label="Deep-space mode" />
        <div className="panel-copy">
          <p className="panel-kicker">Dark route as separate atmosphere</p>
          <h2 className="panel-title panel-title--wide">
            Dark mode should feel like distance, not just inverted beige.
          </h2>
          <p className="panel-body">
            The darker references work when most of the frame becomes quiet and one bright signal carries the page.
          </p>
          <LabModeToggle mode={labMode} onChange={setLabMode} />
        </div>
        <div className="panel-visual panel-visual--lab-target">
          <VoidTarget mode={labMode} />
        </div>
      </section>

      <section className="snap-panel snap-panel--lab-telemetry" data-snap-panel="true">
        <PanelRail code="03B" instruction="Pull for source notes" label="Telemetry" />
        <div className="panel-copy">
          <p className="panel-kicker">Motion research</p>
          <h2 className="panel-title">
            Animation works best here when it behaves like telemetry, orbit, or scan movement.
          </h2>
        </div>
        <div className="panel-visual panel-visual--lab-telemetry">
          <TelemetryBoard />
        </div>
      </section>

      <section className="snap-panel snap-panel--lab-archive" data-snap-panel="true">
        <PanelRail code="03C" instruction="Use the tabs to change route" label="Source notes" />
        <div className="panel-copy">
          <p className="panel-kicker">Local inspirations reviewed again</p>
          <h2 className="panel-title">
            The reference set repeats a small number of strong moves. The site now follows those
            moves more closely.
          </h2>
        </div>
        <div className="panel-visual panel-visual--lab-archive">
          <SourceArchive />
        </div>
      </section>
    </SnapDeck>
  );
}

function ContactPage() {
  return (
    <SnapDeck className="snap-deck--contact">
      <section className="snap-panel snap-panel--contact-hero" data-snap-panel="true">
        <PanelRail code="04A" instruction="Pull for contact channels" label="Open channel" />
        <div className="panel-copy">
          <p className="panel-kicker">Final statement</p>
          <h2 className="panel-title">{contactIntro.title}</h2>
          <p className="panel-body">{contactIntro.text}</p>
          <a className="cta-button" href="mailto:hello@example.com">
            Start a conversation
          </a>
        </div>
        <div className="panel-visual panel-visual--contact-hero">
          <div className="contact-patch" aria-hidden="true">
            <div className="contact-patch__outer" />
            <div className="contact-patch__inner" />
            <span>04</span>
          </div>
        </div>
      </section>

      <section className="snap-panel snap-panel--contact-grid" data-snap-panel="true">
        <PanelRail code="04B" instruction="End of route" label="Channels" />
        <div className="panel-copy">
          <p className="panel-kicker">Contact index</p>
          <h2 className="panel-title">
            The last panel stays direct: clear channels, clear labels, and no extra friction.
          </h2>
        </div>
        <div className="panel-visual panel-visual--contact-grid">
          <div className="channel-grid">
            {contactChannels.map((channel) => (
              <a className="channel-card" href={channel.href} key={channel.label}>
                <span>{channel.label}</span>
                <strong>{channel.value}</strong>
                <p>{channel.note}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SnapDeck>
  );
}

function Shell({ theme, onToggleTheme }) {
  const location = useLocation();
  const route = navRoutes.find((item) => item.path === location.pathname) ?? navRoutes[0];

  useEffect(() => {
    document.title = `${route.label} | Kim Seunghyun`;
  }, [route]);

  return (
    <div className="app-shell">
      <div className="site-backdrop" aria-hidden="true" />

      <header className="site-header">
        <NavLink className="brand" to="/">
          <span className="brand__mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="brand__copy">
            <strong>Kim Seunghyun</strong>
            <small>Personal Index / Snap Edition</small>
          </span>
        </NavLink>

        <nav aria-label="Primary" className="site-tabs">
          {navRoutes.map((item) => (
            <NavLink
              className={({ isActive }) => `site-tab${isActive ? ' site-tab--active' : ''}`}
              key={item.path}
              to={item.path}
            >
              <span className="site-tab__code">{item.code}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <div className="header-status">
            <span className="header-status__label">Current route</span>
            <strong>
              {route.code} / {route.brief}
            </strong>
          </div>

          <button className="theme-toggle" onClick={onToggleTheme} type="button">
            <span className="theme-toggle__track">
              <span className="theme-toggle__thumb" />
            </span>
            <span className="theme-toggle__label">{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
          </button>
        </div>
      </header>

      <main className="site-main">
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<ProfilePage />} path="/profile" />
          <Route element={<WorkPage />} path="/work" />
          <Route element={<LabPage />} path="/lab" />
          <Route element={<ContactPage />} path="/contact" />
          <Route element={<HomePage />} path="*" />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  function handleToggleTheme() {
    startTransition(() => {
      setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
    });
  }

  return (
    <HashRouter>
      <Shell onToggleTheme={handleToggleTheme} theme={theme} />
    </HashRouter>
  );
}
