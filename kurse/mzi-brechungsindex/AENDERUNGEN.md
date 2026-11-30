# Änderungen gegenüber der Quelle (Kurs mzi-brechungsindex)

## Herkunft

- Quelle: „MZI Kurs mit Brechungsindex und QR“ (Ordner `Inhalte/` 1–11 und `Technik/vorlage.html`, `Technik/simulation.js`, `Technik/assets/lichtgeschwindigkeit-animation.html`), Stand 30.11.2026. Sie beruht auf „MZI Kurs Test v3“ (29.11.2026), aus der auch der Kurs `mzi` stammt.
- Ausgangspunkt war eine Kopie des Kurses `mzi` (Kapitel, Bilder, Werkzeuge, Tests). Der Kurs `mzi` selbst ist unverändert. Alle Abweichungen des Kurses `mzi` von seiner Quelle (Plattformfunktionen statt Zwischenstand-Datei, Kontrollfragen mit „Prüfen“, Titelregel usw.) gelten hier genauso; sie stehen in `kurse/mzi/AENDERUNGEN.md`.
- Übertragen wurden die Unterschiede der Quelle gegenüber „MZI Kurs Test v3“:
  - **Neues Kapitel 5 „Brechungsindex“** (`abschnitte/05-brechungsindex.md`, Text aus `Inhalte/11-brechungsindex.md`) mit den Karten „Licht im Medium“, „Messprinzip“, „Messung und Diagramm“, „Brechungsindex berechnen“. Es öffnet sich nach der Seite „Gangunterschied“ in Kapitel 4; Kapitel 6 „Drei Aufbauten“ öffnet sich nach Kapitel 5.
  - **Kapitel 4, Seite „Gangunterschied“:** Gangunterschied-Simulation, Lücke „Ergebnis der Simulation“ und „Erklärung: Flackern und Drücken auf die Grundplatte“ entfallen wie in der Quelle. Das Werkzeug `gangunterschied` ist nicht übernommen.
  - **Kapitel 6, Seite „Armlänge verändern“** heißt „Druck in der Küvette verändern“ (Texte aus `Inhalte/5-drei-aufbauten.md`). Die Simulation (`spiegel` mit `kuevette="ja"`) zeigt eine Küvette im Arm über Spiegel 1 und zu jedem Gangunterschied die Druckänderung (40 mbar pro λ, ohne Wellenlänge). Der Hinweis „Wo findet ihr das?“ zur Vergleichstabelle nennt die neuen Seiten.
  - **Hintergrund Aufbau:** Ablauf ergänzt, neue Absätze „Brechungsindex von Luft (Begründung als Zusatzinhalt)“ und „Messung (Erwartung)“.
- Kapitelnummern: Drei Aufbauten, Möglichkeiten markieren und Delayed choice sind jetzt Kapitel 6–8 (Dateien `06-…` bis `08-…`); die Kapitel- und Karten-IDs sind unverändert.

## Abweichungen von der Quelle im Kapitel Brechungsindex

- **Animation:** In der Quelle ist sie in die Seite eingebettet. Auf der Plattform öffnet sie sich über den Link „Animation „Licht im Medium“ öffnen“ in einem Fenster über der Seite. Die Datei liegt in `media/` und läuft ohne Internet.
- **Formeln:** In der Quelle `$…$` und `$$…$$`, im Kurs `\( … \)` und `\[ … \]` (Schreibweise der Plattform, beim Bauen als Grafik gesetzt). Dezimalkomma in Formeln als `{,}`.
- **Kontrolle „Muster vertauscht“:** in der Quellvorlage vorgesehen, aber ohne Text. Entfällt (Moritz, 30.11.).
- **Fit-Funktion (Moritz, 30.11.):** Die Quelle bietet in der Lernumgebung eine Auswahl von sechs Fit-Funktionen mit Kurve, Parametern und R². Im Kurs gibt es nur die Messtabelle (Δp, ΔN, berechnete Spalte ΔN/Δp) mit Diagramm der Messpunkte. Die Gruppen übertragen die Werte in den Taschenrechner ihres iPads und bestimmen dort Fit-Funktion und R². Aufgabentext entsprechend angepasst.
- **Rechnung (Moritz, 30.11.):** Die Quelle hat Eingabefelder für λ, L, p₀ (vorbelegt), Steigung und Ergebnis und prüft n gegen die eigene Steigung. Im Kurs ein Freitextfeld „Rechenweg und Ergebnis“ ohne automatische Prüfung; die Angaben zum Aufbau stehen im Aufgabentext, die beiden Prüfhinweise der Quelle (Einheiten, nicht zu früh runden) als Tipps, die Erwartung aus dem Hintergrund als Hinweis für Betreuende.
- **Feldüberschriften** nach `data-q` der Vorlage („Beobachtung: Licht im Medium“, „Gewählte Fit-Funktion und Begründung“, „Vergleich mit dem Literaturwert und mögliche Ursachen für Abweichungen“), sonst nach dem Muster des Kurses („Kontrolle: Brechungsindex“, „Kontrolle: Halber Wechsel“, „Messreihe: Druckänderung und Anzahl der Wechsel“, „Rechenweg und Ergebnis“).
- **Kontrollfragen** haben zusätzlich die Rückmeldung „Richtig.“ (Regel der Plattform: `:::richtig` und `:::falsch`).
- **Abgleich:** Der Inhaltsabgleich gegen `Inhalte/` meldet keine fehlenden Sätze. Die Sätze mit Formeln und die drei angepassten Sätze stehen mit Begründung in `abgleich-ausnahmen.txt`.

## Noch zu prüfen

- **Neue Sätze (bitte gegenlesen):**
  - Messung: „Weitere Zeilen erhaltet ihr über „Zeile hinzufügen“.“ (Quelle: „+ Zeile“; so heißt der Knopf der Plattform.)
  - Fit-Funktion: „Übertragt eure Messwerte in den Taschenrechner auf eurem iPad. Wählt dort nacheinander verschiedene Fit-Funktionen aus.“ und „Notiert die Gleichung eurer Fit-Funktion mit ihren Parametern.“
  - Rechnung: „Überprüft die Angaben zu eurem Aufbau: Wellenlänge λ = 532 nm, Länge der Küvette L = 5 cm, Außendruck p₀ = 1013 mbar.“ und „… notiert die Steigung und euer Ergebnis.“ (Quelle: „tragt … ein“.)
  - Tipps zur Rechnung (aus den Prüfmeldungen der Quelle): „Prüft die Einheiten: λ und L müssen in derselben Einheit stehen, und p₀ muss in derselben Einheit stehen wie Δp in der Steigung.“ und „Rundet nicht zu früh: n − 1 ist sehr klein. Gebt n deshalb mit mindestens fünf Nachkommastellen an.“
  - Hinweis für Betreuende: „Erwartung (Hintergrund Aufbau): etwa 5 Wechsel pro 200 mbar, also m ≈ 0,025 pro mbar; damit n_Luft ≈ 1,00027, nahe dem Literaturwert 1,000292.“
- Welcher Taschenrechner auf den iPads? Der Aufgabentext sagt nur „Taschenrechner auf eurem iPad“. Kann er eine Ursprungsgerade (y = m · x) und R² anzeigen?
- Ist der Außendruck p₀ = 1013 mbar fest oder lesen die Gruppen ihn am Labortag ab? Der Text nennt 1013 mbar.
- Die Animation öffnet sich in einem Fenster über der Seite, die Beobachtung steht darunter. Am iPad einmal ausprobieren, ob das Hin- und Herwechseln stört.
- Die Messtabelle prüft nicht, ob mindestens fünf Messwertpaare eingetragen sind; ein Paar genügt, damit es weitergeht.
- Küvette in der Simulation „Druck in der Küvette verändern“: Lage und Beschriftung in der Skizze wie in der Quelle; bitte einmal ansehen.
