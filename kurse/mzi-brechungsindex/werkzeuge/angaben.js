/* Werkzeug „angaben“ (Kapitel 5, Brechungsindex berechnen): Angaben zum eigenen Aufbau.
   Die Gruppe wählt die Wellenlänge ihres Lasers (532 nm grün oder 632 nm rot) und trägt den im Labor
   gemessenen Außendruck p₀ in mbar ein. Die Länge der Küvette ist fest und kommt aus dem Attribut laenge="5 cm".
   Gespeichert wird {lambda: '532' | '632' | '', p0: '<Eingabe als Text>'}.
   Im Kurs: ### Angaben zu eurem Aufbau {.werkzeug name="angaben" laenge="5 cm" sperrt #br-angaben}
   Erledigt (für sperrt), sobald eine Wellenlänge gewählt und ein Außendruck größer als 0 eingetragen ist.
   Gespeichert wird nur über wert/laden; altes JavaScript (kein ?. und ??, kein import/export). */
(function (root) {
  const FX = root.FX;
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const LASER = [
    { wert: '532', text: '532 nm (grün)' },
    { wert: '632', text: '632 nm (rot)' }
  ];

  function konfig(el) {
    let c = {};
    try { c = JSON.parse(el.getAttribute('data-fx-konfig')) || {}; } catch (e) { c = {}; }
    if (typeof c !== 'object' || Array.isArray(c)) c = {};
    return { laenge: c.laenge ? String(c.laenge) : '' };
  }

  // Zahl aus der Eingabe (Komma oder Punkt); null, wenn keine Zahl
  function zahl(t) {
    const s = String(t == null ? '' : t).trim().replace(',', '.');
    return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : null;
  }

  function sauber(w) {
    const alt = w && w.lambda === '632.8' ? '632' : (w ? w.lambda : '');   // früher gespeicherter Wert (bis 30.11.)
    const lambda = typeof alt === 'string' && LASER.some((l) => l.wert === alt) ? alt : '';
    const p0 = w && w.p0 != null ? String(w.p0).trim() : '';
    return { lambda: lambda, p0: p0 };
  }

  function init(el) {
    if (el._angabenAufgebaut) return;   // schon aufgebaut (Engine und laden() rufen beide init)
    el._angabenAufgebaut = true;
    const k = konfig(el), id = (el.getAttribute('data-fx-id') || 'angaben').replace(/[^\w-]/g, '-');
    const flaeche = el.querySelector('.fx-werkzeug-flaeche');
    let html = '<fieldset class="fx-angaben-laser"><legend>Wellenlänge λ eures Lasers</legend>';
    LASER.forEach((l) => {
      html += '<label style="display:block;margin:.3em 0"><input type="radio" name="' + esc(id) + '-lambda" value="' + esc(l.wert) + '"> ' + esc(l.text) + '</label>';
    });
    html += '</fieldset>';
    html += '<p><label>Außendruck p₀ (im Labor gemessen): <input type="text" inputmode="decimal" class="fx-angaben-p0" size="8" placeholder="z. B. 1008"> mbar</label></p>';
    if (k.laenge) html += '<p class="fx-angaben-laenge">Länge der Küvette L = ' + esc(k.laenge) + '</p>';
    html += '<p class="fx-angaben-hinweis" hidden></p>';
    flaeche.innerHTML = html;
    flaeche.addEventListener('input', function () { hinweis(el); });
    flaeche.addEventListener('change', function () { hinweis(el); });
  }

  function hinweis(el) {
    const p = el.querySelector('.fx-angaben-hinweis'); if (!p) return;
    const t = el.querySelector('.fx-angaben-p0').value.trim();
    const z = zahl(t);
    p.hidden = !(t && (z === null || z <= 0));
    p.textContent = 'Tragt den Außendruck als Zahl in mbar ein, z. B. 1008.';
  }

  function wert(el) {
    const r = el.querySelector('.fx-angaben-laser input:checked');
    const p = el.querySelector('.fx-angaben-p0');
    return sauber({ lambda: r ? r.value : '', p0: p ? p.value : '' });
  }

  function laden(el, w) {
    init(el);
    const s = sauber(w);
    Array.prototype.forEach.call(el.querySelectorAll('.fx-angaben-laser input'), function (r) { r.checked = r.value === s.lambda; });
    el.querySelector('.fx-angaben-p0').value = s.p0;
    hinweis(el);
  }

  function leer(w) {
    const s = sauber(w), z = zahl(s.p0);
    return !s.lambda || z === null || z <= 0;
  }

  function begonnen(w) {
    const s = sauber(w);
    return !!(s.lambda || s.p0);
  }

  function protokoll(el, w) {
    const s = sauber(w), k = konfig(el);
    const laser = LASER.filter((l) => l.wert === s.lambda)[0];
    const zeilen = [
      ['Wellenlänge λ', laser ? laser.text : '–'],
      ['Außendruck p₀', s.p0 ? s.p0 + ' mbar' : '–']
    ];
    if (k.laenge) zeilen.push(['Länge der Küvette L', k.laenge]);
    return [{ typ: 'tabelle', kopf: ['Größe', 'Wert'], zeilen: zeilen }];
  }

  FX.felder.registriere('angaben', {
    init: init, laden: laden, wert: wert, leer: leer, begonnen: begonnen, protokoll: protokoll,
    sperrhinweis: 'Wählt die Wellenlänge und tragt den gemessenen Außendruck ein, dann geht es weiter.'
  });
})(typeof self !== 'undefined' ? self : this);
