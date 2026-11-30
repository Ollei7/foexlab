# Werkzeuge des Kurses mzi-brechungsindex

Alle übrigen Werkzeuge sind unveränderte Kopien aus dem Kurs `mzi` (Liste in `.claude/skills/foexlab-kurs/referenz/werkzeuge.md`); `gangunterschied` ist nicht übernommen, weil die Simulation in diesem Kurs entfällt.

| Werkzeug | Kurs | Zweck | Konfig | Test |
|---|---|---|---|---|
| `spiegel` | `mzi-brechungsindex` | Variante von `spiegel` aus `mzi`: Gangunterschied Δs 0 bis λ, 1000 Photonen messen; mit `kuevette="ja"` Küvette im Arm über Spiegel 1, Regler „Druck in der Küvette absenken“, Anzeige Δp (40 mbar pro λ) in Regler, Skizze, Tabelle und Protokoll | `kuevette="ja"` | `tests/js/mzi-brechungsindex/phase.test.js` |
