// Pure maths used by the calculators. No page code here, so it can be tested with Node.
(function (root) {
  const C = {};
  const mod = (a, n) => ((a % n) + n) % n;
  C.mod = mod;
  C.gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  C.isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

  // Forward Euclid: every line is  big = q x small + rem
  C.euclid = (phi, e) => {
    const rows = []; let a = phi, b = e;
    while (b) { const q = Math.floor(a / b), r = a - q * b; rows.push({ a, q, b, r }); a = b; b = r; }
    return { rows, gcd: a };
  };
  // Back substitution lines, each equal to 1:  1 = x*X + y*Y
  C.backSub = (phi, e) => {
    const { rows, gcd } = C.euclid(phi, e);
    if (gcd !== 1) return { gcd, lines: [], d: null };
    if (e === 1) return { gcd, lines: [], d: 1 };
    const use = rows.slice(0, -1); // drop the last row, whose remainder is 0
    let i = use.length - 1, x = 1, y = -use[i].q;
    const lines = [{ x, X: use[i].a, y, Y: use[i].b }];
    for (i--; i >= 0; i--) {
      // Y of the line above is this row's remainder: r = a - q*b
      [x, y] = [y, x - use[i].q * y];
      lines.push({ x, X: use[i].a, y, Y: use[i].b });
    }
    return { gcd, lines, coef: y, d: mod(y, phi) };
  };
  // Square and multiply with every step kept
  C.powSteps = (base, exp, n) => {
    const sq = []; let v = mod(base, n), p = 1;
    while (p <= exp) { sq.push({ p, v }); const raw = v * v; v = raw % n; p *= 2; sq[sq.length - 1].nextRaw = raw; }
    const need = []; let left = exp;
    for (let i = sq.length - 1; i >= 0; i--) if (sq[i].p <= left) { need.push(sq[i]); left -= sq[i].p; }
    const mul = []; let acc = exp === 0 ? 1 % n : need[0].v;
    for (let i = 1; i < need.length; i++) { const raw = acc * need[i].v, r = raw % n; mul.push({ a: acc, b: need[i].v, raw, r }); acc = r; }
    return { sq, need, mul, result: acc };
  };
  C.rsa = (p, q, e, M) => {
    const n = p * q, phi = (p - 1) * (q - 1), bs = C.backSub(phi, e);
    if (bs.d === null) return { n, phi, gcd: bs.gcd, d: null };
    const enc = C.powSteps(M, e, n), dec = C.powSteps(enc.result, bs.d, n);
    return { n, phi, gcd: 1, bs, d: bs.d, enc, dec, C: enc.result, back: dec.result };
  };
  C.dh = (p, g, a, b) => {
    const A = C.powSteps(g, a, p), B = C.powSteps(g, b, p);
    return { A: A.result, B: B.result, stepsA: A, stepsB: B, KA: C.powSteps(B.result, a, p), KB: C.powSteps(A.result, b, p) };
  };
  C.password = (chars, len, rate) => { const N = Math.pow(chars, len); return { N, worst: N / rate, avg: N / rate / 2 }; };
  C.humanTime = s => {
    if (s < 1) return 'less than 1 second';
    const u = [[3.15e7, 'years'], [86400, 'days'], [3600, 'hours'], [60, 'minutes'], [1, 'seconds']];
    for (const [k, w] of u) if (s >= k) { const x = s / k; return (x >= 1e6 ? x.toExponential(1).replace('e+', ' × 10^') : x >= 100 ? Math.round(x).toLocaleString('en-US') : (Math.round(x * 10) / 10)) + ' ' + w; }
  };
  C.amp = (req, res, mbps) => { const af = res / req; return { af, mbps: mbps * af, gbps: mbps * af / 1000 }; };
  C.risk = (av, ef, aro, aro2, acs) => { const sle = av * ef, ale = sle * aro, ale2 = sle * aro2; return { sle, ale, ale2, cba: ale - ale2 - acs }; };
  // CVSS v3.1 base score, from the FIRST specification
  C.cvss = m => {
    const AV = { N: .85, A: .62, L: .55, P: .2 }[m.AV], AC = { L: .77, H: .44 }[m.AC], UI = { N: .85, R: .62 }[m.UI];
    const PR = (m.S === 'C' ? { N: .85, L: .68, H: .5 } : { N: .85, L: .62, H: .27 })[m.PR], I = { H: .56, L: .22, N: 0 };
    const iss = 1 - (1 - I[m.C]) * (1 - I[m.I]) * (1 - I[m.A]);
    const impact = m.S === 'C' ? 7.52 * (iss - .029) - 3.25 * Math.pow(iss - .02, 15) : 6.42 * iss;
    const expl = 8.22 * AV * AC * PR * UI;
    if (impact <= 0) return 0;
    const raw = Math.min(m.S === 'C' ? 1.08 * (impact + expl) : impact + expl, 10);
    const n = Math.round(raw * 100000); // spec's roundup, safe from float errors
    return n % 10000 === 0 ? n / 100000 : (Math.floor(n / 10000) + 1) / 10;
  };
  C.cvssName = s => s === 0 ? 'None' : s < 4 ? 'Low' : s < 7 ? 'Medium' : s < 9 ? 'High' : 'Critical';
  // First matching rule wins (rule base from the Week 10-12 deck)
  C.firewall = (src, dst, port) => {
    const servers = ['web', 'mail', 'db'];
    const rules = [
      () => src === 'internet' && dst === 'web' && port === 443,
      () => src === 'internet' && dst === 'mail' && port === 25,
      () => src === 'web' && dst === 'db' && port === 5432,
      () => src === 'admin' && servers.includes(dst) && port === 22,
      () => src === 'staff' && (port === 80 || port === 443),
      () => true];
    const i = rules.findIndex(r => r()); return { rule: i + 1, allow: i < 5 };
  };
  // One flipped bit in a CBC message. where: 0 = IV, 1..n = that cipher block
  C.cbcError = (n, where) => Array.from({ length: n }, (_, k) => { const i = k + 1; return i === where ? 'garbled' : i === where + 1 ? 'bit' : 'ok'; });
  root.CALC = C;
  if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
