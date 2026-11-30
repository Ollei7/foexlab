# Werkzeuge des Kurses mzi-brechungsindex

Alle übrigen Werkzeuge sind unveränderte Kopien aus dem Kurs `mzi` (Liste in `.claude/skills/foexlab-kurs/referenz/werkzeuge.md`); `gangunterschied` ist nicht übernommen, weil die Simulation in diesem Kurs entfällt.

| Werkzeug | Kurs | Zweck | Konfig | Test |
|---|---|---|---|---|
| `spiegel` | `mzi-brechungsindex` | Variante von `spiegel` aus `mzi`: Gangunterschied Δs 0 bis λ, 1000 Photonen messen; mit `kuevette="ja"` Küvette im Arm über Spiegel 1, Regler „Druck in der Küvette absenken“, Anzeige Δp (40 mbar pro λ) in Regler, Skizze, Tabelle und Protokoll | `kuevette="ja"` | `tests/js/mzi-brechungsindex/phase.test.js` |
| `animation` | `mzi-brechungsindex` | Neu (30.11., nach dem Muster der Anzeige-Werkzeuge wie `polskizze`): bettet die HTML-Animation, auf die der Link im Fragetext zeigt (`media/….html`), direkt an dieser Stelle ein; Höhe passt sich an (postMessage `brechAnimHeight`); im Einzeldatei-Bau bleibt der Link. Nur Anzeige, nicht im Protokoll | – | `tests/js/mzi-brechungsindex/brechungsindex.test.js` |
| `angaben` | `mzi-brechungsindex` | Neu (30.11.): Angaben zum Aufbau – Wellenlänge des Lasers wählen (532 nm grün oder 632,8 nm rot, Helium-Neon), gemessenen Außendruck p₀ in mbar eintragen, feste Länge der Küvette anzeigen; erledigt mit Wellenlänge und Zahl > 0; Protokoll als Tabelle | `laenge="5 cm"` | `tests/js/mzi-brechungsindex/brechungsindex.test.js` |
