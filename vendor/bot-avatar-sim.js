// BotAvatarSim from bot-avatars 0.2.2. See bot-avatar-LICENSE.txt.
const v0 = ["default", "working", "sleeping"], D0 = 0.68, lr = 26, gc = 0.2, aa = { height: lr, time: D0, stretch: 1, squash: 1.15, squashTime: 0.37, squashEase: "pulse", groundTime: 0.11, groundEase: "pulse", riseTime: 0.33, riseEase: "pulse", clickSquashTime: 0.24, spin: 1, lean: 6, every: 8, land: 0 }, hr = (t, n) => n ? t.clickSquashTime : gc * t.time, ue = (t, n) => hr(t, n) + t.time + fr[t.squashEase] * (n ? t.clickSquashTime : t.squashTime) + Math.max(0, t.groundTime) + t.riseTime + Math.max(0, t.land) + 0.05, fr = { sharp: 0, pulse: 2 / 7, soft: 0.5, bouncy: 0.144 }, ra = (t, n) => {
  if (t <= 0) return 1;
  if (t >= 1) return 0;
  switch (n) {
    case "sharp":
      return (1 - t) * (1 - t);
    case "soft":
      return 0.5 + 0.5 * Math.cos(Math.PI * t);
    case "bouncy":
      return Math.exp(-3.2 * t) * Math.cos(5.4 * t) - t * t * t * 0.026;
    default: {
      const o = 4.2 * t;
      return (1 + o) * Math.exp(-o) - t * t * t * 0.078;
    }
  }
}, ca = (t, n) => 1 + 0.25 * ur(t, n), ur = (t, n) => {
  if (t <= 0 || t >= 1) return 0;
  let o;
  switch (n) {
    case "sharp":
      o = (1 - t) * (1 - t);
      break;
    case "soft":
      o = Math.sin(Math.PI * t) ** 2;
      break;
    case "bouncy":
      o = Math.exp(-3.15 * t) * Math.sin(8.43 * t) / 0.596;
      break;
    default: {
      const a = 7 * t;
      o = a * a * Math.exp(2 - a) / 4;
    }
  }
  const s = t > 0.85 ? 1 - (t - 0.85) / 0.15 : 1;
  return o * s * s * (3 - 2 * s);
}, de = (t) => Math.exp(-Math.pow(Math.min(Math.abs(t), Math.abs(t - 1)) / 0.11, 2)), Bn = Math.PI / 180, ds = Math.PI * 2, bc = { default: 1.2, working: 0.7, sleeping: 1.4 }, Ac = 1;
function Cc(t) {
  let n = t * 2654435761 >>> 0 || 1;
  return () => {
    n = n + 1831565813 >>> 0;
    let o = n;
    return o = Math.imul(o ^ o >>> 15, o | 1), o ^= o + Math.imul(o ^ o >>> 7, o | 61), ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function Ps(t, n, o, s) {
  return t + (n - t) * (1 - Math.exp(-o * s));
}
const n0 = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, wc = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);
class o0 {
  /* A channel that picks a new target now and then and moves to it. The
     head channels move as a lightly damped spring — the turn starts and
     ends softly, the way a head does — while the eyes dart with an
     exponential approach, the way eyes do. */
  constructor(n, o, s, a, e, r = !1) {
    this.rand = n, this.amp = o, this.holdMin = s, this.holdMax = a, this.rate = e, this.spring = r, this.value = 0, this.vel = 0, this.target = 0, this.next = 0;
  }
  update(n, o) {
    if (n >= this.next && (this.target = (this.rand() * 2 - 1) * this.amp, this.next = n + this.holdMin + this.rand() * (this.holdMax - this.holdMin)), this.spring) {
      const s = this.rate * 1.6, a = 0.9;
      this.vel += (s * s * (this.target - this.value) - 2 * a * s * this.vel) * o, this.value += this.vel * o;
    } else this.value = Ps(this.value, this.target, this.rate, o);
  }
  /** aim at a value and stay there: the rig picks the next one */
  aim(n) {
    this.target = n, this.next = 1 / 0;
  }
  set(n, o, s, a) {
    this.amp = n, this.holdMin = o, this.holdMax = s, this.rate = a, this.next = 0;
  }
}
class s0 {
  constructor(n) {
    this.duration = n, this.p = -1;
  }
  fire() {
    this.p = 0;
  }
  get active() {
    return this.p >= 0;
  }
  update(n) {
    this.p < 0 || (this.p += n / this.duration, this.p >= 1 && (this.p = -1));
  }
}
const ia = 35 * Bn, la = 14 * Bn, ha = 3.2 * Bn, fa = 2.6, xc = 4.4, dr = {
  default: { pitch: 0, roll: 0, y: 0, lookX: 0, lookY: 0 },
  working: { pitch: 5 * Bn, roll: 0, y: 0, lookX: 0, lookY: 0 },
  sleeping: { pitch: -16 * Bn, roll: 6 * Bn, y: 3, lookX: 0, lookY: 1 }
};
class kc {
  constructor(n, o = "default") {
    this.pose = { yaw: 0, pitch: 0, roll: 0, x: 0, y: 0, sx: 1, sy: 1, eyeOpen: 1, blinkL: 0, blinkR: 0, lookX: 0, lookY: 0, breath: 0, laugh: 0, whirl: 0, whirlAngle: 0, w: [1, 0, 0] }, this.state = "default", this.t = 0, this.wFrom = [1, 0, 0], this.tr = 1, this.trDuration = 1.2, this.blink = new s0(0.17), this.blinkAgain = !1, this.dart = new s0(0.12), this.dartX = 0, this.dartY = 0, this.flip = new s0(ue(aa, !1)), this.flipPoked = !1, this.jump = { ...aa }, this.flipSide = 1, this.nod = new s0(1.7), this.hopPhase = 0, this.hopCount = 0, this.hopGain = 0, this.laughEv = new s0(0.8), this.prevYaw = 0, this.jelly = 0, this.jellyV = 0, this.gazeLead = 0, this.gazeDir = [0, 0], this.gazeAt = 0, this.turnK = 1, this.breathPhase = 0, this.ptrX = 0, this.ptrY = 0, this.ptrS = 0, this.ptrTargetX = 0, this.ptrTargetY = 0, this.ptrTargetS = 0, this.baseYaw = 0, this.rand = Cc(Math.floor(n * 1e6) + 1);
    const s = this.rand;
    this.yawW = new o0(s, 36 * Bn, 1.1, 2.6, 3, !0), this.pitchW = new o0(s, 10 * Bn, 1.1, 2.6, 2.6, !0), this.rollW = new o0(s, 5 * Bn, 1.6, 3.2, 2, !0), this.lookXW = new o0(s, 3.6, 0.5, 2, 14), this.lookYW = new o0(s, 2.4, 0.5, 2, 14), this.t = s() * 10, this.hopPhase = s(), this.breathPhase = s(), this.blinkAt = this.t + 1 + s() * 3, this.flipAt = this.nextFlip(this.t, 1), this.nodAt = this.t + 3 + s() * 4, this.dartAt = this.t + 1 + s() * 2, this.laughAt = this.t + 0.6 + s() * 1.5, this.setState(o, !0);
  }
  setState(n, o = !1) {
    if (n === this.state && !o) return;
    const s = this.state;
    this.state = n;
    const a = this.pose.w;
    if (o) {
      for (let e = 0; e < 3; e++) a[e] = v0[e] === n ? 1 : 0;
      this.tr = 1;
    } else
      this.wFrom = [a[0], a[1], a[2]], this.tr = 0, this.trDuration = s === "sleeping" ? Ac : bc[n];
    switch (n) {
      case "default":
        this.yawW.set(ia, 2.6, 5.4, 2), this.pitchW.set(la, 2.8, 5.8, 1.8), this.rollW.set(ha, 3.4, 6.6, 1.5), this.gazeAt = 0, this.gazeDir = [0, 0], this.lookXW.set(3.6, 0.6, 2.2, 13), this.lookYW.set(2.4, 0.6, 2.2, 13), this.flipAt = this.nextFlip(this.t, 0.6);
        break;
      case "working":
        this.yawW.set(16 * Bn, 0.9, 1.8, 4), this.pitchW.set(3 * Bn, 1.2, 2.4, 3), this.rollW.set(0, 1, 2, 3), this.lookXW.set(2, 0.5, 1.2, 12), this.lookYW.set(1, 0.5, 1.2, 12), this.hopPhase = 0, this.hopCount = 0, this.laughAt = this.t + 0.5 + this.rand() * 1.2;
        break;
      case "sleeping":
        this.yawW.set(7 * Bn, 3, 6, 0.7), this.pitchW.set(3 * Bn, 3, 6, 0.7), this.rollW.set(2 * Bn, 3, 6, 0.6), this.lookXW.set(0, 2, 4, 2), this.lookYW.set(0, 2, 4, 2), this.nodAt = this.t + 2.5 + this.rand() * 4;
        break;
    }
  }
  /** Where the pointer is, relative to the head (−1 … 1 across a head
      width), and how strongly to follow it (0 lets go). */
  setPointer(n, o, s) {
    this.ptrTargetX = Math.max(-1.2, Math.min(1.2, n)), this.ptrTargetY = Math.max(-1.2, Math.min(1.2, o)), this.ptrTargetS = Math.max(0, Math.min(1, s));
  }
  /** A hop and a full turn, right now, whatever the state. */
  poke() {
    this.flip.active && this.flip.p < 0.6 || (this.flipPoked = !0, this.flip.duration = ue(this.jump, !0), this.flipSide = this.rand() < 0.5 ? -1 : 1, this.flip.fire(), this.flipAt = this.nextFlip(this.t, 1.1));
  }
  /** How far the head turns to the side while idle: 1 as the gaze has
      it, 0 keeps it facing forward. */
  setTurn(n) {
    const o = Math.max(0, n);
    o !== this.turnK && (this.turnK = o, this.state === "default" && (this.gazeAt = 0));
  }
  /** The jump's numbers; any subset. */
  setJump(n) {
    const o = this.jump.every;
    Object.assign(this.jump, n), n.every !== void 0 && n.every !== o && (this.flipAt = this.nextFlip(this.t, 1));
  }
  /* Where the head looks next. From a corner it mostly swings straight
     across to the opposite one — top right, stay, bottom left — now and
     then only sideways, or back to the middle for a beat. */
  nextGaze() {
    const n = this.rand, [o, s] = this.gazeDir;
    if (o !== 0 || s !== 0) {
      const e = n();
      return e < 0.66 ? [-o, -s] : e < 0.85 ? [-o, s] : [0, 0];
    }
    const a = [
      [1, -1],
      [-1, 1],
      [-1, -1],
      [1, 1]
    ];
    return a[Math.floor(n() * a.length)];
  }
  /** when the next idle jump is due: `every` seconds, give or take 40 % */
  nextFlip(n, o) {
    const s = this.jump.every;
    return s > 0 ? n + s * o * (0.625 + this.rand() * 0.75) : 1 / 0;
  }
  /** Advance by `dt` seconds (already scaled by the speed). */
  update(n) {
    n = Math.min(n, 0.05), this.t += n;
    const o = this.t, s = this.pose, a = s.w;
    if (this.tr < 1) {
      this.tr = Math.min(1, this.tr + n / this.trDuration);
      const P = wc(this.tr);
      for (let q = 0; q < 3; q++) {
        const V = v0[q] === this.state ? 1 : 0;
        a[q] = this.wFrom[q] + (V - this.wFrom[q]) * P;
      }
    }
    const [e, r, i] = a, l = { pitch: 0, roll: 0, y: 0, lookX: 0, lookY: 0 };
    for (let P = 0; P < 3; P++) {
      const q = dr[v0[P]];
      l.pitch += q.pitch * a[P], l.roll += q.roll * a[P], l.y += q.y * a[P], l.lookX += q.lookX * a[P], l.lookY += q.lookY * a[P];
    }
    if (this.state === "default" && o >= this.gazeAt) {
      const [P, q] = this.nextGaze();
      this.gazeDir = [P, q];
      const V = 0.84 + this.rand() * 0.16;
      this.yawW.aim(P * ia * V * this.turnK), this.pitchW.aim(q * la * V), this.rollW.aim(P * ha * V * this.turnK), this.gazeAt = o + fa + this.rand() * (xc - fa);
    }
    this.yawW.update(o, n), this.pitchW.update(o, n), this.rollW.update(o, n), this.lookXW.update(o, n), this.lookYW.update(o, n), this.ptrS = Ps(this.ptrS, this.ptrTargetS, 8, n), this.ptrX = Ps(this.ptrX, this.ptrTargetX, 14, n), this.ptrY = Ps(this.ptrY, this.ptrTargetY, 14, n);
    const h = this.ptrS, d = 1 - 0.75 * h;
    this.baseYaw = Ps(this.baseYaw, this.yawW.value * d + 22 * Bn * this.ptrX * h, 5, n);
    const u = l.pitch + this.pitchW.value * d - 12 * Bn * this.ptrY * h, c = l.roll + this.rollW.value * d, f = l.y, b = l.lookX + this.lookXW.value * d + 4.5 * this.ptrX * h, M = l.lookY + this.lookYW.value * d + 3 * this.ptrY * h;
    let y = 0, m = 0, A = 1, g = 1, I = 0, x = 0, p = 0, k = 0, L = 0, S = 0, O = 0, F = 0;
    const W = (P, q, V) => {
      const bt = Math.min(1, Math.max(0, (V - P) / (q - P)));
      return bt * bt * (3 - 2 * bt);
    }, C = (P) => W(0.1, 0.26, P) * (1 - W(0.66, 0.9, P)), $ = (P) => ds * (1.5 * P + 0.9 * n0(P));
    if (o >= this.blinkAt && !this.blink.active && e + r > 0.5 && (this.blink.fire(), this.blinkAgain = !this.blinkAgain && this.rand() < 0.22, this.blinkAt = o + (this.blinkAgain ? 0.28 : 2.2 + this.rand() * 2.6)), this.blink.update(n), this.blink.active && (p = Math.sin(Math.PI * this.blink.p)), o >= this.dartAt && !this.dart.active && e + r > 0.5 && (this.dart.fire(), this.dartX = (this.rand() * 2 - 1) * 4, this.dartY = (this.rand() * 2 - 1) * 2, this.dart.duration = 0.25 + this.rand() * 0.45, this.dartAt = o + 1.2 + this.rand() * 2.6), this.dart.update(n), this.dart.active) {
      const P = this.dart.p, q = P < 0.15 ? P / 0.15 : P > 0.8 ? (1 - P) / 0.2 : 1;
      k += this.dartX * q * (e + r), L += this.dartY * q * (e + r);
    }
    if (this.state === "default" && o >= this.flipAt && !this.flip.active && (this.flipPoked = !1, this.flip.duration = ue(this.jump, !1), this.flipSide = this.rand() < 0.5 ? -1 : 1, this.flip.fire(), this.flipAt = this.nextFlip(o, 1)), this.flip.update(n), this.flip.active) {
      const P = this.jump, q = hr(P, this.flipPoked), V = (this.flip.p * this.flip.duration - q) / P.time, bt = Math.min(1, Math.max(0, V)), G = Math.sin(Math.PI * bt);
      y += ds * P.spin * n0(bt), m -= P.height * G;
      const N = (V - 1) * P.time - P.land, dt = this.flipPoked ? P.clickSquashTime : P.squashTime, at = (wt) => this.flipPoked ? wt * wt * (3 - 2 * wt) : de(wt - 1), At = Math.max(0, P.groundTime), D = fr[P.squashEase] * dt, ft = N - D - At, Yt = N <= D ? ur(N / dt, P.squashEase) : ft <= 0 ? ca((N - D) / At, P.groundEase) : ra(ft / P.riseTime, P.riseEase), _ = (V < 0 ? at(Math.max(0, 1 + V * P.time / q)) : N > 0 ? Yt : V < 0.2 ? de(V) : 0) * P.squash;
      A += 0.16 * _ - 0.06 * G * P.stretch, g += -0.18 * _ + 0.09 * G * P.stretch, x += this.flipSide * P.lean * Bn * G, P.spin > 0 && (S = Math.max(S, G), O = Math.max(O, C(bt)), F = $(bt));
    }
    const T = this.jump, E = Math.max(0, T.groundTime), z = E + T.riseTime;
    if (this.state === "working" && (this.hopGain = r), this.hopGain > 0.02 && (this.state === "working" || this.hopPhase > 0)) {
      this.hopPhase += n / D0, this.hopPhase >= 1 && (this.state === "working" ? (this.hopPhase -= 1, this.hopCount += 1) : (this.hopPhase - 1) * D0 >= z && (this.hopPhase = 0, this.hopGain = 0));
      const P = this.hopGain, q = Math.min(1, this.hopPhase), V = Math.sin(Math.PI * q), bt = this.hopCount % 3 === 2;
      m -= (bt ? lr : 18) * V * P;
      const N = this.state !== "working" && this.hopPhase > 1 ? (this.hopPhase - 1) * D0 : -1, dt = N < 0 ? de(this.hopPhase) : N < E ? ca(N / E, T.groundEase) : ra((N - E) / T.riseTime, T.riseEase);
      A += (0.16 * dt - 0.06 * V) * P, g += (-0.18 * dt + 0.09 * V) * P, bt && (y += ds * n0(q) * P, S = Math.max(S, V * P), C(q) * P > O && (O = C(q) * P, F = $(q))), x += (this.hopCount % 2 === 0 ? 1 : -1) * 6 * Bn * V * P;
    }
    if (this.state === "working" && o >= this.laughAt && !this.laughEv.active && (this.laughEv.fire(), this.laughEv.duration = 0.6 + this.rand() * 0.5, this.laughAt = o + 1.6 + this.rand() * 2.2), this.laughEv.update(n), this.laughEv.active) {
      const P = this.laughEv.p;
      S = Math.max(S, P < 0.18 ? P / 0.18 : P > 0.78 ? (1 - P) / 0.22 : 1);
    }
    if (this.state === "sleeping" && o >= this.nodAt && !this.nod.active && (this.nod.fire(), this.nodAt = o + 4 + this.rand() * 4), this.nod.update(n), this.nod.active) {
      const P = this.nod.p, q = P < 0.72 ? n0(P / 0.72) : 1 - n0((P - 0.72) / 0.28);
      I -= 13 * Bn * q * i;
    }
    this.breathPhase += n / (3.6 + 1.2 * i);
    const B = Math.sin(this.breathPhase * ds);
    s.breath = B, A += B * (8e-3 + 0.014 * i), g += B * (0.012 + 0.02 * i);
    const R = Math.sin(o * ds / 3.4) * 2 * (1 - i);
    s.yaw = this.baseYaw + y;
    let Y = this.baseYaw - this.prevYaw;
    Y = ((Y + Math.PI) % ds + ds) % ds - Math.PI, this.prevYaw = this.baseYaw;
    const et = n > 0 ? Math.abs(Y) / n : 0, ht = n > 0 ? Math.max(-2.2, Math.min(2.2, Y / n * 2.4)) : 0;
    this.gazeLead = Ps(this.gazeLead, ht, 9, n);
    const Et = Math.min(0.22, 0.055 * et), Pt = 16, Ot = 0.45;
    this.jellyV += (Pt * Pt * (Et - this.jelly) - 2 * Ot * Pt * this.jellyV) * n, this.jelly += this.jellyV * n;
    const Gt = Math.max(-0.08, Math.min(0.28, this.jelly)) * 0.6;
    A *= 1 + Gt, g *= 1 - 0.55 * Gt, s.pitch = u + I, s.roll = c + x, s.x = 0, s.y = f + m + R, s.sx = A, s.sy = g, s.eyeOpen = 1, s.laugh = Ps(s.laugh, S, 30, n), s.blinkL = p, s.blinkR = p, s.lookX = b + k + this.gazeLead, s.lookY = M + L, s.whirl = O, s.whirlAngle = F;
  }
}
export { kc as BotAvatarSim };
