# Werkzeuge des Kurses bb84

Alle Werkzeuge sind neu für diesen Kurs (nach dem Muster der Vorlage). `bb84kern.js` enthält gemeinsame Hilfen (Kodierung Basis/Bit → Winkel und Zustand) und wird vor den übrigen geladen.

| Werkzeug | Kurs | Zweck | Konfig | Test |
|---|---|---|---|---|
| `praeparation` | `bb84` | Skizze Laser und Polarisationsdreher mit den vier Winkeleinstellungen (0°, 90°, 45°, −45°) und den zugehörigen Zuständen | – | `tests/js/bb84/kapitel2.test.js` |
| `superposition` | `bb84` | Zerlegung der vier Zustände in die Basiszustände der jeweils anderen Basis (Anteile 1/√2), nur Anzeige | – | `tests/js/bb84/kapitel2.test.js` |
| `rollenwahl` | `bb84` | Wahl der Gruppe (Alice, Bob, mit `eve="true"` auch Eve), steuert die Reiter von `handtabelle` und `schluessel`; nicht im Protokoll | `eve="true"` | `tests/js/bb84/handtabelle.test.js` |
| `handtabelle` | `bb84` | Aufgabe 1: Runden von Hand eintragen (Basis, Bit, Messergebnis), Basisabgleich, Rohschlüssel und ein Buchstabe per Binäraddition | – | `tests/js/bb84/handtabelle.test.js` |
| `schluessel` | `bb84` | Würfeln per Tipp, Schlüssel aufbauen; ohne Modus 40-Bit-Schlüssel und Nachricht ver-/entschlüsseln (Zusatz 1), mit `modus="eve"` 10-Bit-Schlüssel mit Eve, Vergleich und Fehlerrate (Aufgabe 2) | `modus="eve"` | `tests/js/bb84/schluessel.test.js` |
| `baumdiagramm` | `bb84` | Baumdiagramm zum Intercept-Resend-Angriff: Wahrscheinlichkeiten an den Pfaden eintragen, Endknoten beschriften | – | `tests/js/bb84/baumdiagramm.test.js` |
| `testbits` | `bb84` | Zusatz 2: erst Schätzung, dann Regler 0–100 Testbits und Zufallsversuch „Eve 100-mal lauschen lassen“ | – | `tests/js/bb84/testbits.test.js` |
| `photonen8` | `bb84` | Nachschlagen: feste Beispielfolge mit 8 Durchläufen Zeile für Zeile aufdecken; nicht im Protokoll | – | `tests/js/bb84/photonen8.test.js` |
