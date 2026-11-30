/* Werkzeug „animation“ (Kapitel 5, Licht im Medium): zeigt eine HTML-Animation aus media/ direkt auf der Seite.
   Im Kurstext steht im Fragetext ein normaler Link auf die Datei, z. B. [Animation öffnen](media/animation.html);
   so kopiert der Bau die Datei mit. Das Werkzeug ersetzt den Link durch einen eingebetteten Rahmen an derselben Stelle.
   Ist der Link keine Datei (Einzeldatei-Bau: href="#"), bleibt er stehen und öffnet die Animation wie bisher im Fenster.
   Die Animation meldet ihre Höhe per postMessage {type: 'brechAnimHeight', h}; der Rahmen passt sich an.
   Nur Anzeige: kein Wert, nie ausgefüllt, nicht im Protokoll. */
(function (root) {
  const FX = root.FX;
  const HOEHE = 620;   // Starthöhe in px, bis die Animation ihre Höhe meldet

  function init(el) {
    if (el._animAufgebaut) return;   // schon aufgebaut (Engine und laden() rufen beide init)
    el._animAufgebaut = true;
    const doc = el.ownerDocument, win = doc.defaultView;
    const link = el.querySelector('.qtext a[href]');
    const ziel = link ? link.getAttribute('href') : '';
    if (!ziel || ziel === '#' || !/\.html?$/i.test(ziel)) return;
    const rahmen = doc.createElement('iframe');
    rahmen.className = 'fx-animation';
    rahmen.setAttribute('src', ziel);
    rahmen.setAttribute('title', link.textContent.trim() || 'Animation');
    rahmen.setAttribute('loading', 'lazy');
    rahmen.style.width = '100%';
    rahmen.style.height = HOEHE + 'px';
    rahmen.style.border = '0';
    rahmen.style.display = 'block';
    const absatz = link.parentNode;
    // Steht der Link allein in einem Absatz, ersetzt der Rahmen den Absatz, sonst nur den Link
    if (absatz && absatz.tagName === 'P' && absatz.textContent.trim() === link.textContent.trim()) absatz.parentNode.replaceChild(rahmen, absatz);
    else link.parentNode.replaceChild(rahmen, link);
    if (win) {
      win.addEventListener('message', function (e) {
        const d = e.data;
        if (e.source !== rahmen.contentWindow || !d || d.type !== 'brechAnimHeight') return;
        const h = Number(d.h);
        if (isFinite(h) && h > 100 && h < 5000) rahmen.style.height = Math.ceil(h) + 'px';
      });
    }
  }

  FX.felder.registriere('animation', {
    init: init, laden: function () {}, wert: function () { return {}; }, leer: function () { return false; }, ohneProtokoll: true
  });
})(typeof self !== 'undefined' ? self : this);
