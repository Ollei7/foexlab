---
titel: "Brechungsindex"
nr: 5
oeffnet_nach: felder:muster/a-k4-gang
grund: "Öffnet sich nach der Seite „Gangunterschied“ in Kapitel 4."
---
<!-- Neu 30.11.2026: Kapitel nach Inhalte/11-brechungsindex.md der Quelle „MZI Kurs mit Brechungsindex und QR“ (Vorschlag eines Kollegen, mit Moritz abgestimmt). Die Messung ersetzt die frühere Gangunterschied-Simulation in Kapitel 4. Auswertung (Fit-Funktion, R²) im Taschenrechner des iPads, nicht in der Lernumgebung (Moritz, 30.11.). -->

## Licht im Medium {#b-medium}

Kleine Gangunterschiede verändern die Interferenzmuster. Ein Gangunterschied entsteht nicht nur, wenn ein Arm länger ist als der andere. Er entsteht auch, wenn das Licht in einem Arm durch ein anderes Medium läuft. In diesem Kapitel nutzt ihr das, um den Brechungsindex von Luft zu bestimmen.

### Animation: Licht im Medium {.werkzeug name="animation" #br-anim-zeigen}

<!-- 30.11. (Moritz): Die Animation steht direkt unter dem Aufgabentext wie in der Quelle. Das Werkzeug „animation“ ersetzt den Link durch die eingebettete Datei; der Link bleibt im Text, damit der Bau die Datei mitkopiert. Die Antwort steht im Feld darunter (ID #br-anim unverändert). -->
Wählt in der Animation zunächst Wasser als Medium aus. Beschreibt die Ausbreitung des Lichts im Vergleich zum Vakuum mit der Marke „ohne Material“. Wählt anschließend nacheinander mindestens drei verschiedene Materialien und startet jeweils die Wellenfront. Vergleicht die Ausbreitung erneut im Material mit der Marke „ohne Material“.

[Animation „Licht im Medium“ öffnen](media/lichtgeschwindigkeit-animation.html)

### Beobachtung: Licht im Medium {.frei sperrt #br-anim platzhalter="Im Material …, gleich bleibt …"}

### Brechungsindex Info {.info}

:::info
In der Animation breitet sich das Licht in verschiedenen Medien unterschiedlich schnell aus. Die Eigenschaft eines Mediums, die das beschreibt, heißt **optische Dichte**: Je größer die optische Dichte eines Mediums ist, desto kleiner ist die Ausbreitungsgeschwindigkeit des Lichts darin.

Im Vakuum breitet sich Licht mit der Lichtgeschwindigkeit \(c_0 \approx 3 \cdot 10^{8}\,\text{m/s}\) aus, in einem Medium mit der kleineren Ausbreitungsgeschwindigkeit \(c_{Medium}\). Die optische Dichte wird durch den **Brechungsindex** \(n\) angegeben, das Verhältnis der beiden Geschwindigkeiten:

\[n = \frac{c_0}{c_{Medium}}\]

Im Vakuum gilt \(n = 1\), in jedem Medium ist \(n > 1\). Für Wasser ist \(n \approx 1{,}33\), für Plexiglas \(n \approx 1{,}49\) und für Diamant \(n \approx 2{,}42\). Der Brechungsindex hat keine Einheit.

Beim Übergang in ein Medium bleibt die Frequenz \(f\) des Lichts gleich. Wegen \(c = \lambda \cdot f\) verringert sich die Wellenlänge im Medium auf \(\lambda_{Medium} = \frac{\lambda_0}{n}\). Eine Strecke \(L\) im Medium enthält damit \(n\)-mal so viele Wellenlängen wie dieselbe Strecke im Vakuum. Für die Phasendifferenz der Teilwellen ist deshalb die **optische Weglänge** \(n \cdot L\) entscheidend.

**Gase.** Bei einem Gas hängt die optische Dichte von der Teilchendichte ab, und die Teilchendichte lässt sich über den Druck variieren: Sinkt der Druck, sinken die Teilchendichte und damit der Brechungsindex. Luft hat bei Normalbedingungen den Brechungsindex \(n_{Luft} \approx 1{,}000292\).
:::

### Kontrolle: Brechungsindex {.mc sperrt #bn}

Welche Größe gibt der Brechungsindex \(n\) eines Mediums an?

:::antworten
- [x] Das Verhältnis der Lichtgeschwindigkeit im Vakuum zur Ausbreitungsgeschwindigkeit im Medium.
- [ ] Das Verhältnis der Ausbreitungsgeschwindigkeit im Medium zur Lichtgeschwindigkeit im Vakuum.
- [ ] Das Verhältnis der Frequenz des Lichts im Vakuum zur Frequenz des Lichts im Medium.
- [ ] Das Verhältnis der Dichte des Mediums zur Dichte von Wasser bei Normalbedingungen.
:::
:::richtig
Richtig.
:::
:::falsch
Noch nicht richtig. Vergleicht mit der Definition \(n = \frac{c_0}{c_{Medium}}\) im Kasten oben.
:::

## Messprinzip {#b-prinzip}

Luft verändert die Ausbreitungsgeschwindigkeit des Lichts im Vergleich zum Vakuum nur minimal. Dieser Unterschied ist mit dem Mach-Zehnder-Interferometer messbar.

:::info
In einen Arm des Interferometers wird eine mit Luft gefüllte Küvette gestellt. Mit einer Pumpe wird der Druck in der Küvette verringert. Mit dem Druck sinkt die Teilchendichte der Luft und damit ihr Brechungsindex. Die optische Weglänge in diesem Arm verringert sich, und der Gangunterschied zwischen den beiden Armen ändert sich.

**Messidee.** Während der Druck sinkt, wird die Mitte des Interferenzmusters auf einem Schirm beobachtet. Gezählt wird, wie oft sie von dunkel über hell wieder dunkel oder von hell über dunkel zu hell wird. Ein vollständiger Wechsel entspricht einer Änderung des Gangunterschieds um eine Wellenlänge \(\lambda\). Gemessen werden also zwei Größen: die Anzahl der Wechsel \(\Delta N\) und die zugehörige Druckänderung \(\Delta p\).
:::

### Kontrolle: Halber Wechsel {.mc sperrt #bhalb}

<!-- ersetzt das Ergebnis „λ/2: Muster vertauscht“ der früheren Gangunterschied-Simulation. Die zweite Kontrolle der Quellvorlage („Muster vertauscht“) hat keinen Text und entfällt (Moritz, 30.11.). -->
Die Mitte des Musters auf Schirm 1 wechselt beim Abpumpen von hell zu dunkel. Um welchen Betrag hat sich der Gangunterschied zwischen den beiden Armen dabei geändert?

:::antworten
- [ ] Um \(\frac{\lambda}{4}\).
- [x] Um \(\frac{\lambda}{2}\).
- [ ] Um \(\lambda\).
- [ ] Um \(2\lambda\).
:::
:::richtig
Richtig.
:::
:::falsch
Noch nicht richtig. Ein vollständiger Wechsel dunkel – hell – dunkel entspricht einer Änderung um \(\lambda\). Welcher Teil davon ist der Wechsel von hell zu dunkel?
:::

## Messung und Diagramm {#b-mess}

Führt die Messung am realen Aufbau durch und wertet sie aus.

### Messreihe: Druckänderung und Anzahl der Wechsel {.messtabelle sperrt #br-mess}

<!-- Quelle: „+ Zeile“; die Plattform nennt den Knopf „Zeile hinzufügen“. Spalte ΔN/Δp ergänzt (Moritz, 30.11.). -->
Senkt den Druck in der Küvette schrittweise ab. Protokolliert für jeden Messpunkt die Druckänderung \(\Delta p\) in mbar und die Anzahl der Wechsel \(\Delta N\) seit Beginn der Messung. Nehmt mindestens fünf Messwertpaare auf. Weitere Zeilen erhaltet ihr über „Zeile hinzufügen“.

:::spalten
dp | Druckänderung Δp | mbar
dN | Anzahl der Wechsel ΔN |
q = dN/dp | Quotient ΔN/Δp | 1/mbar
:::
:::diagramm
x = dp, y = dN, ausgleich = keiner
:::

### Gewählte Fit-Funktion und Begründung {.frei sperrt #br-beurteil platzhalter="Wir wählen …, weil …"}

<!-- Quelle: Auswahl der Fit-Funktion in der Lernumgebung. Hier im Taschenrechner des iPads (Moritz, 30.11.); Text entsprechend angepasst. -->
Das Diagramm zeigt \(\Delta N\) in Abhängigkeit von \(\Delta p\). Übertragt eure Messwerte in den Taschenrechner auf eurem iPad (z. B. GeoGebra oder CAS). Wählt dort nacheinander verschiedene Fit-Funktionen aus. Ermittelt die Fit-Funktion, die den Zusammenhang zwischen \(\Delta N\) und \(\Delta p\) am besten beschreibt, und begründet eure Entscheidung mithilfe des Diagramms und des Bestimmtheitsmaßes \(R^2\). Notiert die Gleichung eurer Fit-Funktion mit ihren Parametern.

## Brechungsindex berechnen {#b-erg}

Aus der Steigung \(m = \frac{\Delta N}{\Delta p}\) der Ursprungsgeraden lässt sich der Brechungsindex von Luft berechnen. Dazu werden außerdem der Außendruck \(p_0\), die Wellenlänge \(\lambda\) des Lasers und die Länge \(L\) der Küvette benötigt:

\[n_{Luft} = 1 + \frac{\Delta N}{\Delta p} \cdot \frac{\lambda}{L} \cdot p_0\]

:::mehr Woher kommt die Formel?
Für kleine Druckänderungen ist \(n_{Luft} - 1\) in sehr guter Näherung proportional zur Teilchendichte und damit zum Druck. Wird der Druck gegenüber dem Außendruck \(p_0\) um \(\Delta p\) verringert, ändert sich der Brechungsindex um \(\Delta n\), und es gilt:

\[\frac{\Delta n}{n_{Luft} - 1} = \frac{\Delta p}{p_0}\]

Die optische Weglänge im Arm mit der Küvette ändert sich dadurch um \(\Delta n \cdot L\). Jede Änderung um eine Wellenlänge ergibt einen Wechsel. Bei \(\Delta N\) Wechseln gilt:

\[\Delta N \cdot \lambda = \Delta n \cdot L\]

Einsetzen und Auflösen nach \(n_{Luft}\) ergibt die Gleichung oben.

Hinweis: \(\lambda\), \(L\) und \(p_0\) müssen in zueinander passenden Einheiten eingesetzt werden.
:::

### Angaben zu eurem Aufbau {.werkzeug name="angaben" laenge="5 cm" sperrt #br-angaben}

<!-- 30.11. (Moritz): Die Gruppen wählen die Wellenlänge ihres Lasers selbst (532 nm grün oder 632 nm rot) und messen den Außendruck p₀ im Labor; L = 5 cm bleibt fest. Vorher stand im Text λ = 532 nm und p₀ = 1013 mbar. -->
Wählt die Wellenlänge eures Lasers aus. Messt den Außendruck \(p_0\) im Labor und tragt ihn in mbar ein.

### Rechenweg und Ergebnis {.frei sperrt #br-rechnung platzhalter="Rechenweg mit Einheiten, Steigung m, Ergebnis für n"}

<!-- Quelle: Eingabefelder λ, L, p₀ (vorbelegt 532 nm, 5 cm, 1013 mbar), Steigung und Ergebnis mit automatischer Prüfung. Hier Freitext ohne Prüfung (Moritz, 30.11.); die Prüfhinweise der Quelle als Tipps. λ und p₀ stehen seit 30.11. im Feld „Angaben zu eurem Aufbau“. -->
Berechnet den Brechungsindex von Luft mit der Steigung eurer Fit-Funktion und euren Angaben zum Aufbau. Gebt euren Rechenweg mit Einheiten an und notiert die Steigung und euer Ergebnis.

:::tipp
Prüft die Einheiten: \(\lambda\) und \(L\) müssen in derselben Einheit stehen, und \(p_0\) muss in derselben Einheit stehen wie \(\Delta p\) in der Steigung.
:::
:::tipp
Rundet nicht zu früh: \(n - 1\) ist sehr klein. Gebt \(n\) deshalb mit mindestens fünf Nachkommastellen an.
:::

:::lehrkraft
Erwartung (Hintergrund Aufbau): Bei \(\lambda = 532\,\text{nm}\) etwa 5 Wechsel pro 200 mbar, also \(m \approx 0{,}025\) pro mbar; bei \(\lambda = 632\,\text{nm}\) entsprechend weniger Wechsel, \(m \approx 0{,}021\) pro mbar (gerechnet: \(0{,}025 \cdot 532 / 632 \approx 0{,}021\), nicht gemessen). Der erwartete Wert hängt vom gemessenen Außendruck \(p_0\) ab, denn \(n_{Luft} - 1\) ist proportional zum Druck: Bei Normaldruck (1013 mbar) ergibt sich \(n_{Luft} \approx 1{,}00027\), nahe dem Literaturwert 1,000292; bei niedrigerem Außendruck etwas weniger.
:::

### Vergleich mit dem Literaturwert und mögliche Ursachen für Abweichungen {.frei sperrt #br-vgl}

Vergleicht euren Messwert mit dem Literaturwert \(n = 1{,}000292\) (bei Normalbedingungen). Nennt mögliche Ursachen für die Abweichung.
