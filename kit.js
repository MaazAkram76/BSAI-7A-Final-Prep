// Small building blocks shared by every subject file.
(function () {
  const subjects = [], tools = {};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => Number(n).toLocaleString('en-US', { maximumFractionDigits: 4 });

  // Text blocks
  const steps = a => `<ol class="steps">${a.map(([t, b]) => `<li><b>${t}</b><div>${b}</div></li>`).join('')}</ol>`;
  const key = h => `<p class="key">${h}</p>`;
  const trap = (...a) => `<div class="trap"><b>Mistakes that lose marks</b><ul>${a.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  const proof = (t, a, plain) => `<section class="proof"><h3>${plain ? '' : 'Proof: '}${t}</h3>${steps(a)}</section>`;
  const words = a => `<dl class="words">${a.map(([w, m]) => `<div><dt>${w}</dt><dd>${m}</dd></div>`).join('')}</dl>`;
  const table = (head, rows) => `<div class="tw"><table class="stack"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(head[i].replace(/<[^>]+>/g, ''))}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;

  // Diagrams. Colours come from CSS classes: b (plain), hot (blue), bad (red), ok (yellow)
  const box = (x, y, w, h, t, c = '') => {
    const L = [].concat(t), y0 = y + h / 2 - (L.length - 1) * 8 + 4.5;
    return `<rect class="b ${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>` + L.map((s, i) => `<text class="${c ? 't-' + c : ''}" x="${x + w / 2}" y="${y0 + i * 16}" text-anchor="middle">${s}</text>`).join('');
  };
  const arr = (x1, y1, x2, y2, t = '', c = '', dx = 0, dy = -7) => `<line class="a ${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#ah${c})"/>` + (t ? `<text class="s" x="${(x1 + x2) / 2 + dx}" y="${(y1 + y2) / 2 + dy}" text-anchor="middle">${t}</text>` : '');
  const txt = (x, y, t, a = 'middle', c = '') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
  const fig = (w, h, inner, cap) => `<figure><div class="fw"><svg viewBox="0 0 ${w} ${h}" style="min-width:${Math.round(w * 0.93)}px" role="img" aria-label="${esc(cap.replace(/<[^>]+>/g, ''))}">${inner}</svg></div><figcaption>${cap}</figcaption></figure>`;

  // Interactive tools: fields in, HTML out
  const tool = (id, o) => { tools[id] = o; return `<div class="tool" data-tool="${id}"></div>`; };

  window.PREP = { subjects, tools, add: s => subjects.push(s) };
  window.K = { esc, fmt, steps, key, trap, proof, words, table, list, box, arr, txt, fig, tool };
})();
