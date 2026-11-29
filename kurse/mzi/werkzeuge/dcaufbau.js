/* Werkzeug „dcaufbau“ (Kapitel 3, So funktioniert das Experiment): Aufbau des Delayed-Choice-Experiments mit Zeitleiste, ohne Messung.
   Zeigt nur die Bauteile (Strahlteiler 2 schaltbar, Zufallsgenerator) und die Zeitleiste eines Photons. Kein Wert, nicht im Protokoll.
   v3 (24.11.2026): Mit modus="a1" | "a2" | "a3" nur die Zeichnung dieses Aufbaus, ohne Zeitleiste (Aufbau 1 hat keine Messung mehr). */
(function (root) {
  const FX = root.FX, M = FX.mzi, h = M.h;

  function init(el) {
    if (el._dcaLaden) return;   // schon aufgebaut
    const flaeche = el.querySelector('.fx-werkzeug-flaeche'), zeichnung = h('div', { 'class': 'mzi-zeichnung' });
    const modus = M.konfig(el).modus;
    if (modus === 'a1' || modus === 'a2' || modus === 'a3') {
      zeichnung.innerHTML = M.aufbauSVG(modus, { c1: 0, c2: 0, d: 0, src: false });
      flaeche.appendChild(h('div', { 'class': 'fx-mzi-lab mzi-einspaltig' }, zeichnung));
    } else {
      const zl = M.zeitleiste();
      zeichnung.innerHTML = M.aufbauSVG('dc', { choice: null, caption: 'wartet' });
      flaeche.appendChild(h('div', { 'class': 'fx-mzi-lab mzi-einspaltig' }, zeichnung, zl.el));
    }
    el._dcaLaden = true;
  }

  FX.felder.registriere('dcaufbau', {
    init: init,
    laden: (el) => { if (!el._dcaLaden) init(el); },
    wert: () => ({}),
    leer: () => false,
    ohneProtokoll: true
  });
})(typeof self !== 'undefined' ? self : this);
