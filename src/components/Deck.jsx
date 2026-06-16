import { HalftoneSVG } from './Halftone';

const SCATTER = [
  { label: 'Warmth', pattern: 'warmth', rot: -11, x: 2, y: 8, z: 3 },
  { label: 'Surprise', pattern: 'sound', rot: 7, x: 17, y: 0, z: 5 },
  { label: 'The Shake', pattern: 'vibration', rot: -5, x: 33, y: 14, z: 8 },
  { label: 'Shame', pattern: 'eye', rot: 9, x: 49, y: 2, z: 9 },
  { label: 'The Slow', pattern: 'proximity', rot: -8, x: 63, y: 16, z: 6 },
  { label: 'Sweat', pattern: 'sweat', rot: 6, x: 78, y: 4, z: 4 },
  { label: 'Synchronise', pattern: 'body', rot: -13, x: 24, y: 26, z: 7 },
  { label: 'Contraction', pattern: 'contraction', rot: 11, x: 56, y: 28, z: 5 },
];

const CATEGORIES = [
  {
    name: 'Rupture Types',
    count: 5,
    desc: 'Name what arrived in the body. Five recurring registers, drawn from the practice.',
    items: ['Warmth', 'Surprise', 'Shame', 'Sweat', 'Contraction'],
  },
  {
    name: 'Scores',
    count: 6,
    desc: 'Collective embodied instructions. Each asks the body to attend to itself while doing something social or spatial.',
    items: ['Synchronise', 'The Shake', 'The Slow', 'The Weight Transfer'],
  },
  {
    name: 'Body Location',
    count: 6,
    desc: 'Where did the rupture land? A simple outline marks the place, with one prompt.',
    items: ['Throat', 'Chest', 'Abdomen', 'Hands & Arms', 'Feet & Legs', 'Skin'],
  },
  {
    name: 'Mapping',
    count: 4,
    desc: 'Mark where, when, and how the ruptures moved — in your own notation, with no instructions on symbols.',
    items: ['Body map', 'Space map', 'Timeline', 'Before / After'],
  },
  {
    name: 'Reflection Prompts',
    count: 6,
    desc: 'One question per card, used after the session — written, spoken, or sat with in silence.',
    items: ['“What did your body do that you did not decide?”'],
    quote: true,
  },
  {
    name: 'Context',
    count: 3,
    desc: 'The ground the practice stands on. Joy as knowledge, pleasure as politics, the body as a site of knowing.',
    items: ['Audre Lorde', 'adrienne maree brown', 'Richard Shusterman'],
  },
];

const PHASES = [
  {
    n: '01',
    title: 'Enter',
    body: 'Draw a Score. Stand still, close your eyes, notice where your body is right now. Then begin. Fifteen minutes.',
  },
  {
    n: '02',
    title: 'Locate',
    body: 'Take a Mapping card. Where did a rupture arrive during the score? Mark it — in your own notation, no instructions on how.',
  },
  {
    n: '03',
    title: 'Reflect',
    body: 'Draw a Reflection Prompt. Write, draw, or sit with the question for five minutes. Share with the group, or don’t. Both are valid.',
  },
  {
    n: '04',
    title: 'Define',
    body: 'Look at the five Rupture Types. Which one arrived today? Tell the group one sentence — not what you thought, what you felt.',
  },
];

function ScatterCard({ c }) {
  return (
    <div
      className="scard"
      style={{
        left: `${c.x}%`,
        top: `${c.y}%`,
        '--rot': `${c.rot}deg`,
        zIndex: c.z,
      }}
    >
      <div className="scard-illo">
        <HalftoneSVG
          pattern={c.pattern}
          width={180}
          height={150}
          cell={9}
          maxR={3.6}
          color="#15151A"
          threshold={0.06}
        />
      </div>
      <span className="scard-label">{c.label}</span>
    </div>
  );
}

export default function Deck() {
  return (
    <section className="section deck" id="deck" data-screen-label="deck">
      <div className="section-head">
        <span className="num">05</span>
        <span className="lbl">The Deck</span>
      </div>

      <div className="deck-intro">
        <h2 className="big-statement">
          A deck for <br />
          <em>collective</em> practice.
        </h2>
        <p className="lede">
          The ruptures do not stay private. This is a set of cards for moving, marking, and reflecting together —
          somatic scores and prompts that ask a group to attend to its own bodies in shared space.
        </p>
      </div>

      <div className="scatter" aria-hidden="true">
        {SCATTER.map((c) => (
          <ScatterCard key={c.label} c={c} />
        ))}
        <span className="scatter-note">30 cards · 6 types · drawn, not printed</span>
      </div>

      <div className="cat-grid">
        {CATEGORIES.map((cat) => (
          <article className="cat" key={cat.name}>
            <div className="cat-top">
              <span className="cat-name">{cat.name}</span>
              <span className="cat-count" style={{ opacity: 0 }}>{String(cat.count).padStart(2, '0')}</span>
            </div>
            <p className="cat-desc">{cat.desc}</p>
            <ul className={`cat-items ${cat.quote ? 'q' : ''}`}>
              {cat.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="phases">
        <span className="phases-label">How a session moves</span>
        <div className="phase-row">
          {PHASES.map((p) => (
            <div className="phase" key={p.n}>
              <span className="phase-n">{p.n}</span>
              <span className="phase-title">{p.title}</span>
              <p className="phase-body">{p.body}</p>
            </div>
          ))}
        </div>
      </div>

      <blockquote className="deck-coda">
        Before each score, pause. Notice where your body is right now; tension, weight, breath. <em>Then begin.</em>
      </blockquote>
    </section>
  );
}
