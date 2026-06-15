import { useEffect, useState } from 'react';
import { DotField, HalftoneSVG } from './components/Halftone';
import Deck from './components/Deck';

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-mark">
          <span className="nav-dot" />
          <span>Affective Ruptures</span>
        </a>
        <div className="nav-links">
          <a href="#argument">Argument</a>
          <a href="#manifesto">Manifesto</a>
          <a href="#ruptures">Ruptures</a>
          <a href="#inventory">Inventory</a>
          <a href="#deck">Deck</a>
          <a href="#credits">Credits</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" data-screen-label="hero">
      <div className="hero-canvas">
        <DotField gap={26} baseR={1.15} maxLen={15} radius={250} />
      </div>
      <div className="hero-meta-top">
        <div>
          <span className="kicker">A Project Dossier</span>
        </div>
        <div className="hero-meta-right">
          <span>Sıla Kara</span>
          <span className="dot-sep">·</span>
          <span>MDEF 2025—26</span>
          <span className="dot-sep">·</span>
          <span>Barcelona</span>
        </div>
      </div>
      <div className="hero-title-wrap">
        <h1 className="hero-title">
          <span className="line">Affective</span>
          <span className="line">
            <em>Ruptures</em>
          </span>
        </h1>
        <p className="hero-sub">
          Reclaiming joy <span className="amp">&</span> the body&apos;s intelligence in spaces designed for compliance.
        </p>
      </div>
      <div className="hero-meta-bottom">
        <span>Move your cursor</span>
        <span className="hero-arrow">↓</span>
      </div>
    </section>
  );
}

function Argument() {
  return (
    <section className="section argument" id="argument" data-screen-label="argument">
      <div className="section-head">
        <span className="num">01</span>
        <span className="lbl">The Argument</span>
      </div>
      <div className="argument-grid">
        <h2 className="big-statement">
          Public space <br />
          is not <em>neutral</em>.
        </h2>
        <div className="argument-body">
          <p>
            It is an <strong>affective infrastructure</strong> that governs bodily behaviour through surveillance,
            spatial design, and the internalised norms of who belongs, how movement should look, and what counts as
            appropriate presence.
          </p>
          <p>
            Within this system, joy that is unproductive, unscripted, and collective becomes a form of disobedience —{' '}
            <em>not because joy is inherently radical</em>, but because the conditions that make joy impossible are the
            same conditions that make compliance possible.
          </p>
          <div className="pull">
            <HalftoneSVG pattern="warmth" width={240} height={240} cell={11} maxR={4.5} color="#8E8BFF" />
            <p className="pull-text">
              This project investigates the conditions under which bodily joy can emerge in spaces designed to prevent
              it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="section manifesto" id="manifesto" data-screen-label="manifesto">
      <div className="section-head">
        <span className="num">02</span>
        <span className="lbl">A Manifesto for Joy as Disobedience</span>
      </div>
      <div className="manifesto-inner">
        <h2 className="manifesto-headline">
          Joy is <span className="strike">not</span> supposed <br className="brk" />
          to be a reward.
        </h2>
        <div className="manifesto-block">
          <p>
            It is not what happens after you finish, after you comply, after you make yourself small enough to fit.
          </p>
          <p>Joy is not the feeling you are permitted to have in designated spaces at designated times.</p>
          <p>Joy is not content. Joy is not productivity. Joy is not your weekend.</p>
        </div>

        <h3 className="manifesto-sub">
          Joy is a <em>political act</em> in a world which limits bodies to fit in.
        </h3>
        <div className="manifesto-block">
          <p>That is why joy is managed, scheduled, monetised, and surveilled.</p>
          <p>That is why you feel ashamed when it arrives uninvited.</p>
          <p>That is why your body tightens in public space before it has even done anything wrong.</p>
        </div>

        <div className="manifesto-art">
          <HalftoneSVG pattern="sound" width={520} height={260} cell={10} maxR={4} color="#C9C7FA" />
        </div>
      </div>
    </section>
  );
}

const RUPTURES = [
  {
    n: '01',
    title: 'Warmth',
    pattern: 'warmth',
    body: 'Heat rising at the sternum, the chest, the face. The body softens before it decides to — a signal of safety, care, and proximity, arriving uninvited.',
  },
  {
    n: '02',
    title: 'Surprise',
    pattern: 'sound',
    body: 'The body meets something it did not anticipate and opens rather than closes. A break in the script. The held breath, then the release.',
  },
  {
    n: '03',
    title: 'Shame',
    pattern: 'eye',
    body: 'The flush of being seen. It arrives at the very threshold of joy and says: not here, not like that, not you. Not the enemy — the compass. It marks where a norm lives.',
  },
  {
    n: '04',
    title: 'Sweat',
    pattern: 'sweat',
    body: 'The involuntary response. Dampness as honesty — the proof of effort, exposure, aliveness. The body betraying its own composure.',
  },
  {
    n: '05',
    title: 'Contraction',
    pattern: 'contraction',
    body: 'The tightening, the pulling inward, the bracing — the body making itself small to fit. To stay with it is to ask: what is it protecting, and whose protection is this?',
  },
];

function RuptureCard({ t }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={`rup ${expanded ? 'on' : ''}`}
      onClick={() => setExpanded((e) => !e)}
      data-screen-label={`rupture-${t.n}`}
    >
      <div className="rup-illo">
        <HalftoneSVG
          pattern={t.pattern}
          width={300}
          height={240}
          cell={11}
          maxR={4.4}
          color={expanded ? '#8E8BFF' : '#C9C7FA'}
        />
      </div>
      <div className="rup-meta">
        <span className="rup-num">{t.n}</span>
        <span className="rup-name">{t.title}</span>
        <span className="rup-cue">{expanded ? '–' : '+'}</span>
      </div>
      <div className="rup-body">
        <div>
          <p>{t.body}</p>
        </div>
      </div>
    </article>
  );
}

function Ruptures() {
  return (
    <section className="section ruptures" id="ruptures" data-screen-label="ruptures">
      <div className="section-head">
        <span className="num">03</span>
        <span className="lbl">The Practice</span>
      </div>
      <div className="ruptures-intro">
        <h2 className="big-statement">
          Five ways the <br />
          <em>rupture</em> arrived.
        </h2>
        <p className="lede">
          I have been generating sensations through sensory wearables to create ruptures. Throughout the practice, these
          ruptures presented themselves in five recurring ways. Triggered by an external object, they produced something
          deeply personal and internal — vulnerable, and essential in a world that tells us to be efficient and
          productive before we are allowed to feel joy.
        </p>
        <p className="caption">Tap a rupture to open it.</p>
      </div>
      <div className="rup-grid">
        {RUPTURES.map((t) => (
          <RuptureCard key={t.n} t={t} />
        ))}
      </div>
      <blockquote className="invite">
        I invite you to find your ruptures. <br />
        I invite you to feel uncomfortable, and ashamed —
        <em> to open space for joy to come.</em>
      </blockquote>
    </section>
  );
}

const CREATES = [
  'Proximity without transaction.',
  'A body moving without permission or purpose.',
  'Rupturing everyday movement.',
  "The moment a stranger's rhythm synchronises with yours without either of you deciding.",
  'Surprise — the body encountering something it did not anticipate.',
  'Warmth, literal and relational. The heat of another body nearby.',
  'The dissolution of self-consciousness, even briefly.',
  'Feeling your own heartbeat, and how it changes with your movement.',
  'Doing something useless in public.',
  'Laughing without knowing why.',
  'Feeling your feet on the ground and realising you had forgotten them.',
];

const CORRUPTS = [
  'A camera that judges.',
  'The designated joy zone; the theme park, the festival wristband, the ticketed experience.',
  'The body that performs happiness for others while feeling nothing.',
  'Efficiency. The idea that you should always be productive.',
  'The logic that turns a walk into a commute, a gathering into a meeting, a touch into a transaction.',
  'Judging yourself.',
  'The algorithm that shows you joy happening elsewhere, so you watch instead of feel — and the monetisation behind it.',
];

function Contrast() {
  const [side, setSide] = useState('creates');

  return (
    <section className="section contrast" id="inventory" data-screen-label="inventory">
      <div className="section-head">
        <span className="num">04</span>
        <span className="lbl">An Inventory</span>
      </div>
      <div className="contrast-toggle" role="tablist" aria-label="Toggle between joy lists">
        <button
          type="button"
          role="tab"
          aria-selected={side === 'creates'}
          className={side === 'creates' ? 'on' : ''}
          onClick={() => setSide('creates')}
        >
          <span className="tdot" /> What <em>creates</em> joy
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={side === 'corrupts'}
          className={side === 'corrupts' ? 'on' : ''}
          onClick={() => setSide('corrupts')}
        >
          <span className="tdot" /> What <em>corrupts</em> joy
        </button>
      </div>

      <div className={`contrast-stage ${side}`}>
        <div className="contrast-art">
          {side === 'creates' ? (
            <HalftoneSVG key="c" pattern="proximity" width={440} height={300} cell={12} maxR={5} color="#8E8BFF" />
          ) : (
            <HalftoneSVG key="x" pattern="vibration" width={440} height={300} cell={10} maxR={3.6} color="#5A5A66" />
          )}
        </div>
        <ol className="contrast-list">
          {(side === 'creates' ? CREATES : CORRUPTS).map((line, i) => (
            <li key={`${side}-${line}`} style={{ animationDelay: `${i * 55}ms` }}>
              <span className="li-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="li-text">{line}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Distinction() {
  return (
    <section className="section distinction" id="distinction" data-screen-label="distinction">
      <div className="section-head">
        <span className="num">06</span>
        <span className="lbl">The Distinction</span>
      </div>
      <h2 className="big-statement center">
        Bizarre behaviour is the <em>mechanism</em>.<br />
        Joy is the <em>possibility</em>.
      </h2>
      <div className="dist-grid">
        <div className="dist-col">
          <span className="dist-label">Bizarre Behaviour</span>
          <p className="dist-def">
            What the body does in public when it follows a sensation rather than a social script. Legible as strange. It
            interrupts the choreography of the space.
          </p>
          <ul>
            <li>The mechanism, not the goal</li>
            <li>Suspends the normal</li>
            <li>Creates conditions for the extraordinary</li>
            <li>Cannot be explained by the observer</li>
            <li>Produces uncertainty, not understanding</li>
          </ul>
        </div>
        <div className="dist-col joy">
          <span className="dist-label">Joy</span>
          <p className="dist-def">
            What <em>can</em> happen — in the body producing the behaviour, in the body witnessing it — when rupture
            creates a moment of genuine presence.
          </p>
          <ul>
            <li>The possibility, never the guarantee</li>
            <li>Cannot be designed directly</li>
            <li>Expansion, presence, aliveness</li>
            <li>Strangeness recognised as real</li>
            <li>A political act</li>
          </ul>
        </div>
      </div>
      <p className="dist-coda">
        A body standing still in the middle of a corridor is bizarre. The person who stops to watch it, and feels
        something shift —<em> that is where joy might begin.</em>
      </p>
    </section>
  );
}

function Closing() {
  return (
    <section className="section closing" id="closing" data-screen-label="closing">
      <div className="closing-art" aria-hidden="true">
        <HalftoneSVG
          pattern="field"
          width={1400}
          height={700}
          cell={20}
          maxR={4.5}
          color="#8E8BFF"
          jitter={0.4}
          threshold={0.22}
        />
      </div>
      <div className="closing-inner">
        <span className="closing-kicker">Closing</span>
        <h2 className="closing-h">
          Joy not as an outcome <br />
          to be designed — but as a <em>political capacity</em> <br />
          to be reclaimed.
        </h2>
        <p className="closing-sub">Collectively. Bodily. In public.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-foot" id="credits" data-screen-label="credits">
      <div className="foot-grid">
        <div>
          <span className="foot-label">Researcher</span>
          <p>Sıla Kara</p>
        </div>
        <div>
          <span className="foot-label">Programme</span>
          <p>
            MDEF 2025—26
            <br />
            IAAC / Elisava, Barcelona
          </p>
        </div>
        <div>
          <span className="foot-label">Grounded in</span>
          <p>
            Pleasure Activism · Somaesthetics ·<br /> Auto-ethnography · Haptic Design
          </p>
        </div>
        <div>
          <span className="foot-label">Anchors</span>
          <p>
            brown · Lorde · Höök ·<br />
            Shusterman · Haraway
          </p>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 · Affective Ruptures</span>
        <span className="foot-mark">
          <span className="nav-dot" /> A body that refuses its assigned choreography.
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="page">
      <Nav />
      <Hero />
      <Argument />
      <Manifesto />
      <Ruptures />
      <Contrast />
      <Deck />
      <Distinction />
      <Closing />
      <Footer />
    </div>
  );
}
