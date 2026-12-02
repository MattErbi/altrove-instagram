// Reel "Guess what one long weekend costs." (Thursday 3/12, pillar "the real cost of a trip", format "Guess").
// Winter night, tear-off calendar and swinging price tag, guess bubbles with countdown ring, ticket machine printing €635,
// December calendar page, night train on a snowy viaduct, four day cards with coin stacks, trip card, snowy mountains finale.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F } from '../brand';
import { useT, sp, pr, eo, eio, clamp, rnd, shake, at } from '../lib';
import { Coin, Plane, Bed, Ticket, Check, Mono, Bokeh } from '../components/Icons';
import { Stars } from '../components/Travel';

const WINTER = 'radial-gradient(120% 80% at 50% 25%, #0D5249 0%, #073A34 45%, #021A17 100%)';
const SUNBG = 'linear-gradient(180deg, #FFD56E 0%, #FFC94D 55%, #F6B530 100%)';
const TQ = 'linear-gradient(170deg, #0E8F80 0%, #00796B 45%, #005F54 100%)';
const center = { position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center' };
const src = (o, col = C.cream, top = 1112) => ({ position: 'absolute', left: 60, right: 60, top, textAlign: 'center', fontFamily: F.sans, fontWeight: 600, fontSize: 27, color: col, opacity: 0.75 * o });
const SRC = 'In Italy · Dec 2025 · Source: Tecnè for Federalberghi';

// falling snow, deterministic
const Snow = ({ t, n = 60, o = 0.8, maxY = 1920 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const r = 3 + 6 * rnd(i + 3), v = 60 + 90 * rnd(i + 7);
      const y = ((rnd(i * 5 + 1) * maxY + v * (t + 3)) % maxY) - 20;
      const x = rnd(i * 3 + 2) * 1080 + 30 * Math.sin(t * (0.8 + rnd(i)) + i);
      return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 2 * r, height: 2 * r, borderRadius: '50%', background: C.cream, opacity: o * (0.35 + 0.65 * rnd(i + 11)) }} />;
    })}
  </>
);

// price tag on a string, swinging
const Tag = ({ x, y, rot, s = 1, text, sub, bg = C.sun, fg = C.ink }) => (
  <div style={{ ...at(x, y, s, rot, 1), transformOrigin: '50% 0%' }}>
    <div style={{ position: 'absolute', left: 168, top: -260, width: 4, height: 262, background: 'rgba(251,248,243,.55)' }} />
    <div style={{ position: 'relative', width: 340, height: 420, background: bg, borderRadius: '60px 60px 34px 34px', clipPath: 'polygon(50% 0, 100% 18%, 100% 100%, 0 100%, 0 18%)', boxShadow: '0 30px 60px rgba(0,0,0,.4)' }}>
      <div style={{ position: 'absolute', left: 150, top: 46, width: 40, height: 40, borderRadius: '50%', background: '#073A34' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: F.brand, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: fg }}>{text}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: fg }}>{sub}</div>
    </div>
  </div>
);

// ---------- 1. hook: tear-off calendar DEC 5–8 + swinging "€ ???" price tag ----------
export const Hook = ({ sc }) => {
  const t = useT(); const c = sc.cues;
  const [kx, ky] = shake(t, c.tag, 16);
  const swing = 16 * Math.exp(-t * 0.9) * Math.cos(t * 4.2) + 3 * Math.sin(t * 1.7);
  const tagIn = t < c.tag ? 0 : 1; const tl = t > c.tag ? 1 + 0.12 * Math.exp(-(t - c.tag) * 8) * Math.cos((t - c.tag) * 26) : 1;
  const q = sp(t, c.q, 3, 0.45);
  return (
    <AbsoluteFill>
      <Stars t={t} n={40} maxY={700} o={0.6} />
      <Snow t={t} n={55} />
      <div style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, translate: `${kx}px ${ky}px` }}>
        {/* calendar block */}
        <div style={{ ...at(330, 690, 1, -5, 1), width: 470, height: 520, borderRadius: 34, background: C.cream, boxShadow: '0 40px 90px rgba(0,0,0,.5)', overflow: 'hidden' }}>
          <div style={{ height: 130, background: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: C.cream }}>DECEMBER</div>
          {[110, 330].map((x) => <div key={x} style={{ position: 'absolute', left: x, top: 16, width: 30, height: 30, borderRadius: '50%', background: '#7E2A21' }} />)}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: F.brand, fontWeight: 800, fontSize: 168, letterSpacing: -8, color: C.ink, lineHeight: 1 }}>5–8</div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: C.tq }}>LONG WEEKEND</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 440, height: 6, borderRadius: 3, background: '#EDE6DA' }} />
        </div>
        {/* headline visible from frame 0 */}
        <div style={{ ...center, top: 170 }}>
          <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontWeight: 600, fontSize: 112, color: C.sun, letterSpacing: -2, scale: String(1 + 0.08 * Math.max(0, q - 1)), textShadow: '0 8px 30px rgba(0,0,0,.4)' }}>How much?</div>
        </div>
        <Tag x={790} y={560} rot={swing} s={tagIn ? tl : 0.94} text={t < c.tag ? '€ ?' : '€ ???'} sub="PER PERSON" />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. three guess bubbles + countdown ring 3, 2, 1 ----------
const GUESS = [['€300?', 250, 330, -6], ['€450?', 820, 300, 5], ['€600?', 300, 980, 4]];
export const Count = ({ sc }) => {
  const t = useT(); const c = sc.cues;
  const n = t < c.c3 ? '?' : t < c.c2 ? '3' : t < c.c1 ? '2' : '1';
  const last = t < c.c3 ? 0 : t < c.c2 ? c.c3 : t < c.c1 ? c.c2 : c.c1;
  const ring = eo(pr(t, c.c3, sc.D)); const pop = t >= c.c3 ? 1 + 0.18 * Math.exp(-(t - last) * 9) * Math.cos((t - last) * 24) : 1;
  return (
    <AbsoluteFill>
      <Bokeh items={[[150, 1250, 240, '#FFF3C9', 0.8], [950, 180, 220, '#FFE08A', 0.7]]} />
      <div style={{ ...center, top: 150, fontFamily: F.sans, fontWeight: 800, fontSize: 46, letterSpacing: 10, color: C.ink }}>TAKE A GUESS</div>
      {GUESS.map(([g, x, y, r], i) => {
        const a = sp(t, [c.g1, c.g2, c.g3][i] - 0.05, 3.2, 0.42); const fl = 8 * Math.sin(t * 2.4 + i * 2);
        return (
          <div key={g} style={{ ...at(x, y + fl, clamp(a, 0, 1.25), r, clamp(a * 2)), padding: '26px 40px', borderRadius: 50, background: C.cream, boxShadow: '0 20px 44px rgba(120,80,0,.3)', fontFamily: F.brand, fontWeight: 800, fontSize: 64, color: C.ink, whiteSpace: 'nowrap' }}>
            {g}
            <div style={{ position: 'absolute', left: i === 1 ? 40 : 'auto', right: i === 1 ? 'auto' : 46, bottom: -22, width: 44, height: 44, background: C.cream, rotate: '45deg', borderRadius: 6 }} />
          </div>
        );
      })}
      <div style={{ ...at(540, 680, 1, 0, 1), width: 440, height: 440 }}>
        <svg width={440} height={440} style={{ position: 'absolute', left: 0, top: 0 }}>
          <circle cx={220} cy={220} r={190} fill={C.ink} />
          <circle cx={220} cy={220} r={190} fill="none" stroke="rgba(255,201,77,.25)" strokeWidth={22} />
          <circle cx={220} cy={220} r={190} fill="none" stroke={C.sun} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={`${ring} 1`} transform="rotate(-90 220 220)" />
        </svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.brand, fontWeight: 800, fontSize: 230, color: C.cream, scale: String(pop) }}>{n}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3. ticket machine prints the answer: €635 per person ----------
export const Answer = ({ sc }) => {
  const t = useT(); const c = sc.cues;
  const out = eo(pr(t, 0, c.land - 0.05)) * 720; // ticket length out of the slot
  const k = pr(t, c.land - 0.9, c.land); const v = Math.round(635 * eo(k));
  const land = t > c.land ? 1 + 0.14 * Math.exp(-(t - c.land) * 8) * Math.cos((t - c.land) * 28) : 1;
  const sk = pr(t, c.stamp, c.stamp + 0.12); const st = t < c.stamp ? 0 : 2.2 - 1.2 * eo(sk);
  const [sx, sy] = shake(t, c.stamp, 14); const [lx, ly] = shake(t, c.land, 10);
  const SLOT = 330;
  return (
    <AbsoluteFill>
      <Snow t={t} n={30} o={0.5} />
      <div style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, translate: `${sx + lx}px ${sy + ly}px` }}>
        {/* ticket (drawn first so the machine covers its top) */}
        <div style={{ position: 'absolute', left: 190, top: SLOT - 720 + out, width: 700, height: 720, background: C.cream, borderRadius: '0 0 26px 26px', boxShadow: '0 30px 70px rgba(0,0,0,.45)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, background: `repeating-linear-gradient(90deg, ${C.cream} 0 18px, transparent 18px 36px)` }} />
          <div style={{ position: 'absolute', left: 50, top: 60, display: 'flex', alignItems: 'center', gap: 16 }}><Ticket s={56} c={C.tq} /><div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: C.tq }}>LONG WEEKEND · DEC</div></div>
          <div style={{ position: 'absolute', left: 50, right: 50, top: 140, borderTop: `4px dashed ${C.muted}`, opacity: 0.4 }} />
          <div style={{ position: 'absolute', left: 50, top: 170, fontFamily: F.sans, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: C.muted }}>AVERAGE SPEND</div>
          <div style={{ position: 'absolute', left: 36, top: 200, fontFamily: F.brand, fontWeight: 800, fontSize: 176, letterSpacing: -7, color: C.ink, lineHeight: 1.1, scale: String(land), transformOrigin: '20% 60%' }}>€{v}</div>
          <div style={{ position: 'absolute', left: 50, right: 50, top: 470, borderTop: `4px dashed ${C.muted}`, opacity: 0.4 }} />
          <div style={{ position: 'absolute', left: 50, top: 500, display: 'flex', gap: 5, height: 110, width: 380, overflow: 'hidden', alignItems: 'flex-end' }}>{Array.from({ length: 40 }, (_, i) => <div key={i} style={{ flex: 'none', width: 2 + Math.round(rnd(i + 9) * 4), height: i % 6 === 0 ? 110 : 92, background: C.ink }} />)}</div>
          {t >= c.stamp && <div style={{ ...at(560, 560, st, -12, clamp(sk * 3) * 0.92), padding: '10px 20px 12px', border: `8px solid ${C.red}`, borderRadius: 18, fontFamily: F.brand, fontWeight: 800, fontSize: 36, lineHeight: 1.08, letterSpacing: 2, color: C.red, background: 'rgba(251,248,243,.8)', textAlign: 'center', whiteSpace: 'nowrap' }}><div>PER</div><div>PERSON</div></div>}
        </div>
        {/* machine */}
        <div style={{ position: 'absolute', left: 110, top: 110, width: 860, height: 240, borderRadius: 44, background: `linear-gradient(180deg, ${C.tq}, ${C.tqd})`, boxShadow: '0 30px 60px rgba(0,0,0,.45)' }}>
          <div style={{ position: 'absolute', left: 40, top: 34, width: 300, height: 110, borderRadius: 20, background: '#0B1D1A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.brand, fontWeight: 800, fontSize: 46, color: C.sun, letterSpacing: 2 }}>{t < c.land ? 'PRINTING' : 'ANSWER'}</div>
          {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 400 + i * 120, top: 52, width: 80, height: 80, borderRadius: '50%', background: i === 2 ? C.sun : C.cream, opacity: i === 2 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 8)) : 0.9 }} />)}
          <div style={{ position: 'absolute', left: 70, right: 70, top: 200, height: 26, borderRadius: 13, background: '#021A17' }} />
        </div>
      </div>
      <div style={src(clamp(pr(t, c.land, c.land + 0.3)), C.cream, 1130)}>{SRC}</div>
    </AbsoluteFill>
  );
};

// ---------- 4. December 2025 calendar page, 5–8 highlighted, ring on the 8 ----------
export const When = ({ sc }) => {
  const t = useT(); const c = sc.cues; const pg = sp(t, 0, 2.6, 0.55);
  const ringP = eo(pr(t, c.ring, c.ring + 0.4));
  const cell = 104, gx = 92, gy = 420; // grid origin inside page (page is 900 wide)
  const days = []; // Dec 2025 starts on Monday
  for (let d = 1; d <= 31; d++) { const i = d - 1; days.push({ d, col: i % 7, row: Math.floor(i / 7) }); }
  return (
    <AbsoluteFill>
      <Snow t={t} n={40} o={0.55} />
      <div style={{ ...at(540, 640 + 900 * (1 - clamp(pg, 0, 1.1)), 1, 2 - 2 * clamp(pg), 1), width: 900, height: 900, borderRadius: 40, background: C.cream, boxShadow: '0 40px 90px rgba(0,0,0,.45)' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 150, borderRadius: '40px 40px 0 0', background: C.tqd, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 60px' }}>
          <div style={{ fontFamily: F.serif, fontWeight: 600, fontSize: 80, color: C.cream }}>December</div>
          <div style={{ fontFamily: F.brand, fontWeight: 800, fontSize: 50, color: C.sun }}>2025</div>
        </div>
        <div style={{ position: 'absolute', left: gx, top: 190, display: 'flex' }}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={i} style={{ width: cell, textAlign: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 32, color: C.muted }}>{d}</div>)}</div>
        <div style={{ position: 'absolute', left: gx + 4 * cell + 8, top: 250 + 0 * cell + cell + 8, width: 0 }} />
        {/* highlight band Fri 5 → Mon 8 (row 0 cols 4-6, row 1 col 0) */}
        {(() => { const h = clamp(sp(t, c.ring - 0.5, 3, 0.6), 0, 1); return (<>
          <div style={{ position: 'absolute', left: gx + 4 * cell + 6, top: 250 + 6, width: (3 * cell - 12) * h, height: cell - 12, borderRadius: 30, background: C.sun }} />
          <div style={{ position: 'absolute', left: gx + 6, top: 250 + cell + 6, width: (cell - 12) * clamp(h * 1.5 - 0.5), height: cell - 12, borderRadius: 30, background: C.sun }} />
        </>); })()}
        {days.map(({ d, col, row }) => (
          <div key={d} style={{ position: 'absolute', left: gx + col * cell, top: 250 + row * cell, width: cell, height: cell, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.brand, fontWeight: 800, fontSize: 40, color: d >= 5 && d <= 8 ? C.ink : '#B3AAA2' }}>{d}</div>
        ))}
        <svg style={{ position: 'absolute', left: gx - 10, top: 250 + cell - 10, overflow: 'visible' }} width={cell + 20} height={cell + 20}>
          <ellipse cx={(cell + 20) / 2} cy={(cell + 20) / 2} rx={cell / 2 + 6} ry={cell / 2 + 2} fill="none" stroke={C.red} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${ringP} 1`} transform={`rotate(-70 ${(cell + 20) / 2} ${(cell + 20) / 2})`} />
        </svg>
        <div style={{ position: 'absolute', left: 60, right: 60, bottom: 46, display: 'flex', alignItems: 'center', gap: 18, opacity: clamp(pr(t, c.ring, c.ring + 0.3)) }}>
          <Plane s={54} c={C.tq} /><div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 34, color: C.tq, letterSpacing: 3 }}>FRI 5 → MON 8 · LONG WEEKEND</div>
        </div>
      </div>
      <div style={src(clamp(pr(t, c.src, c.src + 0.3)), C.cream, 1132)}>{SRC}</div>
    </AbsoluteFill>
  );
};

// ---------- 5. night train on a snowy viaduct, counter to 13.9M ----------
const Mountains = ({ y, col, o = 1, seed = 0 }) => {
  const pts = Array.from({ length: 9 }, (_, i) => `${i * 135},${y - 80 - 160 * rnd(i + seed)}`).join(' ');
  return <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1080} height={1920}><polygon points={`0,1920 0,${y} ${pts} 1080,${y} 1080,1920`} fill={col} opacity={o} /></svg>;
};
export const People = ({ sc }) => {
  const t = useT(); const c = sc.cues;
  const k = pr(t, 0.1, c.num); const v = (13.9 * eo(k)).toFixed(1);
  const land = t > c.num ? 1 + 0.12 * Math.exp(-(t - c.num) * 8) * Math.cos((t - c.num) * 26) : 1;
  const tx = 1150 - 520 * t; // train head x
  return (
    <AbsoluteFill>
      <Stars t={t} n={50} maxY={800} seed={3} o={0.8} />
      <div style={{ position: 'absolute', left: 760, top: 170, width: 130, height: 130, borderRadius: '50%', background: C.cream, boxShadow: '0 0 80px 20px rgba(251,248,243,.25)' }} />
      <Mountains y={1000} col="#0B4A42" seed={2} />
      <Mountains y={1080} col="#073A34" seed={7} />
      {/* snow caps line */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1000, height: 260, background: '#052A26' }} />
      {/* viaduct */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 930, height: 26, background: '#0E2E2A' }} />
      {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: 'absolute', left: -40 + i * 180, top: 956, width: 150, height: 160, borderRadius: '75px 75px 0 0', border: '22px solid #0E2E2A', borderBottom: 'none' }} />)}
      {/* train */}
      {Array.from({ length: 6 }, (_, i) => {
        const x = tx + i * 250; const lit = clamp(pr(t, 0.2 + i * 0.18, 0.4 + i * 0.18));
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: 820, width: 236, height: 104, borderRadius: i === 0 ? '60px 14px 14px 14px' : 14, background: i === 0 ? C.red : C.tq, boxShadow: '0 10px 20px rgba(0,0,0,.4)' }}>
            {Array.from({ length: i === 0 ? 2 : 4 }, (_, j) => <div key={j} style={{ position: 'absolute', left: (i === 0 ? 90 : 18) + j * 54, top: 20, width: 38, height: 40, borderRadius: 8, background: lit > 0.5 ? C.sun : '#0B2A26', boxShadow: lit > 0.5 ? '0 0 18px rgba(255,201,77,.8)' : 'none' }} />)}
            <div style={{ position: 'absolute', left: 0, right: 0, top: 74, height: 8, background: C.cream, opacity: 0.8 }} />
          </div>
        );
      })}
      <Snow t={t} n={45} o={0.7} />
      <div style={{ ...center, top: 290, flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontFamily: F.brand, fontWeight: 800, fontSize: 200, letterSpacing: -8, color: C.sun, lineHeight: 1, scale: String(land), textShadow: '0 10px 40px rgba(0,0,0,.45)' }}>{v}M</div>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: C.cream, marginTop: 20, opacity: clamp(pr(t, c.num, c.num + 0.3)) }}>ITALIANS ON THE MOVE</div>
      </div>
      <div style={src(clamp(pr(t, c.num, c.num + 0.3)), C.cream, 1140)}>{SRC}</div>
    </AbsoluteFill>
  );
};

// ---------- 6. four day cards (Fri–Mon), coin stacks rise, ≈ €150 a day ----------
const DAYS = [['FRI', '5'], ['SAT', '6'], ['SUN', '7'], ['MON', '8']];
export const Day = ({ sc }) => {
  const t = useT(); const c = sc.cues;
  const chip = sp(t, c.coins + 0.1, 3, 0.45);
  return (
    <AbsoluteFill>
      <Bokeh items={[[160, 260, 220, '#FFF3C9', 0.8], [960, 1150, 240, '#FFE08A', 0.7]]} />
      <div style={{ ...center, top: 170, alignItems: 'baseline', gap: 20, opacity: clamp(sp(t, c.days - 0.2, 3, 0.5) * 2) }}>
        <div style={{ fontFamily: F.brand, fontWeight: 800, fontSize: 120, color: C.ink, letterSpacing: -4 }}>4.2</div>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 48, color: C.ink, letterSpacing: 6 }}>DAYS AWAY</div>
      </div>
      {DAYS.map(([d, n], i) => {
        const a = sp(t, 0.05 + i * 0.16, 3, 0.45); const x = 70 + i * 240;
        const stack = Math.round(5 * clamp(pr(t, c.coins + i * 0.08, c.coins + 0.5 + i * 0.08)));
        return (
          <div key={d} style={{ position: 'absolute', left: x, top: 500 + 900 * (1 - clamp(a, 0, 1.1)), width: 220, height: 520, rotate: `${(i - 1.5) * 2}deg` }}>
            {Array.from({ length: stack }, (_, j) => <div key={j} style={{ position: 'absolute', left: 52, top: 150 - j * 30, width: 116, height: 40, borderRadius: '50%', background: C.sun, border: `5px solid ${C.ink}` }} />)}
            {stack > 0 && <div style={{ position: 'absolute', left: 60, top: 70 - stack * 30, scale: '1' }}><Coin s={100} /></div>}
            <div style={{ position: 'absolute', left: 0, top: 220, width: 220, height: 300, borderRadius: 30, background: C.ink, boxShadow: '0 24px 50px rgba(120,80,0,.35)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 36, letterSpacing: 6, color: C.sun }}>{d}</div>
              <div style={{ fontFamily: F.brand, fontWeight: 800, fontSize: 110, color: C.cream, lineHeight: 1.1 }}>{n}</div>
              <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: C.cream, opacity: 0.6 }}>DEC</div>
            </div>
          </div>
        );
      })}
      <div style={{ ...at(540, 1090, clamp(chip, 0, 1.2), -2, clamp(chip * 2)), padding: '16px 40px', borderRadius: 40, background: C.tqd, fontFamily: F.brand, fontWeight: 800, fontSize: 52, color: C.cream, whiteSpace: 'nowrap', boxShadow: '0 16px 40px rgba(0,60,50,.35)' }}>≈ €150 A DAY</div>
      <div style={src(clamp(pr(t, c.coins, c.coins + 0.3)), C.ink, 1160)}>€635 ÷ 4.2 days · Source: Tecnè for Federalberghi</div>
    </AbsoluteFill>
  );
};

// ---------- 7. Altrove: icons fly into one trip card, full total checked ----------
export const Altrove = ({ sc }) => {
  const t = useT(); const c = sc.cues; const lg = sp(t, c.logo, 2.8, 0.45);
  const card = sp(t, c.card, 2.6, 0.55);
  const rows = [[Plane, 'Getting there'], [Bed, 'Where you sleep'], [Ticket, 'Things to do']];
  return (
    <AbsoluteFill>
      <Snow t={t} n={35} o={0.45} />
      <Bokeh items={[[860, 300, 260, '#33A394', 0.5], [180, 1050, 240, C.sun, 0.25]]} />
      <div style={{ ...at(540, 230, lg, 0, clamp(lg * 2)), display: 'flex', alignItems: 'center', gap: 16 }}><Mono s={110} morph={clamp(pr(t, 0.6, 0.9))} /><div style={{ fontFamily: F.brand, fontWeight: 600, fontSize: 76, letterSpacing: -2, color: C.cream }}>altrove</div></div>
      {rows.map(([Ic], i) => { const d = t - (c.card - 0.5 + i * 0.12); const q = clamp(d / 0.6); if (d < 0 || q >= 1) return null;
        const x0 = [120, 960, 140][i], y0 = [1300, 1250, 420][i]; const x1 = 300, y1 = 560 + i * 120;
        return <div key={i} style={at(x0 + (x1 - x0) * eio(q), y0 + (y1 - y0) * eio(q) - 200 * Math.sin(q * Math.PI), 1, 360 * q, 1 - q * 0.3)}><Ic s={90} c={C.sun} /></div>; })}
      <div style={{ ...at(540, 700 + 1400 * (1 - clamp(card, 0, 1.1)), 1, -2 + 2 * clamp(card), clamp(card * 3)), width: 860, padding: '40px 46px 36px', borderRadius: 40, background: C.cream, boxShadow: '0 40px 100px rgba(0,0,0,.5)' }}>
        <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontWeight: 600, fontSize: 62, color: C.ink, marginBottom: 14 }}>Your long weekend</div>
        {rows.map(([Ic, label], i) => { const a = sp(t, c.card + 0.25 + i * 0.14, 3.2, 0.45);
          return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '12px 0', borderBottom: '3px solid #EDE6DA', opacity: clamp(a * 2), translate: `${60 * (1 - clamp(a))}px 0px` }}><Ic s={58} c={C.tq} /><div style={{ flex: 1, fontFamily: F.sans, fontWeight: 800, fontSize: 44, color: C.ink }}>{label}</div><div style={{ scale: String(clamp(a, 0, 1.2)) }}><Check s={50} /></div></div>; })}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 }}>
          <div style={{ fontFamily: F.brand, fontWeight: 800, fontSize: 38, color: C.tq, letterSpacing: -1, whiteSpace: 'nowrap' }}>Full total, from the start</div>
          <div style={{ scale: String(clamp(sp(t, c.total, 3, 0.4), 0, 1.3)), filter: 'drop-shadow(0 0 14px rgba(255,201,77,.9))' }}><Check s={80} bg={C.sun} /></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 8. finale: snowy mountains, price tag "€ ???" gets crossed, logo, COMING SOON ----------
export const End = ({ sc }) => {
  const t = useT(); const c = sc.cues; const lg = sp(t, 0.05, 2.8, 0.45); const h = sp(t, c.handle, 3, 0.45);
  const cyc = ((t + 1.2) % 2.4) / 2.4; const m = cyc < 0.25 ? 0 : cyc < 0.38 ? eio((cyc - 0.25) / 0.13) : cyc < 0.75 ? 1 : cyc < 0.88 ? 1 - eio((cyc - 0.75) / 0.13) : 0;
  const xk = eo(pr(t, c.x, c.x + 0.18)); const so = sp(t, c.soon, 3, 0.45);
  const swing = 6 * Math.sin(t * 2.2);
  return (
    <AbsoluteFill>
      <Stars t={t} n={50} maxY={700} seed={11} o={0.8} />
      <Mountains y={1150} col="#0B4A42" seed={4} />
      <Mountains y={1240} col="#063530" seed={9} />
      <Snow t={t} n={50} o={0.7} />
      <div style={at(540, 300, lg, 0, clamp(lg * 2))}><Mono s={190} morph={t > c.soon ? m : 0} /></div>
      <div style={{ ...center, top: 420, fontFamily: F.brand, fontWeight: 600, fontSize: 92, letterSpacing: -3, color: C.cream, opacity: clamp(lg * 2) }}>altrove</div>
      <div style={{ position: 'absolute', left: 0, top: 0 }}>
        <div style={{ ...at(540, 760, 0.62, swing, 1), transformOrigin: '50% 0%' }}>
          <div style={{ position: 'relative', width: 340, height: 300, background: C.sun, borderRadius: '60px 60px 34px 34px', clipPath: 'polygon(50% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)' }}>
            <div style={{ position: 'absolute', left: 150, top: 40, width: 40, height: 40, borderRadius: '50%', background: '#073A34' }} />
            <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F.brand, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: C.ink }}>€ ???</div>
          </div>
          {t >= c.x && <svg style={{ position: 'absolute', left: -20, top: 60 }} width={380} height={260}><path d="M20 30 L360 230 M360 30 L20 230" stroke={C.red} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={`${xk} 1`} /></svg>}
        </div>
      </div>
      <div style={{ ...at(540, 1000, clamp(so, 0, 1.2), -3, clamp(so * 2)), padding: '16px 44px', borderRadius: 20, background: C.cream, fontFamily: F.brand, fontWeight: 800, fontSize: 64, color: C.tqd, whiteSpace: 'nowrap', boxShadow: '0 16px 40px rgba(0,0,0,.35)' }}>COMING SOON</div>
      <div style={{ ...at(540, 1120 + 40 * (1 - clamp(h)), 1, 0, clamp(h * 2)), padding: '16px 36px', borderRadius: 40, background: C.sun, fontFamily: F.sans, fontWeight: 800, fontSize: 40, color: C.ink, whiteSpace: 'nowrap' }}>Follow @aitrove.travel</div>
    </AbsoluteFill>
  );
};

export const SCENES = {
  hook: { C: Hook, bg: WINTER, dark: true },
  count: { C: Count, bg: SUNBG, glow: false },
  answer: { C: Answer, bg: WINTER, dark: true },
  when: { C: When, bg: TQ, dark: true },
  people: { C: People, bg: 'linear-gradient(180deg, #021A17 0%, #073A34 60%, #0B4A42 100%)', dark: true },
  day: { C: Day, bg: SUNBG, glow: false },
  altrove: { C: Altrove, bg: WINTER, dark: true },
  end: { C: End, bg: 'linear-gradient(180deg, #021A17 0%, #062E29 50%, #0B4A42 100%)', dark: true },
};
