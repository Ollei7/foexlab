/* Werkzeug „vorhersage“ (Kapitel 5, Hypothese zu Aufbau 2 und 3): zwei Prozentwerte für Detektor 1 und 2.
   Plus/Minus-Knöpfe in 5er-Schritten (wie simulation.js), der zweite Wert ergänzt immer auf 100 %.
   Mit koinzidenz="ja" (v3, 24.11.2026, Aufbau 2): drei Werte „nur Detektor 1“, „nur Detektor 2“, „beide gleichzeitig (Koinzidenz)“,
   ohne Ergänzen (wie simulation.js, .pred.p3); erledigt, wenn die drei zusammen 100 % ergeben.
   Wert: {p1, p2} bzw. {p1, p2, pk} (Zahlen oder null). Gilt als Hypothese: wird nach der Messung festgehalten (schreibschutz). */
(function (root) {
  const FX = root.FX, M = FX.mzi, h = M.h;
  const SCHRITT = 5;

  const zahl = (x) => (typeof x === 'number' && isFinite(x) ? Math.max(0, Math.min(100, Math.round(x))) : null);
  const drei = (w) => !!w && Object.prototype.hasOwnProperty.call(w, 'pk');
  const fuelle = (w, k3) => {
    const p1 = zahl(w && w.p1), p2 = zahl(w && w.p2);
    if (k3) return { p1, p2, pk: zahl(w && w.pk) };
    return p1 !== null && p2 !== null ? { p1, p2 } : { p1: null, p2: null };
  };
  const NAMEN = { 1: 'Detektor 1', 2: 'Detektor 2' };
  const NAMEN3 = { 1: 'nur Detektor 1', 2: 'nur Detektor 2', k: 'beide gleichzeitig (Koinzidenz)' };

  function init(el) {
    if (el._vhLaden) return;   // schon aufgebaut
    const flaeche = el.querySelector('.fx-werkzeug-flaeche'), k = M.konfig(el), k3 = k.koinzidenz === 'ja';
    const dets = k3 ? [1, 2, 'k'] : [1, 2], namen = k3 ? NAMEN3 : NAMEN;
    let s = fuelle(null, k3), fest = false;
    const eing = {}, minus = {}, plus = {};

    /* Wert des Detektors d setzen; ohne Koinzidenz ergänzt der andere auf 100 (null = Eingabe leer) */
    function setze(d, v) {
      s['p' + d] = v;
      if (!k3) { const o = d === 1 ? 2 : 1; s['p' + o] = v === null ? null : 100 - v; }
      zeige();
    }
    function zeige() {
      dets.forEach((d) => { eing[d].value = s['p' + d] === null ? '' : s['p' + d]; });
    }
    function zeile(d) {
      eing[d] = h('input', { type: 'number', min: 0, max: 100, step: SCHRITT, inputmode: 'numeric', placeholder: '%', 'aria-label': namen[d] + ' in Prozent' });
      eing[d].addEventListener('input', () => {
        if (fest) return;
        const roh = eing[d].value; setze(d, roh === '' || isNaN(Number(roh)) ? null : zahl(Number(roh)));
        if (roh !== '' && String(s['p' + d]) !== roh) eing[d].value = s['p' + d];   // auf 0–100 begrenzt zurückschreiben
      });
      const knopf = (delta, text, label) => {
        const b = h('button', { type: 'button', 'class': 'fx-knopf', 'data-d': delta, 'aria-label': label, onclick: () => {
          if (fest) return;
          setze(d, Math.max(0, Math.min(100, (s['p' + d] || 0) + delta))); M.melde(el);
        } }, text);
        return b;
      };
      minus[d] = knopf(-SCHRITT, '−', SCHRITT + ' % weniger'); plus[d] = knopf(SCHRITT, '+', SCHRITT + ' % mehr');
      return h('div', { 'class': 'mzi-pred-zeile', 'data-det': d }, h('span', { 'class': 'mzi-pred-name' }, namen[d]),
        minus[d], eing[d], h('span', { 'class': 'mzi-pred-einheit' }, '%'), plus[d]);
    }
    const skizze = k.skizze;   // z. B. "a2": Zeichnung des Aufbaus, damit die Hypothese den Aufbau vor Augen hat
    if (skizze) { const z = h('div', { 'class': 'mzi-zeichnung mzi-skizze-klein' }); z.innerHTML = M.aufbauSVG(skizze, { c1: 0, c2: 0, d: 0, src: false }); flaeche.appendChild(z); }
    flaeche.appendChild(h('div', { 'class': 'mzi-pred' + (k3 ? ' mzi-p3' : '') }, dets.map(zeile)));

    el._vhWert = () => (k3 ? { p1: s.p1, p2: s.p2, pk: s.pk } : { p1: s.p1, p2: s.p2 });
    el._vhLaden = (w) => { s = fuelle(w, k3); zeige(); };
    el._vhSchutz = (an) => {
      fest = !!an;
      dets.forEach((d) => { eing[d].readOnly = fest; minus[d].disabled = fest; plus[d].disabled = fest; });
    };
    zeige();
  }

  const istZahl = (x) => typeof x === 'number';
  FX.felder.registriere('vorhersage', {
    hypothese: true,
    init: init,
    laden: (el, w) => { if (!el._vhLaden) init(el); el._vhLaden(w); },
    wert: (el) => { if (!el._vhWert) init(el); return el._vhWert(); },
    leer: (w) => (drei(w)
      ? !(istZahl(w.p1) && istZahl(w.p2) && istZahl(w.pk) && w.p1 + w.p2 + w.pk === 100)
      : !(w && istZahl(w.p1) && istZahl(w.p2) && w.p1 + w.p2 === 100)),
    schreibschutz: (el, an) => { if (!el._vhSchutz) init(el); el._vhSchutz(an); },
    protokoll: (el, w) => [{ typ: 'text', text: drei(w)
      ? 'nur Detektor 1: ' + w.p1 + ' % · nur Detektor 2: ' + w.p2 + ' % · Koinzidenz: ' + w.pk + ' %'
      : 'Detektor 1: ' + (w && w.p1) + ' % · Detektor 2: ' + (w && w.p2) + ' %' }]
  });
})(typeof self !== 'undefined' ? self : this);
