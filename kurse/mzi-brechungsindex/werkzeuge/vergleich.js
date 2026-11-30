/* Werkzeug „vergleich“ (Kapitel 5, Klassisch und quantenphysikalisch): Vergleichstabelle mit fünf Zeilen und je einem Feld
   „klassisch“ und „quantenphysikalisch“. Zeilen und Spaltenköpfe aus „MZI Kurs Test v3/Technik/vorlage.html“ (k1-vgl).
   Wert: { zellen: { '<zeile>-k': Text, '<zeile>-q': Text } }. Erledigt, wenn jedes Feld mindestens 2 Zeichen hat.
   Protokoll: Tabelle Zeile (Kurzname) | klassisch | quantenphysikalisch; kurze Zeilennamen, damit die Antwortspalten im PDF Platz haben. Die Hilfen „Wo findet ihr das?“ stehen im Fragetext (Markdown).
   v3 (24.11.2026, vorlage.html data-later): Die grauen Felder (GRAU) füllen die Gruppen erst nach der gemeinsamen Besprechung.
   teil="weiss": graue Felder gesperrt („füllen wir gemeinsam aus“), erledigt, wenn alle weißen Felder ausgefüllt sind.
   teil="grau" + quelle="<feld-id>": weiße Felder aus der Quelle (nur lesen), graue Felder zum Ausfüllen; erledigt, wenn alle grauen ausgefüllt sind.
   Ohne teil: alle Felder wie bisher. */
(function (root) {
  const FX = root.FX, M = FX.mzi, h = M.h;
  const ZEILEN = [
    ['nachweis', 'Was wird gemessen? Was zeigt der Schirm, was zeigen die Detektoren an?', 'Was wird gemessen?'],
    ['koinz', 'Koinzidenzmethode (Aufbau 1): Wie verteilt sich das Messergebnis auf die beiden Ausgänge, und tritt Koinzidenz auf?', 'Koinzidenzmethode (Aufbau 1)'],
    ['mzi', 'Mach-Zehnder-Interferometer (Aufbau 3), gleich lange Arme: Was beobachtet ihr an Ausgang 1 und an Ausgang 2?', 'MZI (Aufbau 3), gleich lange Arme'],
    ['gang', 'Gangunterschied verändern: Wie ändert sich die Beobachtung an den beiden Ausgängen?', 'Gangunterschied verändern'],
    ['beschr', 'Beschreibung: Womit erklärt ihr die Beobachtungen bzw. sagt sie vorher?', 'Beschreibung']
  ];
  const SPALTEN = [['k', 'klassisch (Laser, Schirme)'], ['q', 'quantenphysikalisch (Einzelphotonenquelle, Detektoren)']];
  const SCHLUESSEL = [];
  ZEILEN.forEach((z) => SPALTEN.forEach((s) => SCHLUESSEL.push(z[0] + '-' + s[0])));
  const GRAU = ['koinz-k', 'beschr-k', 'beschr-q'];
  const WEISS = SCHLUESSEL.filter((k) => GRAU.indexOf(k) < 0);
  const text = (w, k) => String((w && w.zellen && w.zellen[k]) || '');
  const teilVon = (w) => (w && (w.teil === 'weiss' || w.teil === 'grau') ? w.teil : '');
  const pflicht = (teil) => (teil === 'weiss' ? WEISS : teil === 'grau' ? GRAU : SCHLUESSEL);

  function init(el) {
    if (el._vglLaden) return;
    el._vglLaden = true;
    const flaeche = el.querySelector('.fx-werkzeug-flaeche'), tbody = h('tbody'), k = M.konfig(el);
    const teil = k.teil === 'weiss' || k.teil === 'grau' ? k.teil : '';
    el._vglTeil = teil;
    el._vglFelder = {};
    ZEILEN.forEach((z) => {
      tbody.appendChild(h('tr', { 'class': 'mzi-vgl-frage' }, h('th', { colspan: 2, scope: 'colgroup' }, z[1])));
      tbody.appendChild(h('tr', {}, SPALTEN.map((s) => {
        const key = z[0] + '-' + s[0], grau = GRAU.indexOf(key) >= 0;
        const ta = h('textarea', { rows: 3, 'data-zelle': key, 'aria-label': z[1] + ': ' + s[1], 'class': grau ? 'mzi-vgl-grau' : null,
          disabled: (teil === 'weiss' && grau) || (teil === 'grau' && !grau), placeholder: teil === 'weiss' && grau ? 'füllen wir gemeinsam aus' : null });
        el._vglFelder[z[0] + '-' + s[0]] = ta;
        return h('td', {}, h('span', { 'class': 'mzi-vgl-spalte' }, s[1]), ta);
      })));
    });
    flaeche.appendChild(h('div', { 'class': 'mzi-vgl' }, h('table', {},
      h('thead', {}, h('tr', {}, SPALTEN.map((s) => h('th', { scope: 'col' }, s[1])))), tbody)));
    /* teil="grau": weiße Felder aus der ersten Tabelle übernehmen und bei Änderung nachführen */
    if (teil === 'grau' && k.quelle) {
      const hole = () => M.lies(k.quelle).then((w) => { WEISS.forEach((key) => { el._vglFelder[key].value = text(w, key); }); });
      el._vglHole = hole; hole();
      el.ownerDocument.addEventListener('fx:geaendert', (e) => { if (e.detail && e.detail.id === k.quelle) hole(); });
    }
  }
  function wert(el) {
    const zellen = {};
    SCHLUESSEL.forEach((k) => { const t = el._vglFelder && el._vglFelder[k]; zellen[k] = t ? t.value : ''; });
    return el._vglTeil ? { teil: el._vglTeil, zellen } : { zellen };
  }
  const leer = (w) => pflicht(teilVon(w)).some((k) => text(w, k).trim().length < 2);

  FX.felder.registriere('vergleich', {
    init: init,
    laden: (el, w) => {
      if (!el._vglLaden) init(el);
      pflicht(el._vglTeil).forEach((k) => { el._vglFelder[k].value = text(w, k); });
      if (el._vglTeil === 'grau' && el._vglHole) el._vglHole();
    },
    wert: wert,
    leer: leer,
    begonnen: (w) => pflicht(teilVon(w)).some((k) => text(w, k).trim()),
    sperrhinweis: (el) => (el && el._vglTeil === 'grau' ? 'Füllt zuerst alle grauen Felder der Tabelle aus, dann geht es weiter.'
      : el && el._vglTeil === 'weiss' ? 'Füllt zuerst alle weißen Felder der Tabelle aus, dann geht es weiter.' : 'Füllt zuerst alle Felder der Tabelle aus, dann geht es weiter.'),
    protokoll: (el, w) => [{ typ: 'tabelle', kopf: ['', 'klassisch', 'quantenphysikalisch'],
      zeilen: ZEILEN.map((z) => [z[2], text(w, z[0] + '-k').trim(), text(w, z[0] + '-q').trim()]) }]
  });
  if (FX.mzi) FX.mzi.VERGLEICH = { ZEILEN, SPALTEN, SCHLUESSEL, GRAU, WEISS };
})(typeof self !== 'undefined' ? self : this);
