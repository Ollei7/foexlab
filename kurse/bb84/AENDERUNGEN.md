# Änderungsliste: Dominiks BB84-Workshop als foeXlab-Kurs

Quelle: Dominik Spicka, Bachelorarbeit 2026, Website-Kopie vom 22.10.2026 (`index.html`, `baumdiagramm.html`). Lernschritte, Reihenfolge, Freischaltlogik und Formulierungen sind übernommen. Abweichungen stehen nur hier. Der Stil (du/ihr) bleibt unverändert.

Den Abgleich gegen die Lesefassung der Website macht `python3 tools/inhaltsabgleich.py <Lesefassung> kurse/bb84 --ausnahmen kurse/bb84/abgleich-ausnahmen.txt`; jede Ausnahme steht dort mit Grund.

## A. Umgesetzte fachliche Korrekturen

1. Deutung |↘⟩ (Kapitel 2, Experiment [×]): „ausschließlich Detektor D1 … D0 verzeichnet keines“ → D0 bzw. D1 vertauscht.
2. Deutung |↗⟩: D0 → D1 bzw. D1 → D0 (passend zu Beobachtung, Wahrscheinlichkeiten und Kodierungstabelle).
3. Quiz Kap. 2, Frage 1 (richtige Antwort): „Messung liest einen Zustand aus und kollabiert dabei …“ → „Messung liefert ein eindeutiges Ergebnis und löst dabei einen eventuellen Superpositionszustand auf.“
4. Quiz Kap. 2, Frage 5 (richtige Antwort): „befindet sich gleichzeitig in mehreren Zuständen“ → „befindet sich in einem eigenständigen Zustand mit Anteilen mehrerer Basiszustände“.
5. Eve-Infokarte: „im gleichen Zustand“ → „im von ihr gemessenen Zustand“.
6. Nachschlagen, Schritt 1: „verschlüsselt“ → „kodiert“.
7. Grenzen des Analogieexperiments: „einer kontinuierlichen Laserquelle“ → „kurzen Laserpulsen“ (das „einer“ entfällt der Grammatik wegen).
8. Lernblatt, Frage 3 (Kopie von Frage 2) → **Vorschlag:** „Was bedeutet für dich „zufällig“? Nenne ein Beispiel.“
9. Aufgabe 4: „Beispiele aus echten Experimenten“ mit festen Werten (vier Zeilen samt Bemerkungen) → Zufallsversuch „Eve 100-mal lauschen lassen“. Dominiks Erklärung zu den „technischen Gründen“ (QBER) steht als aufklappbare Zusatzkarte unter dem Werkzeug.

## B. Nur notiert (mit Dominik zu klären)

- Zustandskarte („besitzt Polarisation schlichtweg nicht“)
- Vorwegnahme der objektiven Unbestimmtheit in der Messungskarte
- fehlende Modellgrenzen („kein Quantenzufall am Aufbau“, „Auskoppeln unbemerkt möglich“) und der Satz zur Übertragbarkeit
- Klarstellung „zu hohe Fehlerrate → Schlüssel verwerfen“
- Jahr und Kennzahlen des Quantum Link
- „kollabiert“ in der Kein-Klon-Karte und in der Rückmeldung zu Quiz Kap. 2, Frage 1 („Messung liest ihn aus und kann dabei eine Superposition kollabieren“)
- fehlende Musterlösungen zu Eve-Fragen 1–5

## C. Still korrigierte Tippfehler

| Stelle | alt → neu |
|---|---|
| Kapitel 1, Cäsar-Beispiel | „Wulii plk prujhq“ → „Wulii plfk prujhq“ („mich“ + 3 ergibt „plfk“) |
| Kapitel 2, Experiment [+] | „Der im Bild zusehende Teilaufbau“ → „zu sehende“; „wie im Bild zusehen ist“ → „zu sehen“ |
| Kapitel 2, Experimente | „zehnmaliges drücken“ → „zehnmaliges Drücken“ |
| Kapitel 2, Experimente | „sodass am Ende sind alle vier Felder ausgefüllt sind“ und „… ausgefüllt.“ → „sodass am Ende alle vier Felder ausgefüllt sind“ |
| Kapitel 2, vier Deutungsfragen | „Gebe zusätzlich die Detektionswahrscheinlichkeit“ → „Gib zusätzlich …“ |
| Kapitel 2, ungleiche Basen | „wieder drücken des roten Knopf“ → „wieder Drücken des roten Knopfes“ |
| Kapitel 2 | „Messung in [x]-Basis“ und „Symbole + oder x“ → „[×]“ bzw. „×“ (Basiszeichen einheitlich) |
| Nachschlagen, Gleiche Basis | „das gemeinsame vergleichen der Basen“ → „Vergleichen“ |
| Nachschlagen, Überblick | „im weiteren des Kapitels“ → „im Weiteren des Kapitels“ |
| Nachschlagen, Schritt 3 | „des auf 0° eingestellten Polarisationsdreher“ → „Polarisationsdrehers“ |
| Kapitel 3 | „haltet eure Ergebisse fest“ → „Ergebnisse“; „Besprecht eure Ergebnisse“ → mit Punkt |

## D. Darstellung (keine inhaltliche Änderung)

**Plattform und Bedienung**

- Emojis, Bedienhinweise und Knöpfe der alten Website („Weiter →“, „Bitte alle Fragen beantworten!“, Admin-Schaltflächen, Schloss und Reset-Knopf in Aufgabe 2, „Verschlüsseln“-Knopf, „Als PDF speichern“) entfallen oder sind an die Plattform angepasst: Die Freischaltung geschieht über Sperren und Quiz-Serien, das Verschlüsseln läuft automatisch. Betroffen sind in Aufgabe 2 die Sätze zu Schloss und Reset-Knopf („Tippt, wenn ihr die Tabelle voll habt, auf „Zeilen in den Schlüssel übernehmen“ …“) und die Hinweise unter den Reitern Alice und Bob.
- Quiz-Rückmeldungen („Richtig! …“, „Nicht ganz. …“) stehen je Frage wie bei Dominik. Fettdruck in Fragetiteln entfällt, weil der Fragetext als Überschrift des Feldes steht.
- Die Auffangkarte „Gleiche Basis bedeutet vollständige Informationsübertragung“ (bei Dominik erst nach zweitem Fehlversuch im Wissenscheck eingeblendet) steht im Nachschlageteil und ist von jeder Wissenscheck-Frage aus erreichbar.
- Der Wissenscheck ist eine Quiz-Serie (eine Frage pro Ansicht, sofortige Rückmeldung) statt einer Folie mit Auswertung nach drei Fragen. Die Reflexionsfragen am Ende des Wissenschecks und der Aufgaben zur ungleichen Basis sperren die folgenden Karten, bis etwas eingetragen ist.
- Dominiks Karte „Deine Definitionen als PDF speichern“ entfällt; ersetzt durch den Hinweis „Deine Definitionen und alle Ergebnisse findest du auf der Ergebnisseite und im Protokoll-PDF.“ Das PDF-Export-Skript der alten Website mit eigener Zusammenfassung („Worum ging es?“) wird nicht übernommen; es steht nicht in der Lesefassung.
- Auf jeder Karte von Kapitel 3 führt „Im Protokoll nachschlagen“ in den Nachschlageteil (bei Dominik ein Hinweis am Kapitelanfang).

**Abbildungen und Werkzeuge**

- Neu gezeichnet: Messapparat [+] und [×] (statt der Abbildungen im Quelltext), Überblick Alice – Quantenkanal – (Eve) – Bob, Intercept-Resend, Codetabelle A–Z, Baumdiagramm als SVG mit Lösungsgrafik.
- Dominiks kleine Filter-Grafiken „Zustände der [+]/[×]-Basis“ sind eine Liste plus das Werkzeug „Polarisationsdreher“; die Pfeilgrafik zu |→⟩ in [×] ist eine Textzeile, die interaktive Superposition-Grafik bleibt als Werkzeug.
- „Gruppe Alice/Bob“-Tabellen in Aufgabe 1: 15 Runden untereinander statt nebeneinander; zusätzlich Spalten Dreherwinkel und Zustand bei Alice, Drehwinkel und gemessenes Bit bei Bob.
- Das Beispiel „H wird zu 00111 …“ und die Binäraddition sind Tabellen statt Kästchen.

## E. Überarbeitung für den Einsatz im foeXlab (09.12.2026, freigegeben von Moritz, Pakete A–D)

Rahmen: 4 Stunden, KC Physik Sek. II eA „Zustand, Präparation, Superposition mit polarisiertem Licht; eine Anwendung erläutern“. Lernblatt (00) unverändert, Cäsar bleibt als Motivation, Quiz Kapitel 1 bleibt.

**A. Fachliche Korrekturen**
- Quiz Kap. 2: Rückmeldungen ohne „kollabieren/erzwingt Entscheidung“; Polarisationsstrahlteiler (nicht Dreher) trennt die Zustände; Frage 5 ohne „experimentell nachweisbar“ und „physikalische Realität“, Distraktor „Photon teilt sich am Polarisationsstrahlteiler“.
- Superposition: |→⟩ = 1/√2 · |↗⟩ + 1/√2 · |↘⟩, gleich große Anteile, je 50 % Wahrscheinlichkeit (statt „50 % |↗⟩ + 50 % |↘⟩“).
- Kein-Klon/Nachschlagen/Zusammenfassung: Wahrscheinlichkeitsformulierungen statt „unmöglich unbemerkt“, „physikalisch abhörsicher“.
- Experimente Kap. 2: „Löst 10 Laserpulse aus“, Lösungen „Detektor … zeigt bei jedem Laserpuls ein Messergebnis an“, „wird nachgewiesen“ statt „trifft“.
- Kap. 1: „Bei klassischer Kommunikation …“ statt „In der klassischen Physik …“.

**B. Regelumsetzung**
- Arbeitsaufträge mit KC-Operatoren (erläutern, nennen, beschreiben, entwickeln, untersuchen, erklären mithilfe, angeben, ermitteln, abschätzen); durchgehend „ihr“ (außer Lernblatt); Satz zum Polarisationsstrahlteiler ergänzt; „kennt ihr aus dem Unterricht“ entfernt.
- Subjektive/objektive Unbestimmtheit aus der Messungskarte hinter die Superposition verschoben (Info-Kasten).
- Zustandskarte: „Einem Photon lässt sich vor einer Messung nicht in jedem Fall ein Ort oder eine Polarisation zuschreiben.“
- „Alles zusammen“: Hinweis realer Aufbau (Laserpuls) statt „schickt ein einzelnes Photon“.
- Gamification/Wertungen entfernt („zum Scheitern verurteilt“, „Glück haben“, „Richtig!“ → „Richtig.“).
- Werkzeugtexte: „Tippt eure …“, „Jetzt könnt ihr …“, „Eve präpariert neu“, „Eves neuer Zustand“ (Test angepasst).

**C. Ausgelagert in `91-zusatz.md` (Nachschlagen, freiwillig)**
- bisherige Aufgabe 2 (40-Bit-Schlüssel), Aufgabe 4 (Testbits, QBER), Karte Kein-Klon-Theorem. In Kapitel 3 bleibt ein Satz zum Kein-Klon-Theorem. Bisherige Aufgabe 3 heißt jetzt Aufgabe 2, Fragen 2–5 heißen jetzt 1–4. Begründung: nicht im KC, im 4-h-Rahmen als Pflicht zu lang.

**D. Neue Texte**
- Kap. 2, neue Karte „Was zeigt der reale Aufbau?“ (Laserpulse, Zufallsgenerator in der Elektronik, Brücke Intensitätsanteil → Nachweiswahrscheinlichkeit, Kontrollfrage, Lehrkraft-Hinweis).
- Kap. 3, Lernprodukt „Warum wird Eve entdeckt?“ mit Erwartungshorizont (25 %, 1 − 0,75¹⁰ ≈ 94 %).
- Kap. 4, Karte „Grenzen des Analogieexperiments“ neu; Quantum Link gekürzt (Fehlerkorrektur/Repeater in Lehrkraft-Hinweis), „physikalisch sicher“ entfernt; Zusammenfassung angepasst (Karten-ID beibehalten).
- `WERKZEUGE.md` angelegt.

## Noch zu prüfen

- Kennzahlen Quantum Link (79 km, 25,49 dB, QBER 0,65 %, < 0,3 %) gegen Light Sci Appl 2024, s41377-024-01488-0 (Seite war von hier aus nicht abrufbar).
- Lizenzzeile in `kurs.yml` und Kopf dieser Datei nennen den Autor mit vollem Namen (Regel: Personen nur als Rollen) – mit Moritz klären.
- Durchklicken im Browser auf dem iPad (Freischaltungen, Zusatzteil übernimmt Rohschlüssel aus Aufgabe 1).
