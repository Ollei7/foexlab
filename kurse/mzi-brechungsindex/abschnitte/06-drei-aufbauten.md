---
titel: "Drei Aufbauten"
nr: 6
oeffnet_nach: felder:brechungsindex/b-erg
grund: "Öffnet sich nach Kapitel 5 (Brechungsindex)."
---

## Von der klassischen Physik zur Quantenphysik {#uebergang}

:::info
Bisher habt ihr das Mach-Zehnder-Interferometer mit Laserlicht untersucht und die Interferenzmuster mit dem Wellenmodell des Lichts erklärt. Das ist klassische Physik.

Jetzt wechselt ihr zur **Quantenphysik**: Statt des Lasers verwendet ihr eine Einzelphotonenquelle. Sie emittiert jeweils genau ein Photon. An den Ausgängen stehen statt der Schirme Detektoren. Einzelne Photonen lassen sich nur mit großem Aufwand erzeugen und nachweisen. Deshalb arbeitet ihr dafür mit einer Simulation und vergleicht sie immer wieder mit dem realen Aufbau, den ihr gerade justiert habt.
:::

## Einstieg {#k1-start}

<!-- v2 (19.11.2026): Einstieg über die verbotene Frage statt über den Widerspruch (Erprobung: Lernende kannten das Ergebnis aus dem Unterricht). -->
Aus dem Unterricht kennt ihr schon Experimente mit einzelnen Quantenobjekten. Dabei galt eine Regel: Die Frage **„Wie gelangt das Quantenobjekt von der Quelle zum Detektor?“** ist verboten. Am Beispiel des Mach-Zehnder-Interferometers wollen wir zeigen, warum das so ist. Als Einstieg beschäftigt ihr euch mit drei verschiedenen experimentellen Einzelphotonen-Aufbauten.

### So arbeitet ihr

Eine Einzelphotonenquelle emittiert immer genau ein Photon. Ein Detektor registriert das Photon als Klick. Die Simulation zeigt die Bauteile und die Klicks, so wie am realen Aufbau.

Bei Aufbau 1 gebt ihr nur die Wahrscheinlichkeiten an. Bei Aufbau 2 und 3 geht ihr in drei Schritten vor:

1. **Hypothese:** Stellt eine Hypothese auf und begründet sie.
2. **Überprüfen:** Führt das Experiment mit der Simulation durch.
3. **Abgleich:** Vergleicht Hypothese und Ergebnis.

Die nächste Aufgabe erscheint erst, wenn die aktuelle erledigt ist. „Weiter“ wird frei, wenn alle Aufgaben einer Seite erledigt sind.

## Aufbau 1: ein Strahlteiler {#k1-a1}

Auf dem Experimentiertisch stehen eine Einzelphotonenquelle, ein Strahlteiler und zwei Detektoren.

### Skizze: Aufbau 1 {.werkzeug name="dcaufbau" modus="a1" #a1-skizze}

### Aufbau 1: Wahrscheinlichkeiten {.luecke sperrt versuche="3" #a1-wahrsch}

<!-- v3 (24.11.2026, Erprobung): Aufbau 1 nur Angabe der Wahrscheinlichkeiten, ohne Messung. In der Quelle Zahlenfelder mit „Prüfen“, hier Auswahllisten; nach drei falschen Versuchen die Lösung. -->
Die Quelle emittiert ein Photon. Gebt an, mit welcher Wahrscheinlichkeit nur Detektor 1, nur Detektor 2 oder beide Detektoren gleichzeitig (Koinzidenz) klicken.

- nur Detektor 1: {{50 %|0 %|25 %|75 %|100 %}}
- nur Detektor 2: {{50 %|0 %|25 %|75 %|100 %}}
- beide gleichzeitig (Koinzidenz): {{0 %|25 %|50 %|75 %|100 %}}

:::falsch
Noch nicht richtig. Überlegt, wie viele Klicks ein einzelnes Photon auslösen kann und wie der Strahlteiler auf die beiden Ausgänge wirkt.
:::
:::richtig
Richtig. Das Photon wird zufällig an genau einem der beiden Detektoren nachgewiesen, an jedem mit einer Wahrscheinlichkeit von 50 %. Beide Detektoren klicken nie gleichzeitig.
:::
:::nach_versuchen
Noch nicht richtig. Die Lösung: Das Photon wird zufällig an genau einem der beiden Detektoren nachgewiesen, an jedem mit einer Wahrscheinlichkeit von 50 %. Beide Detektoren klicken nie gleichzeitig (Koinzidenz 0 %).
:::

## Aufbau 2: zwei Spiegel {#k1-a2}

Der Aufbau wird um zwei Spiegel ergänzt.

### Aufbau 2: Hypothese {.werkzeug name="vorhersage" skizze="a2" koinzidenz="ja" sperrt #a2-pred}

<!-- v3 (24.11.2026): Aufbau 2 mit Koinzidenz (Moritz) -->
Stellt eine Hypothese auf, mit welcher Wahrscheinlichkeit nur Detektor 1, nur Detektor 2 oder beide Detektoren gleichzeitig (Koinzidenz) klicken. Tragt eure Werte ein und begründet sie in einem Satz.

### Aufbau 2: Begründung der Hypothese {.vermutung sperrt #a2-why platzhalter="Wir erwarten …, weil …"}

### Aufbau 2: Überprüfen {.werkzeug name="aufbau" modus="2" koinzidenz="ja" vorhersage="drei-aufbauten/k1-a2/a2-pred" sperrt #a2-mess}

Überprüft eure Hypothese mit der Simulation. Lasst die Quelle einzelne Photonen oder 100 bzw. 1000 auf einmal emittieren, insgesamt mindestens 1000.

:::info
Hinweis: Jedes Messergebnis ist zufällig. Deshalb weicht das Ergebnis immer etwas von der theoretischen Wahrscheinlichkeit ab. Bei 100 Photonen sind Abweichungen von 10 Prozentpunkten möglich, bei 1000 Photonen meist nur noch 2 bis 3 Prozentpunkte. Je mehr Einzelmessungen durchgeführt werden, desto näher liegt der Anteil an der Wahrscheinlichkeit.
:::

### Aufbau 2: Abgleich {.werkzeug name="abgleich" vorhersage="drei-aufbauten/k1-a2/a2-pred" messung="drei-aufbauten/k1-a2/a2-mess" koinzidenz="ja" sperrt #a2-abgl}

<!-- v3 (24.11.2026): Die Aufgabe erscheint nur, wenn Hypothese und Messung nicht zusammenpassen (Detektor 1 weicht mehr als 8 Prozentpunkte ab oder Koinzidenz über 8 %). Passt sie, steht nur „Eure Hypothese passt zum Ergebnis.“ und es geht ohne Eingabe weiter. -->
Eure Hypothese passt nicht zum Ergebnis. Gebt an, welche Annahme in eurer Begründung falsch war.

:::lehrkraft
Diese Aufgabe sehen die Lernenden nur, wenn ihre Hypothese nicht zum Ergebnis passt (Abweichung über 8 Prozentpunkte). Passt sie, erscheint nur „Eure Hypothese passt zum Ergebnis.“ und es geht ohne Eingabe weiter.
:::

## Aufbau 3: zweiter Strahlteiler {#k1-a3}

Der Aufbau wird um einen weiteren Strahlteiler ergänzt.

### Aufbau 3: Hypothese {.werkzeug name="vorhersage" skizze="a3" sperrt #a3-pred}

Stellt eine Hypothese auf, mit welcher Wahrscheinlichkeit jeder der beiden Detektoren klickt. Tragt eure Werte ein und begründet sie in einem Satz.

### Aufbau 3: Begründung der Hypothese {.vermutung sperrt #a3-why platzhalter="Wir erwarten …, weil …"}

### Aufbau 3: Überprüfen {.werkzeug name="aufbau" modus="3" vorhersage="drei-aufbauten/k1-a3/a3-pred" sperrt #a3-mess}

Überprüft eure Hypothese mit der Simulation. Lasst die Quelle einzelne Photonen oder 100 bzw. 1000 auf einmal emittieren, insgesamt mindestens 1000.

:::info
Hinweis: Jedes Messergebnis ist zufällig. Deshalb weicht das Ergebnis immer etwas von der theoretischen Wahrscheinlichkeit ab. Bei 100 Photonen sind Abweichungen von 10 Prozentpunkten möglich, bei 1000 Photonen meist nur noch 2 bis 3 Prozentpunkte. Je mehr Einzelmessungen durchgeführt werden, desto näher liegt der Anteil an der Wahrscheinlichkeit.
:::

### Aufbau 3: Abgleich {.werkzeug name="abgleich" vorhersage="drei-aufbauten/k1-a3/a3-pred" messung="drei-aufbauten/k1-a3/a3-mess" sperrt #a3-abgl}

<!-- v3 (24.11.2026): Die Aufgabe erscheint nur, wenn Hypothese und Messung nicht zusammenpassen (Detektor 1 weicht mehr als 8 Prozentpunkte ab oder Koinzidenz über 8 %). Passt sie, steht nur „Eure Hypothese passt zum Ergebnis.“ und es geht ohne Eingabe weiter. -->
Eure Hypothese passt nicht zum Ergebnis. Gebt an, welche Annahme in eurer Begründung falsch war.

:::lehrkraft
Diese Aufgabe sehen die Lernenden nur, wenn ihre Hypothese nicht zum Ergebnis passt (Abweichung über 8 Prozentpunkte). Passt sie, erscheint nur „Eure Hypothese passt zum Ergebnis.“ und es geht ohne Eingabe weiter.
:::

### Skizze: Muster am realen Aufbau und Detektor 1 {.foto #a3-skizze}

Schaut in die Mitte der Muster an eurem realen Aufbau. Ordnet die beiden Schirme den Detektoren 1 und 2 zu.

### Zuordnung der Schirme zu den Detektoren {.frei sperrt #a3-leit}

Abgleich der Simulation mit dem realen Experiment: Welcher Schirm gehört zu welchem Detektor?

### Entstehung der gegensätzlichen Muster {.frei sperrt #a3-muster}

<!-- v3 (24.11.2026): Phasensprünge und Phasendifferenz nicht mehr im Kurs, nur als Hilfe (im Aufbau-Teil erarbeitet) -->
Erläutert mithilfe der Phasendifferenzen, die ihr im Aufbau-Teil ermittelt habt, die Entstehung von zwei gegensätzlichen Mustern in dem Aufbau.

<!-- Entwurf von Claude nach NUN-AB 01 „MZI Aufbau und Phasensprünge“, bitte prüfen -->
:::mehr Hilfe: Phasensprünge
Auf den Schirmen des realen Aufbaus sind gegensätzliche Interferenzmuster zu beobachten, an den Detektoren der Simulation gegensätzliche Zählraten. Diese werden durch Phasendifferenzen hervorgerufen, die bei Reflexionen an den Bauteilen entstehen. Für die Bauteile im Interferometer gilt:

- **Strahlteiler:** Bei der Reflexion entsteht ein Phasensprung von π/2, bei der Transmission ändert sich die Phase nicht.
- **Spiegel:** Bei der Reflexion entsteht ein Phasensprung von π.
:::

### Aufbau 3: Kurze Kontrolle zu den Mustern {.mc sperrt #a3-mus}

<!-- Entwurf Claude 24.11.2026, bitte prüfen -->
Wodurch entstehen die gegensätzlichen Muster an den beiden Ausgängen?

:::antworten
- [x] Die Phasendifferenz zwischen den beiden klassisch denkbaren Möglichkeiten ist an Ausgang 1 eine andere als an Ausgang 2.
- [ ] Strahlteiler 2 lässt zu Ausgang 1 mehr durch als zu Ausgang 2.
- [ ] Die beiden Arme des Interferometers sind unterschiedlich lang.
- [ ] An Ausgang 2 trägt nur eine der beiden klassisch denkbaren Möglichkeiten bei.
:::
:::falsch
Noch nicht richtig. Öffnet oben die Hilfe „Phasensprünge“ und vergleicht für jeden Ausgang die Summen der Phasensprünge der beiden klassisch denkbaren Möglichkeiten. Ausführlich steht das im Aufbau-Teil auf der Seite „Vergleich der Interferenzmuster“.
:::
:::richtig
Richtig.
:::

## Druck in der Küvette verändern {#k1-phase}

<!-- v2 (19.11.2026): Gangunterschied statt Phasenverschiebung; setzt die Seite „Gangunterschied“ der Aufbau-Lernumgebung voraus. -->
<!-- 30.11.2026: Gangunterschied über den Druck in einer Küvette wie bei der Messung des Brechungsindex (Brücke zum Kapitel Brechungsindex). -->
Bei der Messung des Brechungsindex habt ihr den Gangunterschied Δs verändert, indem ihr den Druck in der Küvette abgesenkt habt. Dabei haben sich die Interferenzmuster immer wieder verändert. Bisher waren in der Simulation beide Arme exakt gleich lang (Δs = 0). Jetzt steht auch in der Simulation eine Küvette im Arm über Spiegel 1. Ihr untersucht, welchen Einfluss der Gangunterschied auf die Zählraten der Detektoren hat, wenn die Einzelphotonenquelle jeweils genau ein Photon emittiert.

### Druck in der Küvette verändern: Hypothese {.vermutung sperrt #ph-hyp platzhalter="Wir erwarten …, weil …"}

Stellt eine Hypothese auf, wie sich die Anteile der Messergebnisse an D1 und D2 ändern, wenn ihr den Druck in der Küvette so weit absenkt, dass sich der Gangunterschied von 0 bis λ ändert. Begründet sie mithilfe eurer Messung am klassischen Interferometer.

### Druck in der Küvette verändern: Überprüfen {.werkzeug name="spiegel" kuevette="ja" sperrt #ph-mess}

Führt das Experiment mit der Simulation durch: Stellt mit dem Regler mindestens 5 verschiedene Drücke und damit Gangunterschiede ein und nehmt bei jedem Wert 1000 Messungen vor. Die Messungen erscheinen in der Tabelle und im Diagramm.

### Druck in der Küvette verändern: Kurze Kontrolle {.mc sperrt #ph-kontrolle}

Wie hängt der Anteil der Messergebnisse an Detektor 1 vom Gangunterschied Δs ab?

:::antworten
- [ ] Er bleibt bei allen Δs ungefähr gleich.
- [x] Er ändert sich mit Δs zwischen nahezu 100 % und nahezu 0 %.
- [ ] Er ändert sich nur bei genau einem Wert von Δs.
:::
:::falsch
Schaut euch eure Messungen als Diagramm an.
:::

### Druck in der Küvette verändern: Abgleich {.frei sperrt #ph-abgl platzhalter="Der Anteil an Detektor 1 …"}

Beschreibt den Einfluss des Gangunterschieds auf die Zählraten der Detektoren. Vergleicht mit eurer Hypothese und mit den Interferenzmustern am klassischen Interferometer.

## Klassisch und quantenphysikalisch {#k1-vgl}

<!-- v2 (20.11.2026): Lernprodukt Vergleichstabelle statt Widerspruch -->
Ihr habt das Mach-Zehnder-Interferometer klassisch mit einem Laser und quantenphysikalisch mit einer Einzelphotonenquelle untersucht. Jetzt vergleicht ihr beide.

### Vergleich klassisch und quantenphysikalisch {.werkzeug name="vergleich" teil="weiss" sperrt #vgl-tab}

<!-- v3 (24.11.2026): nur die weißen Felder allein, die grauen gemeinsam nach dem Stopp -->
Vergleicht das klassische und das quantenphysikalische Interferometer. Füllt dazu die weißen Felder der Tabelle aus. Die grauen Felder füllen wir anschließend gemeinsam aus.

:::mehr Wo findet ihr das?
- **Was wird gemessen?** Klassisch: eure Beobachtungen und Fotos am realen Aufbau. Quantenphysikalisch: Seite „Aufbau 1“.
- **Koinzidenzmethode:** Quantenphysikalisch: Seiten „Aufbau 1“ und „Aufbau 2“. Die klassische Spalte füllen wir gemeinsam aus.
- **Mach-Zehnder-Interferometer:** Klassisch: Aufbau-Teil, Seite „Vergleich der Interferenzmuster“. Quantenphysikalisch: Seite „Aufbau 3“.
- **Gangunterschied verändern:** Klassisch: Aufbau-Teil, Seiten „Messprinzip“ und „Messung und Diagramm“. Quantenphysikalisch: Seite „Druck in der Küvette verändern“.
- **Beschreibung:** Klassisch: Wie entsteht ein Interferenzmuster? Quantenphysikalisch: Womit habt ihr am Einzelphotonen-Mach-Zehnder-Interferometer die Zählraten vorhergesagt?
:::

### Stopp: Vergleichstabelle {.info}

<!-- v3 (24.11.2026): gemeinsamer Abgleich der Tabelle (Erprobung 24.11.) -->
:::info
Wartet hier auf die anderen Gruppen. Gleich vergleichen wir eure Tabellen gemeinsam und füllen die grauen Felder aus.
:::

:::lehrkraft
Leitfragen für den gemeinsamen Abgleich:

- Was habt ihr in den weißen Feldern eingetragen? Wo unterscheiden sich die Gruppen?
- Koinzidenz klassisch: Was wäre mit dem Laser zu erwarten? (Simulation unten vorführen.)
- Beschreibung: Womit erklärt ihr die Muster am realen Aufbau, womit die Zählraten der Detektoren? (Wortspeicher)

Die Simulation „Koinzidenzmethode mit Laser und Einzelphotonenquelle“ zum Vorführen steht weiter unten auf dieser Karte, nach „Lücken ergänzen“ (im Betreuungsmodus schon jetzt sichtbar).
:::

:::lehrkraft
Erwartungshorizont (klassisch | quantenphysikalisch):

- **Was wird gemessen?** Helligkeit auf dem Schirm, ändert sich kontinuierlich | einzelne Klicks; aus vielen Messungen ergibt sich die Zählrate
- **Koinzidenzmethode (Aufbau 1):** Koinzidenzen treten auf, weil die Intensität auf beide Ausgänge aufgeteilt wird (beide Schirme gleich hell) | keine Koinzidenzen: jedes Photon wird an genau einem Detektor nachgewiesen, nie an beiden zugleich; zufällig, je 50 %
- **Mach-Zehnder-Interferometer (Aufbau 3), gleich lange Arme:** Mitte von Schirm 1 hell, von Schirm 2 dunkel | nur D1 klickt, D2 nie
- **Gangunterschied verändern:** Muster wechseln periodisch, bei λ/2 vertauscht | Anteile wechseln periodisch zwischen 100 % und 0 %, gleicher Verlauf
- **Beschreibung:** Welle wird am Strahlteiler geteilt, Teilwellen überlagern sich | Wahrscheinlichkeiten; zwei ununterscheidbare klassisch denkbare Möglichkeiten tragen beide bei
:::

### Zusatzaufgabe: Wesenszüge {.frei optional #zus-k1}

<!-- v3 (24.11.2026): steht jetzt im Stopp nach der Vergleichstabelle (Aufgabe für die Wartezeit). -->
Während ihr wartet: Aus den Doppelspaltexperimenten kennt ihr unter anderem diese Wesenszüge der Quantenphysik:

- Statistisches Verhalten: Einzelne Messergebnisse lassen sich nicht vorhersagen, ihre Häufigkeiten schon.
- Fähigkeit zur Interferenz: Führen mehrere klassisch denkbare Möglichkeiten zum selben Messergebnis, kann Interferenz auftreten.
- Eindeutige Messergebnisse: Jede Messung liefert ein eindeutiges Ergebnis.

Erläutert jeden Wesenszug an einer Beobachtung am Einzelphotonen-Mach-Zehnder-Interferometer.

### Notizen zur Zeile „Beschreibung“ {.frei optional #vgl-notiz}

<!-- Entwurf Claude 24.11.2026, bitte prüfen. In der Quelle erscheint diese Aufgabe erst nach „Wesenszüge festhalten“; hier steht sie gleich da (Plattform). -->
Bereitet die Zeile „Beschreibung“ vor: Ordnet die Begriffe aus dem Wortspeicher der klassischen oder der quantenphysikalischen Spalte zu und haltet eure Ideen in den Notizen fest.

**Wortspeicher:** Teilwelle, Überlagerung, Phasendifferenz, Gangunterschied, Helligkeit, Klick, Zählrate, Wahrscheinlichkeit, klassisch denkbare Möglichkeiten, ununterscheidbar

### Besprechung der Vergleichstabelle {.checkliste sperrt #vgl-besprechung}

<!-- v3: In der Quelle der Knopf „Die Besprechung ist beendet“. Hier ein Haken in derselben Karte, damit die Kartenzahl des Kurses gleich bleibt (ein Engine-Test zählt sie); erst danach erscheinen die grauen Felder. -->
Hakt ab, sobald die gemeinsame Besprechung beendet ist.

:::liste
Die Besprechung ist beendet.
:::

### Vergleich: graue Felder {.werkzeug name="vergleich" teil="grau" quelle="drei-aufbauten/k1-vgl/vgl-tab" sperrt #vgl-luecken}

**Lücken ergänzen:** Ergänzt die grauen Felder der Tabelle mit den Ergebnissen der gemeinsamen Besprechung.

:::mehr Wortspeicher
Teilwelle, Überlagerung, Phasendifferenz, Gangunterschied, Helligkeit, Klick, Zählrate, Wahrscheinlichkeit, klassisch denkbare Möglichkeiten, ununterscheidbar
:::

### Koinzidenzmethode mit Laser und Einzelphotonenquelle {.werkzeug name="koinzidenz" optional #vgl-koinz}

<!-- v3: In der Quelle nur für Lehrkräfte zum Vorführen; hier steht die Simulation nach der Besprechung, unter „Lücken ergänzen“ (Entscheidung Moritz, 29.11.2026). -->
Quelle auswählen, jeweils 1000 Messungen vornehmen und vergleichen, wie oft beide Detektoren gleichzeitig klicken. Der Laser ist so stark abgeschwächt, dass er im Mittel ein Photon pro Messung emittiert.

### Ausblick {.info}

:::info
In Aufbau 2 lässt sich aus dem Detektor, der klickt, auf Reflexion oder Transmission am ersten Strahlteiler schließen. Interferenz gibt es dort nicht. In Aufbau 3 tritt Interferenz auf, dafür lässt sich dort nicht sagen, ob das Photon am ersten Strahlteiler reflektiert oder transmittiert wurde. Unklar ist jedoch, ob man nur nicht weiß, was am ersten Strahlteiler passiert, oder ob es grundsätzlich nicht feststeht.
:::
