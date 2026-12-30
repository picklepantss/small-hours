// Everybody under the hedge: who they are, how they get about, and what they do when nobody is looking.
import * as T from 'three';
import { Bug, Mover } from './bug.js';
import { P, clamp, damp, lerp, ss } from './world.js';
import { SOULS } from './words.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), a = V(), b = V(), c = V(), R = Math.random, sin = Math.sin, cos = Math.cos, UP = V(0, 1, 0);

export class Actor {
  constructor(g, id, kind, o = {}) {
    this.g = g; this.id = id; this.kind = kind; this.o = o; Object.assign(this, { name: o.name, col: o.col, voice: o.voice, idle: o.idle || 'calm', rest: o.act || null, sp: o.sp ?? 3.4, near: o.near });
    const lk = o.look || {}; this.bug = new Bug(g.w, kind, { ...lk, soul: { ...(SOULS[id] || SOULS[o.soul]), ...lk.soul } }).add(g.w.scene); this.ft = 2 + R() * 5; this.height = this.bug.height; this.r = Math.max(this.bug.K.reach * this.bug.scale, .7); this.m = new Mover(g.w, clamp(this.r * .5, .35, .8)); this.m.minY = -.5; this.home = V(); this.dir = V(0, 0, 1); this.seed = R() * 100; this.t = R() * 10; this.path = null; this.air = null; this.hop = 0; this.hv = 0; this.met = 0; this.li = 0; this.lf = R() * 8 | 0; this.off = false; this.groove = 0; this.bug.feel = this.idle; this.bug.act = this.rest;
    if (o.at) this.put(o.at[0], o.at[1], o.yaw ?? 0, o.up);
  }
  get pos() { return this.bug.pos; }
  // layout coordinates in, feet on whatever is there
  put(x, y, yaw = 0, up) { const p = P(x, y); this.m.set(p.x, p.z, up); this.dir.set(sin(yaw), 0, cos(yaw)); this.home.copy(this.m.p); this.homeDir = this.dir.clone(); this.path = this.air = null; this.arrive?.(); this.arrive = null; this.bug.legMode = 'walk'; this.bug.flap = 0; this.bug.place(this.m.p, this.dir, this.flat ? UP : this.m.n); this.lit = false; return this; }
  walk(x, y, sp) { this.path = [P(x, y)]; this.best = 1e9; this.lost = 0; this.ws = sp || this.sp; this.stuck = 0; this.air = null; return new Promise(ok => { this.arrive?.(); this.arrive = ok; }); }
  // a hop, a leap, or a flight: one arc, from here to there
  fly(to, { h = 4, dur = 1.4, flap = 0, mode = 'air', land = true } = {}) { this.path = null; this.air = { a: this.pos.clone(), b: to.clone(), h, dur, t: 0, flap, mode, land }; return new Promise(ok => { this.arrive?.(); this.arrive = ok; }); }
  jump(v = 6) { if (this.hop <= 0 && !this.air) { this.hv = v; this.hop = .01; } }
  face(p, dt, k = 6) { a.copy(p).sub(this.pos); a.addScaledVector(this.bug.up, -a.dot(this.bug.up)); if (a.lengthSq() > .01) { a.normalize(); if (a.dot(this.dir) < -.96) a.add(b.crossVectors(this.bug.up, a).multiplyScalar(.4)).normalize(); this.dir.lerp(a, 1 - Math.exp(-k * dt)).normalize(); } }
  feel(f, act) { this.bug.feel = f || this.idle; if (act !== undefined) this.bug.act = act; }
  calm() { this.bug.feel = this.idle; this.bug.act = this.rest; this.bug.tilt = 0; }
  update(dt) {
    const B = this.bug, g = this.g; this.t += dt; B.beat = g.beat; const pip = g.pl.bug;
    if (this.air) {
      const A = this.air; A.t = Math.min(1, A.t + dt / A.dur); const t = A.t, k = A.flap ? t * t * (3 - 2 * t) : t; B.pos.lerpVectors(A.a, A.b, k); B.pos.y += A.h * 4 * t * (1 - t); a.copy(A.b).sub(A.a).setY(0); if (a.lengthSq() > .2) this.dir.lerp(a.normalize(), 1 - Math.exp(-7 * dt)).normalize(); B.fwd.copy(this.dir); B.up.lerp(UP, 1 - Math.exp(-8 * dt)).normalize(); B.legMode = A.mode; B.flap = damp(B.flap, A.flap, 12, dt); B.pose.pitch = A.flap ? damp(B.pose.pitch, .18, 6, dt) : lerp(-.45, .35, t);
      if (t >= 1) { this.air = null; B.pose.pitch = 0; if (A.land) { this.m.set(A.b.x, A.b.z, A.b.y); B.pos.copy(this.m.p); B.legMode = 'walk'; B.flap = 0; B.plant(); B.bounce(2.2); } const f = this.arrive; this.arrive = null; f?.(); }
    } else if (this.path) {
      const to = this.path[0]; a.copy(to).sub(this.m.p); const d = Math.hypot(a.x, a.z); if (d < .35) { this.path = null; const f = this.arrive; this.arrive = null; f?.(); } else {
        a.setY(0).normalize(); if (this.m.un.y < .6) a.addScaledVector(UP, a.dot(this.m.un) > 0 ? -.2 : 1.2); this.m.tangent(a, a); if (a.lengthSq() < .01) a.set(0, 1, 0); a.normalize(); this.dir.lerp(a, 1 - Math.exp(-7 * dt)); this.m.tangent(this.dir, this.dir).normalize(); const s = Math.min(this.ws * dt, d), gone = this.m.go(this.dir, s); this.stuck = gone < s * .3 ? this.stuck + dt : Math.max(0, this.stuck - dt); if (d < (this.best ?? 1e9) - .3) { this.best = d; this.lost = 0; } else if ((this.lost = (this.lost || 0) + dt) > 3.5) { this.lost = 0; this.best = 1e9; if (B.car) { this.path = null; const f = this.arrive; this.arrive = null; f?.(); return; } this.stuck = 2; } if (this.stuck > 1.1) { const y = g.w.top(to.x, to.z); this.stuck = 0; const f = this.arrive; this.arrive = null; this.fly(a.set(to.x, y, to.z), { h: 3 + d * .12, dur: .8 + d * .03 }).then(f); }
        this.m.smooth(dt, 9); B.pos.lerp(this.m.p, 1 - Math.exp(-22 * dt)); B.up.copy(this.flat ? UP : this.m.un); B.fwd.copy(this.dir);
      }
    } else if (!this.free) { B.pos.lerp(this.m.p, 1 - Math.exp(-14 * dt)); this.m.smooth(dt, 9); B.up.copy(this.flat ? UP : this.m.un); B.fwd.lerp(this.dir, 1 - Math.exp(-9 * dt)); }
    if (this.hop > 0) { this.hv -= 30 * dt; this.hop += this.hv * dt; if (this.hop <= 0) { this.hop = 0; B.bounce(1.4); } B.pose.y = this.hop; } else if (!this.keepY) B.pose.y = damp(B.pose.y, 0, 18, dt);
    // --- manners: notice Pip, smile, sometimes wave
    const d = pip.pos.distanceTo(B.pos); this.dist = d; if (!this.busy && !this.air) {
      const close = d < 6.5 + this.r && !this.blind; if (close && !this.saw) { this.saw = true; const hi = B.sl.hi; if (!this.on && !this.hid && !this.path && !this.quiet && !g.party) { if (hi && B.sl.fid) { g.play(this, hi, .7); this.ft = 3 + R() * 3; if (hi === 'lunge' && !g.busy) g.play(g.pip, 'recoil', .6); } else if (!this.keepAct) this.waveT = 1.5; } B.bounce(.6); } if (!close && d > 11) this.saw = false; B.look = close ? pip.headW(this._l ||= V()) : this.eyes || null; if (this.waveT > 0) { this.waveT -= dt; B.act = 'wave'; B.feel = 'happy'; if (this.waveT <= 0) this.calm(); }
      if (close && !this.path && !this.still) this.face(pip.pos, dt, 3); else if (!this.path && !this.still && this.homeDir && !this.turned) { a.copy(this.homeDir); this.dir.lerp(a, 1 - Math.exp(-2 * dt)).normalize(); }
    }
    // --- and everybody has something they do when they think nobody is looking
    if (!this.busy && !this.on && !this.hid && !this.air && !this.path && !this.quiet && !(this.waveT > 0) && d < 18 && (this.ft -= dt) < 0) { const l = g.party ? ['hop', 'jig', 'spin', 'laugh', 'jig'] : B.sl.fid; this.ft = B.sl.every * (g.party ? 1.4 : .7 + R()); if (l && !B.turn) g.play(this, l[R() * l.length | 0], .3); }
    if (!this.busy) this.o.tick?.(this, dt, d);
    // --- nobody can keep still when the band is playing
    const gr = this.groove = damp(this.groove, this.path || this.air || this.busy || this.dull ? 0 : g.loud(B.pos), 1.5, dt); if (gr > .02) { const ph = g.beat * Math.PI + (this.o.phase || 0), k = gr * (this.o.sway ?? 1); B.squash = 1 - .085 * k * Math.pow(Math.abs(cos(ph)), 3); B.pose.roll = .13 * k * sin(ph); if (!this.keepY) B.pose.y += .10 * k * Math.abs(sin(ph)) * dt * 18; B.tilt = .16 * k * sin(ph + .5); } else if (B.squash) { B.squash = 0; if (!this.keepRoll) B.pose.roll = 0; }
    this.move?.(dt);
  }
}

// ---- a few shared habits ----
const chatter = (o, dt, other) => { o.ct = (o.ct ?? R() * 3) - dt; if (o.ct < 0) { o.ct = 2.2 + R() * 2.5; o.cs = 1.1 + R() * 1.2; } if ((o.cs = (o.cs || 0) - dt) > 0 && R() < dt * 15) o.bug.say('aeioulmn'[R() * 8 | 0]); if (other) { other.bug.headW(o.eyes ||= V()); } };
const patrol = (o, pts, sp) => { if (o.path || o.air) return; o.pi = ((o.pi ?? -1) + 1) % pts.length; o.walk(pts[o.pi][0], pts[o.pi][1], sp); };

// ---- voices: pitch, spread, length, colour ----
const vo = (f, t = 'triangle', x = {}) => ({ f, t, ...x });
export const PIPV = vo(620, 'triangle', { r: 1, d: .06, e: 1.12, q: 1.6 });

// Names, where to find them, what the guest book says. Yaw 0 looks south, toward the matchbox.
export const ROSTER = [
  { id: 'magda', kind: 'cicada', name: 'Magda', col: '#1f7a63', at: [-9.5, -14], yaw: 0, voice: vo(196, 'sawtooth', { r: .9, d: .10, am: 23, q: 1.8, b: .8, v: .9 }), idle: 'awe', about: 'Seventeen years underground with a root. Has now seen a bee. Is not over it.', hint: 'Somebody has just climbed out of the ground, by the yellow leaf.' },
  { id: 'bruno', kind: 'rhino', name: 'Bruno', col: '#a92f22', at: [10, -22], yaw: -.7, voice: vo(92, 'sawtooth', { r: .6, d: .11, q: 1.4, b: .55, v: 1.2 }), sp: 5, about: 'Drums. Can lift eight hundred and fifty times his own weight. Cries at clouds.', hint: 'Somebody large is having a good long look at the sky.', band: 1 },
  { id: 'odette', kind: 'spider', name: 'Odette', col: '#94309a', at: [35.5, -1.1], yaw: -1.57, up: .9, voice: vo(420, 'sine', { r: .7, d: .09, e: .9, v: .9 }), idle: 'shy', sp: 7, about: 'Harp. A spider who is scared of spiders. Avoids puddles, in case there is one in there.', hint: 'The bean tin has been humming to itself.', band: 1 },
  { id: 'trio', pic: 'pillbug', kind: 'pillbug', name: 'Roly, Poly and Moly', col: '#4d6fa3', at: [-23.5, -25], voice: vo(700, 'triangle', { r: 1.3, d: .05, e: 1.1 }), about: 'Shaker. One giggles, one worries, one has to win. All three are also marbles.', hint: 'Some of the marbles are not marbles.', band: 1 },
  { id: 'fig', kind: 'bee', name: 'Fig', col: '#a87400', at: [-20, 34], yaw: .6, voice: vo(150, 'sawtooth', { r: .8, d: .10, am: 60, q: 1.3, b: .7 }), idle: 'sleepy', sp: 5, about: 'Bass. Four hundred flowers a day, darling, and not one of them says thank you.', hint: 'Somebody very tired is lying on the saucer.', band: 1 },
  { id: 'fenn', kind: 'cricket', name: 'Fennimore', col: '#3f7d1f', at: [25.3, 33], up: 27.3, yaw: -.9, voice: vo(330, 'square', { r: 1, d: .06, q: 3, v: .55 }), idle: 'worried', sp: 6, about: 'Fiddle. That was the wind. He was not even here.', hint: 'A fiddle plays at the top of the boot, and stops when anyone comes near.', band: 1 },
  { id: 'humphrey', kind: 'snail', name: 'Mr Humphrey', col: '#9a6a2c', at: [-14, -38], yaw: 2.8, voice: vo(118, 'triangle', { r: .5, d: .16, q: 1.5, e: .85 }), sp: .34, about: 'Triangle. Set off on Monday. Describes himself as a thrill-seeker.', hint: 'Somebody is on the way. They have been on the way for a while.' },
  { id: 'otto', kind: 'ladybird_red', name: 'Otto', col: '#b3352a', at: [2.55, -10.8], yaw: 1.4, up: 1.2, voice: vo(260, 'square', { r: .6, d: .06, q: 2.6, v: .6 }), idle: 'keen', act: 'chin', about: 'Counts things. Then counts them again, louder.', hint: 'Two people are having a disagreement on a bottle cap.' },
  { id: 'tilly', kind: 'ladybird_yellow', name: 'Tilly', col: '#9c7400', at: [5.05, -11.6], yaw: -1.7, up: 1.2, voice: vo(430, 'triangle', { r: 1.1, d: .07 }), idle: 'smug', act: 'hips', about: 'Has twenty-two spots, and knows exactly where the last one is.', hint: 'The other half of the disagreement.' },
  { id: 'crumpet', kind: 'caterpillar', name: 'Crumpet', col: '#6b8f12', at: [-16, 12], yaw: .5, voice: vo(300, 'triangle', { r: .9, d: .08, b: .8 }), idle: 'happy', act: 'munch', sp: 1.4, about: 'Eating. Has eaten his chair.', hint: 'There is a crunching noise, high in the green plant.' },
  { id: 'prudence', kind: 'mantis', name: 'Prudence', col: '#b24a72', at: [-31, 24], yaw: .8, voice: vo(360, 'sine', { r: .5, d: .13, e: .96 }), idle: 'bliss', about: 'Has not eaten anybody since Thursday. It is Thursday.', hint: 'Somebody very calm is standing on a leaf, out west by the teacup.' },
  { id: 'skip', kind: 'strider', name: 'Skip', col: '#a5503c', at: [24, -25], yaw: 0, voice: vo(520, 'square', { r: .9, d: .05, q: 3, v: .5 }), idle: 'keen', sp: 9, about: 'Captain of the pool. Two hundred and six rules, and nobody can get in.', hint: 'The puddle has members, and rules.' },
  { id: 'tock', kind: 'millipede', name: 'Mr Tock', col: '#a5461e', at: [-2, 18], yaw: 1.5, voice: vo(140, 'square', { r: .4, d: .08, q: 1.8, b: .6, v: .8 }), idle: 'happy', sp: 5.2, about: 'Drives the seven-fifteen. Is the seven-fifteen.', hint: 'A train goes round. It has a great many wheels, and they are all feet.' },
  { id: 'gus', kind: 'dungbeetle', name: 'Gus', col: '#24569c', at: [-31, 1.8], yaw: 1.7, voice: vo(110, 'triangle', { r: .7, d: .10, q: 1.3, b: .7, v: 1.2 }), sp: 1.5, idle: 'cross', about: 'It is a pea. Her name is Petunia. He is not emotional about it.', hint: 'Somebody is rolling something up the ruler.' },
  { id: 'twig', kind: 'stick', name: 'Twig', col: '#86581f', at: [31.5, -9], yaw: -1.2, voice: vo(240, 'sine', { r: .3, d: .08, e: 1 }), idle: 'deadpan', act: 'tree', near: 4, about: 'An actor. Trained under an oak. Please do not clap until the end.', hint: 'One of the sticks by the bottle blinks.' },
  { id: 'ambrose', kind: 'weevil', name: 'Ambrose', col: '#1f7d74', at: [17.3, -8.3], yaw: -1.5, voice: vo(210, 'sawtooth', { r: .8, d: .09, q: 4, b: .6 }), idle: 'manic', act: 'twist', about: 'Winds the evening. Has not slept since spring. Has never been finer.', hint: 'Somebody is looking after the big clock.' },
  { id: 'shelby', kind: 'shieldbug', name: 'Shelby', col: '#4c8517', at: [-32.5, -10.5], yaw: .6, voice: vo(500, 'sine', { r: .8, d: .09, e: .92 }), idle: 'sad', sp: 6, about: 'Has practised saying hello on a leaf. It went better with the leaf.', hint: 'Somebody is sitting alone, a long way out west, on a leaf.' },
  { id: 'nell', kind: 'earwig', name: 'Nell', col: '#a8542a', at: [32.0, -14.7], yaw: -1.1, voice: vo(280, 'triangle', { r: .8, d: .08 }), idle: 'sleepy', about: 'Mother of forty-one, and that is before you count Gerald.', hint: 'Somebody is keeping something warm beside the green bottle.' },
  { id: 'reggie', kind: 'fly', name: 'Reggie', col: '#2a6f66', at: [17.6, 29.6], yaw: -.6, voice: vo(180, 'sawtooth', { r: 1, d: .07, am: 48, q: 2.4 }), idle: 'grand', about: 'Food critic. One star. Is there any more?', hint: 'Somebody is reviewing the apple core.' },
  { id: 'halloway', kind: 'dragonfly', name: 'Captain Halloway', col: '#b8491c', at: [6.2, 28.6], yaw: -.3, voice: vo(160, 'square', { r: .6, d: .08, q: 1.6, b: .8, v: .8 }), idle: 'grand', sp: 5, about: 'Three hundred million years in the family. Flies with both eyes shut.', hint: 'Somebody in goggles is parked on a leaf, north of the light bulb.' },
  { id: 'marguerite', kind: 'butterfly', name: 'Marguerite', col: '#5a4bb0', at: [-4.2, 14.8], yaw: 0, voice: vo(560, 'sine', { r: .9, d: .10, e: 1.05 }), idle: 'grand', about: 'A star, darling. Three whole days. Misses being a sausage.', hint: 'Somebody very well dressed is on the plastic bricks.' },
  { id: 'clem', kind: 'ant', name: 'Clem', col: '#8a2f52', at: [-1, -22.8], yaw: -.6, voice: vo(200, 'triangle', { r: .7, d: .10, b: .8 }), idle: 'deadpan', about: 'Shepherd. That is Button. That is Button. That is also Button.', hint: 'Somebody is minding a flock, between the matchbox and the caps.' },
  { id: 'stilts', kind: 'harvestman', name: 'Stilts', col: '#a8641a', at: [-7, 24], yaw: 1, voice: vo(470, 'sine', { r: .6, d: .10, e: 1.04 }), idle: 'happy', sp: 4.2, near: 6.5, about: 'Eight legs. Gets on with six of them.', hint: 'Somebody passes overhead now and then. Look up.' },
  { id: 'wilf', kind: 'worm', name: 'Wilf', col: '#b0596b', at: [7.8, 19.4], yaw: -.5, voice: vo(130, 'sine', { r: .5, d: .13, e: .9, v: 1.3 }), idle: 'shy', about: 'Made the ground. Would love it if somebody said something.', hint: 'Somebody pops up north of the light bulb, but only for people who walk softly.' },
  { id: 'juno', kind: 'firefly', name: 'Juno', col: '#a86a00', at: [4.6, 10.4], yaw: -1.9, voice: vo(380, 'triangle', { r: .9, d: .06, q: 2 }), idle: 'deadpan', act: 'chin', about: 'Electrician. Who put this in? Look at it. Honestly.', hint: 'Somebody in a hard hat is frowning at the light bulb.' },
  { id: 'queue', pic: 'ant', kind: 'ant', name: 'The Queue', col: '#8a2f52', at: [-11, 21.5], yaw: 2.6, voice: vo(340, 'triangle', { r: 1, d: .06 }), idle: 'happy', about: 'Nobody in it knows what it is for. Please do not say so near the front.', hint: 'There is a line of people going to the lollipop. Naturally you could join it.' },
];

// Where everyone stands on the night
export const SEATS = { magda: [-2.7, -6.9, 3.0], otto: [2.7, -10.8, 3.0], tilly: [4.9, -11.5, 3.3], prudence: [-13, -5.4, 2.2], skip: [12.6, -3.2, -2.2], gus: [10.6, -7.6, -2.5], twig: [10, 3.2, -1.9], ambrose: [9.8, -11.4, -2.7], shelby: [2.6, -7.9, 3.3], nell: [-6.3, -6.9, 2.7], reggie: [-4.6, -10.8, 2.9], halloway: [-9.4, 2.6, 1.8], marguerite: [-10.4, -1.5, 2.0], clem: [-.4, -12.4, 3.1], stilts: [-15, -13, 2.5], wilf: [6.4, -9.2, -2.8], juno: [7.4, 6.6, -2.3], queue: [-7.6, -12.4, 2.8] };
export const STAGE = { bruno: [2.7, 2.1, 0], fenn: [-2.9, -.7, .25], fig: [-.1, 3.0, 0], odette: [-4.9, 8.4, .12], trio: [1.0, -1.7, 0], humphrey: [7.1, -.6, -.5] };

// What they get up to
export const HABITS = {
  otto: (o, dt) => chatter(o, dt, o.g.A.tilly), tilly: (o, dt) => chatter(o, dt, o.g.A.otto),
  crumpet: (o, dt) => { o.bug.chew = !o.busy && !o.path; if (R() < dt * .12) o.bug.bounce(.8); },
  prudence: (o, dt) => { o.bug.bow = .3 * sin(o.t * .7); o.bug.squash = 1 + .03 * sin(o.t * .7 + 1); },
  skip: (o, dt, d) => { if (d < 7 || o.path) return; if (R() < dt * .9) { const k = (o.id === 'skip' ? .5 : o.id === 'st0' ? 2.6 : 4.7) + (R() - .5) * 1.5, r = 3 + R() * 3.4; if (o.g.film && o.g.with?.kind === 'strider') return; o.walk(25 + r * cos(k), -27 + r * sin(k), 11); o.g.w.ripple(o.pos.x, o.pos.z, .7); } },
  gus: (o, dt, d) => { const L = [-34.6, 1.2], H = [-26.2, 2.7]; if (o.push === undefined) { o.push = 1; o.keepAct = true; } if (o.push === 1 && !o.path) { if (d < 5) { o.bug.act = 'hips'; return; } o.bug.act = 'push'; o.walk(H[0], H[1], 1.3).then(() => { o.push = 2; o.bug.feel = 'shock'; o.bug.act = 'chin'; o.pt = 0; }); } if (o.push === 3 && !o.path) o.push = 1; if (o.push === 2) { o.pt += dt; if (o.pt > 1.6 && !o.path) { o.bug.feel = 'think'; o.push = 3; o.bug.act = 'walk'; o.walk(L[0], L[1], 2.6).then(() => { o.push = 1; o.calm(); o.dir.copy(o.homeDir); }); } } },
  twig: (o, dt) => { o.bug.pose.roll = .05 * sin(o.t * .6); o.bug.mum = true; if (o.saw) o.bug.look = null; },
  ambrose: (o, dt) => { o.bug.pose.yaw = .25 * sin(o.t * 1.6); },
  shelby: (o, dt, d) => { if (!o.g.S.met.shelby) o.bug.tilt = -.12; if (o.pal) { const p = o.g.pl.pos; if (d > 4.4 && !o.path) { a.copy(p).sub(o.pos).setLength(d - 3); a.add(o.pos); o.walk(a.x, -a.z, d > 9 ? 8.4 : 6); } else if (o.path && d < 3) { o.path = null; o.arrive = null; } } },
  nell: (o, dt) => { if (R() < dt * .2) { o.bug.S.v_nod = 2.4; } },
  halloway: (o, dt) => { if (R() < dt * .25 && !o.air) o.fz = .5; o.fz = Math.max(0, (o.fz || 0) - dt); if (!o.air) o.bug.flap = damp(o.bug.flap, o.fz > 0 ? .6 : 0, 14, dt); },
  marguerite: (o, dt) => { o.bug.spread = .5 + .5 * sin(o.t * 1.1); },
  stilts: (o, dt, d) => { if (d < 7.5 && !o.path) return; patrol(o, [[-7, 24], [6, 23], [14, 8], [12, -14], [-4, -24], [-18, -14], [-22, 10]], 4.4); },
  wilf: (o, dt, d) => { const s = o.g.pl.speed, B = o.bug; if (d < 9 && s > 6.5 && !o.g.S.met.wilf) o.hide = 2.4; o.hide = Math.max(0, (o.hide || 0) - dt); const w = o.hide > 0 ? 0 : 1; if (w < .5 && B.rise > .9) { o.g.snd.pop(); B.feel = 'shock'; } B.rise = damp(B.rise ?? 1, w, w ? 2 : 12, dt); if (B.rise > .95 && B.feel === 'shock') B.feel = o.idle; o.gone = B.rise < .5; },
  juno: (o, dt) => { if (R() < dt * .15) { o.bug.act = o.bug.act === 'chin' ? 'point' : 'chin'; } },
};

for (const e of ROSTER) e.pic ||= e.kind;
