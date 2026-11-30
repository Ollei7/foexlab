const test = require('node:test');
const assert = require('node:assert');
const { dom, lade, ladeDatei, mitDb, plain } = require('../helfer');

/* ---------------------------------------------------------------- animation */
function animUmgebung(link) {
  const w = mitDb(dom('<div class="fx-feld" data-fx-id="brechungsindex/b-medium/br-anim-zeigen" data-fx-art="animation" data-fx-titel="Animation: Licht im Medium">' +
    '<div class="qtext"><p>Wählt in der Animation zunächst Wasser aus.</p><p>' + link + '</p></div><div class="fx-werkzeug-flaeche"></div></div>'));
  const FX = lade(w, 'store', 'felder');
  ladeDatei(w, 'kurse/mzi-brechungsindex/werkzeuge/animation.js');
  return { w, FX, el: w.document.querySelector('.fx-feld') };
}

test('animation: ersetzt den Link durch die eingebettete Datei unter dem Aufgabentext', () => {
  const { FX, el } = animUmgebung('<a href="media/lichtgeschwindigkeit-animation.html" data-html="1">Animation „Licht im Medium“ öffnen</a>');
  const H = FX.felder.arten.animation;
  H.init(el); H.init(el);
  const f = el.querySelectorAll('iframe');
  assert.strictEqual(f.length, 1);
  assert.strictEqual(f[0].getAttribute('src'), 'media/lichtgeschwindigkeit-animation.html');
  assert.strictEqual(el.querySelector('a'), null);
  // Aufgabentext bleibt, Rahmen steht darunter
  const qtext = el.querySelector('.qtext');
  assert.strictEqual(qtext.firstElementChild.textContent, 'Wählt in der Animation zunächst Wasser aus.');
  assert.strictEqual(qtext.lastElementChild.tagName, 'IFRAME');
});

test('animation: Einzeldatei (href="#") behält den Link', () => {
  const { FX, el } = animUmgebung('<a href="#" data-asset="a1">Animation öffnen</a>');
  FX.felder.arten.animation.init(el);
  assert.strictEqual(el.querySelector('iframe'), null);
  assert.ok(el.querySelector('a'));
});

test('animation: nur Anzeige – nie leer, kein Wert, nicht im Protokoll', () => {
  const { FX } = animUmgebung('<a href="media/x.html">x</a>');
  const H = FX.felder.arten.animation;
  assert.deepStrictEqual(plain(H.wert()), {});
  assert.strictEqual(H.leer({}), false);
  assert.strictEqual(H.ohneProtokoll, true);
});

test('animation: übernimmt die gemeldete Höhe nur von der eigenen Animation', () => {
  const { w, FX, el } = animUmgebung('<a href="media/x.html">x</a>');
  FX.felder.arten.animation.init(el);
  const f = el.querySelector('iframe');
  w.dispatchEvent(new w.MessageEvent('message', { data: { type: 'brechAnimHeight', h: 900 }, source: f.contentWindow }));
  assert.strictEqual(f.style.height, '900px');
  w.dispatchEvent(new w.MessageEvent('message', { data: { type: 'brechAnimHeight', h: 300 }, source: w }));
  assert.strictEqual(f.style.height, '900px');
});

/* ---------------------------------------------------------------- angaben */
function angUmgebung() {
  const w = mitDb(dom('<div class="fx-feld" data-fx-id="brechungsindex/b-erg/br-angaben" data-fx-art="angaben" data-fx-titel="Angaben zu eurem Aufbau" data-fx-konfig=\'{"laenge":"5 cm"}\'>' +
    '<div class="qtext"><p>Wählt die Wellenlänge eures Lasers aus.</p></div><div class="fx-werkzeug-flaeche"></div></div>'));
  const FX = lade(w, 'store', 'felder');
  ladeDatei(w, 'kurse/mzi-brechungsindex/werkzeuge/angaben.js');
  return { w, FX, el: w.document.querySelector('.fx-feld') };
}

test('angaben: zwei Laser zur Wahl, Feld für p₀, feste Länge der Küvette', () => {
  const { FX, el } = angUmgebung();
  const H = FX.felder.arten.angaben;
  H.init(el); H.init(el);
  const r = el.querySelectorAll('input[type=radio]');
  assert.strictEqual(r.length, 2);
  assert.deepStrictEqual(Array.prototype.map.call(r, (x) => x.value), ['532', '632']);
  assert.ok(/632 nm \(rot\)/.test(el.textContent));
  assert.ok(el.querySelector('.fx-angaben-p0'));
  assert.ok(/L = 5 cm/.test(el.querySelector('.fx-angaben-laenge').textContent));
  assert.deepStrictEqual(plain(H.wert(el)), { lambda: '', p0: '' });
});

test('angaben: erst erledigt mit Wellenlänge und gültigem Außendruck', () => {
  const { FX } = angUmgebung();
  const H = FX.felder.arten.angaben;
  assert.strictEqual(H.leer({ lambda: '', p0: '' }), true);
  assert.strictEqual(H.leer({ lambda: '532', p0: '' }), true);
  assert.strictEqual(H.leer({ lambda: '', p0: '1008' }), true);
  assert.strictEqual(H.leer({ lambda: '532', p0: 'viel' }), true);
  assert.strictEqual(H.leer({ lambda: '532', p0: '0' }), true);
  assert.strictEqual(H.leer({ lambda: '700', p0: '1008' }), true);
  assert.strictEqual(H.leer({ lambda: '632', p0: '1008,5' }), false);
  assert.strictEqual(H.begonnen({ lambda: '532', p0: '' }), true);
  assert.strictEqual(H.begonnen({ lambda: '', p0: '' }), false);
});

test('angaben: laden zeigt den gespeicherten Wert, wert liest ihn wieder', () => {
  const { FX, el } = angUmgebung();
  const H = FX.felder.arten.angaben;
  H.init(el);
  H.laden(el, { lambda: '632', p0: '998' });
  assert.deepStrictEqual(plain(H.wert(el)), { lambda: '632', p0: '998' });
  assert.strictEqual(el.querySelector('input[value="632"]').checked, true);
});

test('angaben: früher gespeicherter Wert 632.8 wird als 632 nm (rot) geladen', () => {
  const { FX, el } = angUmgebung();
  const H = FX.felder.arten.angaben;
  H.init(el);
  H.laden(el, { lambda: '632.8', p0: '1005' });
  assert.deepStrictEqual(plain(H.wert(el)), { lambda: '632', p0: '1005' });
  assert.strictEqual(H.leer({ lambda: '632.8', p0: '1005' }), false);
});

test('angaben: Protokoll als Tabelle mit λ, p₀ und L', () => {
  const { FX, el } = angUmgebung();
  const H = FX.felder.arten.angaben;
  H.init(el);
  const p = plain(H.protokoll(el, { lambda: '532', p0: '1008' }));
  assert.strictEqual(p.length, 1);
  assert.strictEqual(p[0].typ, 'tabelle');
  assert.deepStrictEqual(p[0].zeilen, [
    ['Wellenlänge λ', '532 nm (grün)'],
    ['Außendruck p₀', '1008 mbar'],
    ['Länge der Küvette L', '5 cm']
  ]);
});

test('angaben: Rechnung mit den Werten der Angaben ergibt n ≈ 1,00027 (532 nm, 1013 mbar, m = 0,025/mbar)', () => {
  // n = 1 + m · λ/L · p₀ (Formel im Kurstext); Plausibilität der Lehrkraft-Erwartung
  const n = 1 + 0.025 * (532e-9 / 0.05) * 1013;
  assert.ok(Math.abs(n - 1.00027) < 0.00001);
  const m632 = 0.025 * 532 / 632;
  assert.ok(Math.abs(m632 - 0.021) < 0.0005);
});
