---
titel: Die Grundlagen der Quantenphysik
nr: 2
oeffnet_nach: quiz:schluesselverteilungsproblem/verstaendnisfragen-kapitel-1
---
<!-- Überarbeitet 09.12.2026 (Claude, Pakete A–D, freigegeben von Moritz). Vorlage: Website der Bachelorarbeit / Repo-Archiv. -->
Um zu verstehen, wie die sichere Kommunikation mit dem BB84-Protokoll funktioniert, müssen zunächst einige Grundbegriffe geklärt werden. Nehmt euch die Zeit, die ihr braucht, und haltet zwischendurch euer neues oder aufgefrischtes Wissen in den Textfeldern fest.

## Das Einzelphoton und sein Zustand

Das Photon ist das Quantenobjekt des Lichts.

Einem Photon lässt sich vor einer Messung nicht in jedem Fall ein Ort oder eine Polarisation zuschreiben. Zur Beschreibung nutzt man stattdessen den **quantenmechanischen Zustand** |ψ⟩.

Im Zustand sind alle möglichen Messergebnisse eines Experiments mit ihren Wahrscheinlichkeiten zusammengefasst. Der Zustand beschreibt damit keine bereits vorliegende Eigenschaft des Objekts, sondern ist ein Vorhersagekatalog für alle möglichen Messergebnisse. Solange keine Messung erfolgt ist, kann man einem Photon keine Eigenschaften zuschreiben, die sich erst durch die Messung feststellen lassen.

:::merksatz
Was ein Photon „vor“ einer Messung tut, ob es sich „irgendwo befindet“ oder wie es sich „bewegt“, lässt sich deshalb nicht beantworten.
:::

### Erläutert, was ein Quantenzustand ist. {.frei platzhalter="…" #def-zustand}

## Präparation: Einen Zustand gezielt herstellen

Die Präparation erfolgt beim **Sender (Alice)**. Alice besteht aus einer Lichtquelle, in unserem Fall einem Laser, und einem Polarisationsdreher mit vier Winkeleinstellungen.

![Alice](media/alice.jpg) ![Alices Polarisationsdreher](media/alice-poldreher.jpg)

Präparation ist der gezielte experimentelle Eingriff von Alice, durch den das Photon in einen definierten und bekannten Zustand |ψ⟩ gebracht wird. Durch die Präparation ist festgelegt, welche Wahrscheinlichkeiten für die Ergebnisse aller nachfolgenden Messungen gelten.

Mit den vier Winkeleinstellungen des Polarisationsdrehers kann Alice vier verschiedene Polarisationszustände präparieren. Sie lassen sich in die zwei Basen [+] und [×] einteilen:

**Zustände der [+]-Basis**

- Zustand: |→⟩ (90°)
- Zustand: |↑⟩ (0°)

**Zustände der [×]-Basis**

- Zustand: |↗⟩ (45°)
- Zustand: |↘⟩ (−45°)

:::mehr Warum spricht man von „[+]-Basis“ und „[×]-Basis“?
Alice braucht für die Präparation nur einen Polarisationsdreher und präpariert immer nur einen Zustand. Woher kommen dann der Begriff „Basis“ und die Zeichen + und ×? Eine **Basis** ist ein Paar zweier zueinander senkrechter Zustände, mit denen sich jeder Polarisationszustand beschreiben lässt:

- **[+]-Basis:** besteht aus |↑⟩ und |→⟩ (vertikal / horizontal)
- **[×]-Basis:** besteht aus |↗⟩ und |↘⟩ (diagonal / antidiagonal)

„Alice präpariert in der [+]-Basis“ heißt daher: Sie wählt einen der beiden Zustände aus diesem Paar, entweder |↑⟩ oder |→⟩. Die Basis gibt an, aus welchem Paar sie wählt, nicht, dass sie beide gleichzeitig präpariert.
:::

Präpariert für die nächste Aufgabe den Zustand **|→⟩**: Sucht in der Liste oben den passenden Drehwinkel und stellt ihn an Alices Polarisationsdreher ein.

### Polarisationsdreher: die vier Einstellungen {.werkzeug name="praeparation"}

### Erläutert, was die Präparation eines Quantenzustands bedeutet. {.frei platzhalter="…" #def-praeparation}

## Messung: Ein irreversibler Eingriff

Damit der von Alice präparierte Zustand zur Informationsübertragung genutzt werden kann, muss Bob eine Messung durchführen.

In der Quantenphysik ist eine Messung kein passives Ablesen oder bloßes „Nachschauen“. Eine Messung ist eine physikalische Wechselwirkung zwischen Messapparat und Quantenobjekt, die ein konkretes, eindeutiges Ergebnis liefert.

Um Polarisationszustände zu unterscheiden, braucht man einen Messapparat. Er besteht aus einem Polarisationsdreher mit zwei Winkeleinstellungen, einem Polarisationsstrahlteiler und zwei Detektoren. Der Polarisationsstrahlteiler hat zwei Ausgänge mit je einem Detektor (Detektor 0 und Detektor 1); die beiden Ausgänge gehören zu zueinander senkrechten Polarisationsrichtungen.

Genau wie Alice in zwei verschiedenen Basen präparieren kann, kann der Messapparat in zwei verschiedenen Basen messen. Ein **Messapparat der [+]-Basis** unterscheidet eindeutig zwischen den Zuständen |→⟩ und |↑⟩. Ein **Messapparat der [×]-Basis** unterscheidet eindeutig zwischen den Zuständen |↗⟩ und |↘⟩.

Welche Basis für die Messung verwendet wird, legt die Einstellung des Polarisationsdrehers fest: Bei **0°** misst Bob in der **[+]-Basis**, bei **45°** in der **[×]-Basis**.

**Aufbau des Messapparats:**

### Messapparat {.umschalter}
:::ansicht [+] Messapparat
![Messapparat der [+]-Basis: Polarisationsdreher 0°, Polarisationsstrahlteiler, Detektor 0 für |↑⟩ und Detektor 1 für |→⟩](media/messapparat-plus.svg)
:::
:::ansicht [×] Messapparat
![Messapparat der [×]-Basis: Polarisationsdreher 45°, Polarisationsstrahlteiler, Detektor 0 für |↘⟩ und Detektor 1 für |↗⟩](media/messapparat-kreuz.svg)
:::

### Erläutert, worin sich eine quantenphysikalische Messung (z. B. der Polarisation) von einer klassischen Messung wie dem Ablesen einer Temperatur unterscheidet. {.frei platzhalter="…" #def-messung}

## Experiment: Messapparat [+] mit Polarisationsdreher {#experiment-messapparat-plus}

Der Teilaufbau auf den Fotos ist der Messapparat und damit der Empfänger. Wir nennen ihn **Bob**.

![Bob, Messapparat](media/bob.jpg) ![Bob, Nahaufnahme](media/bob-polfilter.jpg)

Führt zuerst Messungen in der **[+]-Basis** durch. Bobs Polarisationsdreher steht dafür auf **0°** (siehe Foto). Alices Polarisationsdreher habt ihr schon so eingestellt, dass der Zustand **|→⟩** präpariert wird.

Bei jedem Druck auf den roten Knopf emittiert Alices Laser einen kurzen Laserpuls.

**A1:** Löst **10 Laserpulse** aus. Alice präpariert das Licht jedes Laserpulses im Zustand **|→⟩**. Beobachtet bei jedem Laserpuls, welcher Detektor ein Messergebnis anzeigt.

**A2:** Stellt Alices Polarisationsdreher so ein, dass der Zustand **|↑⟩** präpariert wird. Bobs Einstellung bleibt. Löst erneut **10 Laserpulse** aus.

**Aufgaben zum Experiment**

### Fragen zu A1: Zustand |→⟩ (horizontal) {.frei platzhalter="…"}
Beschreibt, welcher Detektor ein Messergebnis anzeigt, wenn Alice den Zustand |→⟩ präpariert.
:::loesung
**Beobachtung:** Bei jedem Laserpuls zeigt Detektor D1 ein Messergebnis an, Detektor D0 keines.
:::

### Fragen zu A1: Deutung |→⟩ {.frei platzhalter="…"}
Erklärt eure Beobachtung mithilfe der Begriffe **Zustand** und **Präparation**. Gebt an, mit welcher Wahrscheinlichkeit ein Photon im Zustand |→⟩ an D0 bzw. an D1 nachgewiesen wird.
:::loesung
**Deutung:** Alice hat mit dem Polarisationsdreher (90°) den Zustand |→⟩ präpariert. Der Messapparat der [+]-Basis unterscheidet |→⟩ und |↑⟩ eindeutig, deshalb zeigt immer D1 ein Messergebnis an. Nachweiswahrscheinlichkeit D1: **100 %**, D0: **0 %**.
:::

### Fragen zu A2: Zustand |↑⟩ (vertikal) {.frei platzhalter="…"}
Beschreibt, welcher Detektor ein Messergebnis anzeigt, wenn Alice den Zustand |↑⟩ präpariert.
:::loesung
**Beobachtung:** Bei jedem Laserpuls zeigt Detektor D0 ein Messergebnis an, Detektor D1 keines.
:::

### Fragen zu A2: Deutung |↑⟩ {.frei platzhalter="…"}
Erklärt eure Beobachtung mithilfe der Begriffe **Zustand** und **Präparation**. Gebt an, mit welcher Wahrscheinlichkeit ein Photon im Zustand |↑⟩ an D0 bzw. an D1 nachgewiesen wird.
:::loesung
**Deutung:** Alice hat mit dem Polarisationsdreher (0°) den Zustand |↑⟩ präpariert. Der Messapparat der [+]-Basis unterscheidet |↑⟩ und |→⟩ eindeutig, deshalb zeigt immer D0 ein Messergebnis an. Nachweiswahrscheinlichkeit D0: **100 %**, D1: **0 %**.
:::

## Experiment: Messapparat [×] mit Polarisationsdreher {#experiment-messapparat-kreuz}

Untersucht nun den Messapparat in der **[×]-Basis**. Präpariert bei **Alice** den Zustand **|↘⟩** (Drehwinkel in der Liste oben). Stellt **Bobs** Polarisationsdreher auf **45°**. Damit misst Bob in der [×]-Basis. Aufbau und Funktionsweise des Messapparats bleiben unverändert, gewechselt haben nur Präparations- und Messbasis.

**A1:** Löst **10 Laserpulse** aus. Alice präpariert das Licht jedes Laserpulses im Zustand **|↘⟩**. Beobachtet bei jedem Laserpuls, welcher Detektor ein Messergebnis anzeigt.

**A2:** Stellt Alices Polarisationsdreher so ein, dass der Zustand **|↗⟩** präpariert wird. Bobs Einstellung bleibt. Löst erneut **10 Laserpulse** aus.

**Aufgaben zum Experiment**

### Fragen zu A1: Zustand |↘⟩ (antidiagonal) {.frei platzhalter="…"}
Beschreibt, welcher Detektor ein Messergebnis anzeigt, wenn Alice den Zustand |↘⟩ präpariert.
:::loesung
**Beobachtung:** Bei jedem Laserpuls zeigt Detektor D0 ein Messergebnis an, Detektor D1 keines.
:::

### Fragen zu A1: Deutung |↘⟩ {.frei platzhalter="…"}
Erklärt eure Beobachtung mithilfe der Begriffe **Zustand** und **Präparation**. Gebt an, mit welcher Wahrscheinlichkeit ein Photon im Zustand |↘⟩ an D0 bzw. an D1 nachgewiesen wird.
:::loesung
**Deutung:** Alice hat mit dem Polarisationsdreher (−45°) den Zustand |↘⟩ präpariert. Der Messapparat der [×]-Basis unterscheidet |↘⟩ und |↗⟩ eindeutig, deshalb zeigt immer D0 ein Messergebnis an. Nachweiswahrscheinlichkeit D0: **100 %**, D1: **0 %**.
:::

### Fragen zu A2: Zustand |↗⟩ (diagonal) {.frei platzhalter="…"}
Beschreibt, welcher Detektor ein Messergebnis anzeigt, wenn Alice den Zustand |↗⟩ präpariert.
:::loesung
**Beobachtung:** Bei jedem Laserpuls zeigt Detektor D1 ein Messergebnis an, Detektor D0 keines.
:::

### Fragen zu A2: Deutung |↗⟩ {.frei platzhalter="…"}
Erklärt eure Beobachtung mithilfe der Begriffe **Zustand** und **Präparation**. Gebt an, mit welcher Wahrscheinlichkeit ein Photon im Zustand |↗⟩ an D0 bzw. an D1 nachgewiesen wird.
:::loesung
**Deutung:** Alice hat mit dem Polarisationsdreher (45°) den Zustand |↗⟩ präpariert. Der Messapparat der [×]-Basis unterscheidet |↗⟩ und |↘⟩ eindeutig, deshalb zeigt immer D1 ein Messergebnis an. Nachweiswahrscheinlichkeit D1: **100 %**, D0: **0 %**.
:::

## Wissenscheck: Welche Auswirkung hat die Basiswahl? {.quiz oeffnet="grundlagen/experiment-praeparation-in-basis-und-mes"}

Wendet euer Wissen aus den beiden Experimenten an. Mit den drei Fragen öffnet sich der nächste Abschnitt.

### Alice präpariert ein Photon im Zustand |↑⟩ und Bob misst in der [+]-Basis. Wie oft erhält Bob das Messergebnis |↑⟩? {.mc}
:::antworten
- [ ] In genau 50 % der Messungen, die Detektoren wechseln sich zufällig ab.
- [x] In 100 % der Messungen. Das Ergebnis ist sicher, weil Präparations- und Messbasis übereinstimmen.
- [ ] In etwa 75 % der Messungen, die übrigen Photonen werden nicht nachgewiesen.
- [ ] Gar nicht, weil der Messapparat |↑⟩ nicht nachweisen kann.
:::
:::nachschlagen
nachschlagen/gleiche-basis-bedeutet-vollstaendige-inf
:::

### Gilt dieses eindeutige Ergebnis nur für die [+]-Basis? {.mc}
:::antworten
- [ ] Ja, nur die [+]-Basis liefert eindeutige Ergebnisse, die [×]-Basis ist immer zufällig.
- [ ] Ja, weil die Zustände |↗⟩ und |↘⟩ keine echten Zustände sind.
- [x] Nein, im Experiment mit der [×]-Basis war das Ergebnis für |↗⟩ und |↘⟩ genauso eindeutig. Entscheidend ist nur, dass beide dieselbe Basis verwenden.
- [ ] Nein, aber in der [×]-Basis stimmt das Ergebnis nur in etwa 90 % der Fälle.
:::
:::nachschlagen
nachschlagen/gleiche-basis-bedeutet-vollstaendige-inf
:::

### Alice und Bob haben vereinbart: |→⟩ bzw. |↗⟩ steht für das Bit 1, |↑⟩ bzw. |↘⟩ für das Bit 0. Was müssen die beiden öffentlich austauschen, damit Bob Alices Bit sicher kennt? {.mc}
:::antworten
- [x] Nur die verwendete Basis. Stimmt sie überein, hat Bob denselben Bitwert bereits gemessen.
- [ ] Den kompletten Bitwert jedes einzelnen Photons.
- [ ] Den genauen Winkel des Polarisationsdrehers und zusätzlich den Bitwert.
- [ ] Gar nichts, Bob kennt Alices Bit auch ohne jede Absprache.
:::
:::nachschlagen
nachschlagen/gleiche-basis-bedeutet-vollstaendige-inf
:::

### Erläutert den Nutzen gleicher Basen für die Kommunikation zwischen Alice und Bob. {.frei sperrt platzhalter="…" #nutzen-gleiche-basis}
:::loesung
**Nutzen:** Bei gleicher Basis ist Bobs Messergebnis sicher: Er erhält genau den Zustand, den Alice präpariert hat. Alice und Bob müssen deshalb nur ihre **Basen** öffentlich vergleichen und nie die Bitwerte selbst. So erhalten beide dieselbe geheime Bitfolge, ohne sie auszutauschen.
:::

## Experiment: Präparation in [+]-Basis und Messung in [×]-Basis {oeffnet_nach="quiz:grundlagen/wissenscheck-welche-auswirkung-hat-die-b" grund="Öffnet sich nach dem bestandenen Wissenscheck."}

Untersucht nun den Einfluss der Messbasis auf Bobs Messergebnisse, wenn Alice einen Zustand der **[+]-Basis** präpariert.

1. Präpariert bei **Alice** einen Zustand der [+]-Basis: Polarisationsdreher auf **0°** (|↑⟩) oder **90°** (|→⟩).
2. Stellt **Bobs** Polarisationsdreher auf **45°**. Bob misst damit in der [×]-Basis.
3. Löst mindestens **15 Laserpulse** aus und beobachtet, welcher Detektor jeweils ein Messergebnis anzeigt.

**Aufgaben zum Experiment**

### Fragen zu A1: Beobachtung {.frei platzhalter="…"}
Beschreibt eure Beobachtung: Welcher Detektor zeigt wie oft ein Messergebnis an? Vergleicht mit den vorherigen Experimenten.
:::loesung
**Beobachtung:** Mal zeigt D0, mal D1 ein Messergebnis an, ohne erkennbares Muster; über viele Laserpulse im Mittel etwa gleich oft. Das einzelne Ergebnis lässt sich nicht vorhersagen.
:::

### Fragen zu A1: Erklärungsversuch {.frei platzhalter="…"}
Entwickelt eine Hypothese, die eure Beobachtung erklärt.
:::loesung
Eine Erklärung findet ihr im nächsten Abschnitt „Superposition“.
:::

### Fragen zu A2: Zustand [×]-Basis {.frei sperrt platzhalter="…"}
Präpariert bei Alice nun einen Zustand der [×]-Basis (Polarisationsdreher −45° oder 45°) und stellt Bobs Polarisationsdreher auf 0° ([+]-Basis). Beschreibt, ob sich eure Beobachtung ändert.
:::loesung
**Beobachtung:** Auch jetzt zeigen D0 und D1 zufällig ein Messergebnis an. Solange Alice und Bob ungleiche Basen verwenden, ist das einzelne Ergebnis zufällig, gleich welchen Zustand Alice präpariert.
:::

## Superposition

Ihr habt beobachtet, dass Bob zufällige Messergebnisse erhält, sobald Alice und Bob unterschiedliche Basen verwenden. Eine Erklärung liefert das Konzept der **Superposition**.

Die beiden Zustände einer Basis heißen **Basiszustände**. In der [+]-Basis sind das |→⟩ und |↑⟩.

**Was passiert, wenn der präparierte Zustand kein Basiszustand der Messbasis ist?** Dann lässt er sich als Kombination der beiden Basiszustände der Messbasis beschreiben. Für den Zustand |→⟩ und die [×]-Basis gilt:

|→⟩ = 1/√2 · |↗⟩ + 1/√2 · |↘⟩

Ein im Zustand **|→⟩** präpariertes Photon hat bezüglich der **[×]-Basis** also gleich große Anteile von |↗⟩ und |↘⟩. Man sagt: Der Zustand ist eine **Superposition** von |↗⟩ und |↘⟩.

Bei einer Messung mit dem **[×]-Messapparat** tritt entweder **|↗⟩** oder **|↘⟩** als Ergebnis auf. Weil beide Anteile gleich groß sind, beträgt die Wahrscheinlichkeit für jedes der beiden Ergebnisse **50 %**. Auch hier gilt der Wesenszug der **eindeutigen Messergebnisse**: Die Messung löst die Superposition auf und liefert genau ein Ergebnis an einem der beiden Detektoren, nie an beiden zugleich.

Das gilt für alle vier Zustände, sobald in einer anderen Basis gemessen als präpariert wird. Die Grafik zeigt die Zerlegung für alle vier Fälle:

### Superposition der Zustände {.werkzeug name="superposition"}

### Zusammenfassung {.info}
| Gleiche Basen | Messergebnis sicher (100 %) |
|---|---|
| Ungleiche Basen | Messergebnis zufällig (je 50 %) |

### Subjektiv oder objektiv unbestimmt? {.info}
Das Ergebnis einer Messung in einer anderen Basis ist vor der Messung unbestimmt. Davon kann man in zwei Bedeutungen sprechen. **Subjektiv unbestimmt** ist ein Ergebnis, das bereits feststeht, über das uns aber Wissen fehlt. Nach der Quantenphysik ist das Ergebnis **objektiv unbestimmt**: Es steht vor der Messung noch nicht fest, sondern entsteht erst durch die Messung. Der Zufall ist dann kein Zeichen fehlenden Wissens.

:::merksatz
**Superposition ≠ Unwissen:** Ein Superpositionszustand ist ein eigenständiger Zustand und kein Gemisch zweier Zustände, die wir bloß nicht kennen. Das Messergebnis ist **objektiv unbestimmt** und wird erst durch die Messung festgelegt, die die Superposition auflöst. An einem **einzelnen** Photon lässt sich der präparierte Zustand daher nicht bestimmen.
:::

### Erläutert, was eine Superposition ist und warum sie kein Ausdruck von Unwissen ist. {.frei platzhalter="…" #def-superposition}

## Was zeigt der reale Aufbau? {#realer-aufbau}

Bei jedem Druck auf den roten Knopf emittiert Alices Laser einen kurzen Laserpuls. Ein Laserpuls besteht aus sehr vielen Photonen.

- Bei gleicher Basis gelangt das gesamte Licht zu einem Detektor. Dieser Detektor zeigt ein Messergebnis an.
- Bei ungleicher Basis werden beide Detektoren gleich stark beleuchtet: Jeder Detektor erhält die Hälfte der Intensität. Welcher Detektor dann ein Messergebnis anzeigt, entscheidet ein Zufallsgenerator in der Elektronik.

Der reale Aufbau bildet damit nach, was bei einem einzelnen Photon geschieht. Für ein einzelnes Photon gibt der Anteil der Intensität an einem Detektor die Wahrscheinlichkeit an, mit der dieser Detektor das Photon nachweist.

:::merksatz
Der Zufall am realen Aufbau stammt aus der Elektronik. Bei einzelnen Photonen ist das Messergebnis nach der Quantenphysik objektiv unbestimmt. Der reale Aufbau ist ein Analogieexperiment.
:::

### Kontrolle: Nachweiswahrscheinlichkeit für ein Photon {.mc sperrt versuche="2" #kontrolle-realer-aufbau}
Alice präpariert |→⟩, Bob misst in der [×]-Basis. Gebt an, mit welcher Wahrscheinlichkeit ein einzelnes Photon an Detektor D0 nachgewiesen wird.
:::antworten
- [x] 50 %, weil bei ungleicher Basis jeder Detektor die Hälfte der Intensität erhält.
- [ ] 0 %, weil |→⟩ ein Zustand der [+]-Basis ist und in [×] nicht nachgewiesen wird.
- [ ] 100 %, weil der Zufallsgenerator bei |→⟩ immer denselben Detektor auswählt.
- [ ] Gar nicht angebbar, weil der Zufall am realen Aufbau aus der Elektronik stammt.
:::
:::richtig
Richtig. Der Anteil der Intensität an einem Detektor gibt für ein einzelnes Photon die Nachweiswahrscheinlichkeit an: je 50 %.
:::
:::falsch
Noch nicht. Überlegt, welcher Anteil der Intensität bei ungleicher Basis an Detektor D0 ankommt.
:::
:::nach_versuchen
Bei ungleicher Basis erhält jeder Detektor die Hälfte der Intensität. Für ein einzelnes Photon heißt das: Es wird mit 50 % Wahrscheinlichkeit an D0 und mit 50 % an D1 nachgewiesen.
:::

:::lehrkraft
Der Zufallsgenerator ersetzt am realen Aufbau den Quantenzufall. Wenn Lernende fragen, ob „das Photon sich entscheidet“: Am Aufbau entscheidet die Elektronik; für einzelne Photonen liefert die Quantenphysik nur Wahrscheinlichkeiten, das einzelne Ergebnis ist objektiv unbestimmt.
:::

## Alles zusammen: BB84 in der Sprache der Quantenphysik

Ihr kennt jetzt alle Bausteine. So wirken sie im BB84-Protokoll zusammen:

![Überblick: Alice präpariert, Bob misst über den Quantenkanal; Eve könnte dazwischen lauschen; die Basen werden über einen öffentlichen klassischen Kanal verglichen](media/aufbau-ueberblick.svg)

**Alice präpariert:** Mit dem Polarisationsdreher präpariert Alice einen der vier Zustände |↑⟩, |→⟩, |↗⟩ oder |↘⟩. Über die Winkeleinstellung legt sie zugleich die **Basis** und den **Bitwert** fest. Am realen Aufbau präpariert sie das Licht eines Laserpulses, in der echten Quantenkryptografie ein einzelnes Photon.

**Bob misst:** Bob wählt für seine Messung ebenfalls eine Basis. Verwenden beide dieselbe Basis, erhält er sicher den Bitwert, den Alice präpariert hat. Sind die Basen ungleich, ist sein Ergebnis zufällig und das Bit wird verworfen.

**Ungleiche Basen:** Bei ungleichen Basen ist Alices Zustand kein Basiszustand von Bobs Messbasis. Bobs Messergebnis ist dann **objektiv unbestimmt** und fällt zufällig aus. Das wird später beim Lauscher wichtig.

**Gemeinsamer Schlüssel:** Der Bitwert wird nie als fertige Nachricht verschickt. Er entsteht erst aus Alices Präparation und Bobs Messung in derselben Basis.

**Übersicht: Welches Bit bei welchem Zustand**

| Bit | Basis | Zustand | Präparation |
|---|---|---|---|
| 0 | + | \|↑⟩ (vertikal) | durch 0°-Winkeleinstellung |
| 1 | + | \|→⟩ (horizontal) | durch 90°-Winkeleinstellung |
| 0 | × | \|↘⟩ (antidiagonal) | durch −45°-Winkeleinstellung |
| 1 | × | \|↗⟩ (diagonal) | durch 45°-Winkeleinstellung |

## Verständnisfragen – Kapitel 2 {.quiz oeffnet="durchfuehrung"}

### Was unterscheidet Präparation von Messung in der Quantenmechanik? {.mc}
:::antworten
- [ ] Präparation ist genauer als Messung, weil dabei keine Störung des Systems auftritt.
- [x] Präparation erzeugt einen definierten Zustand. Messung liefert ein eindeutiges Ergebnis und löst dabei einen eventuellen Superpositionszustand auf.
- [ ] Beide sind identisch. Messen ist dasselbe wie Präparieren.
- [ ] Messung verändert den Zustand nicht, Präparation schon.
:::
:::richtig
Richtig. Die Präparation stellt einen Zustand her, z. B. mit einem Polarisationsdreher. Die Messung liefert ein eindeutiges Ergebnis und löst dabei eine Superposition auf. Beide Vorgänge sind nicht umkehrbar.
:::
:::falsch
Nicht ganz. Die Präparation erzeugt einen definierten Zustand. Die Messung liefert ein eindeutiges Ergebnis und löst dabei eine eventuelle Superposition auf. Beide Vorgänge sind nicht umkehrbar.
:::
:::nachschlagen
grundlagen/praeparation-einen-zustand-gezielt-herst
:::

### Was passiert im Messapparat der [+]-Basis mit einem Photon im Zustand |↑⟩? {.mc}
:::antworten
- [x] Es wird mit Sicherheit an dem Detektor nachgewiesen, der |↑⟩ zugeordnet ist. Die Basis stimmt überein.
- [ ] Es wird zufällig an einem der beiden Detektoren nachgewiesen.
- [ ] Es wird vom Polarisationsdreher absorbiert und an keinem Detektor nachgewiesen.
- [ ] Es wird in den Zustand |→⟩ umgewandelt und dann gemessen.
:::
:::richtig
Richtig. Der Polarisationsstrahlteiler führt die Zustände |↑⟩ und |→⟩ zu verschiedenen Detektoren. Stimmt der Zustand mit einem Basiszustand des Messapparats überein, zeigt immer derselbe Detektor ein Messergebnis an.
:::
:::falsch
Nicht ganz. Stimmt der präparierte Zustand mit einem Basiszustand des Messapparats überein, ist das Ergebnis sicher: Immer derselbe Detektor zeigt ein Messergebnis an. Zufällig wird es nur bei ungleichen Basen.
:::
:::nachschlagen
grundlagen/experiment-messapparat-plus
:::

### Ein Photon ist im Zustand |→⟩ präpariert. Ein Polarisationsdreher präpariert es neu im Zustand |↑⟩. Anschließend wird es in der [+]-Basis gemessen. Was ist das Ergebnis? {.mc}
:::antworten
- [ ] Das Ergebnis ist zufällig, weil zweimal präpariert wurde und kein stabiler Zustand mehr vorliegt.
- [ ] Das Photon wird nicht nachgewiesen, weil der ursprüngliche Zustand |→⟩ nicht mehr vorhanden ist.
- [x] Das Ergebnis ist sicher |↑⟩. Der Polarisationsdreher hat den Zustand neu präpariert und die Messbasis passt zum neuen Zustand.
- [ ] Das Ergebnis ist sicher |→⟩, weil die Messung den ursprünglichen Zustand wiederherstellt.
:::
:::richtig
Richtig. Für das Messergebnis zählt der zuletzt präparierte Zustand |↑⟩. Er ist ein Basiszustand der [+]-Basis, deshalb ist das Ergebnis sicher |↑⟩.
:::
:::falsch
Nicht ganz. Auch der zweite Polarisationsdreher ist eine Präparation. Er legt den Zustand neu auf |↑⟩ fest, und für die Messung zählt nur dieser neue Zustand. Weil |↑⟩ ein Basiszustand der [+]-Basis ist, ist das Ergebnis sicher |↑⟩.
:::
:::nachschlagen
nachschlagen/gleiche-basis-bedeutet-vollstaendige-inf
:::

### Alice präpariert ein Photon im Zustand |↗⟩. Bob misst in der [+]-Basis. Was ist das Ergebnis? {.mc}
:::antworten
- [ ] Bob erhält sicher |↗⟩, weil das Photon in diesem Zustand präpariert wurde.
- [x] Bob erhält zufällig |↑⟩ oder |→⟩, mit je 50 % Wahrscheinlichkeit. Das Ergebnis ist wertlos und wird verworfen.
- [ ] Bob erhält gar kein Ergebnis, weil das Photon nicht nachgewiesen wird.
- [ ] Bob erhält |↗⟩, aber mit verringerter Intensität.
:::
:::richtig
Richtig. Ist der präparierte Zustand kein Basiszustand der Messbasis, ist das Ergebnis zufällig. Dieser Fall wird beim Basisabgleich erkannt und verworfen.
:::
:::falsch
Nicht ganz. Misst Bob ein Photon im Zustand |↗⟩ in der [+]-Basis, erhält er zufällig |↑⟩ oder |→⟩, je mit 50 % Wahrscheinlichkeit. Das ist kein Fehler, sondern folgt aus der Superposition.
:::
:::nachschlagen
grundlagen/experiment-praeparation-in-basis-und-mes
:::

### Welche Aussage beschreibt eine Superposition? {.mc}
:::antworten
- [ ] Das Messergebnis steht schon vor der Messung fest, wir kennen es nur nicht.
- [ ] Superposition bedeutet, dass es zwei verschiedene Photonen gibt, die sich abwechseln.
- [x] Das Quantenobjekt ist in einem eigenständigen Zustand mit Anteilen mehrerer Basiszustände. Erst die Messung liefert ein eindeutiges Ergebnis. Das ist keine Unkenntnis.
- [ ] Superposition bedeutet, dass sich das Photon am Polarisationsstrahlteiler auf beide Detektoren aufteilt.
:::
:::richtig
Richtig. Ein Superpositionszustand ist ein eigenständiger Zustand und kein Gemisch aus Zuständen, die wir nur nicht kennen.
:::
:::falsch
Nicht ganz. Superposition bedeutet nicht Unwissen über einen „eigentlichen“ Zustand, und ein Photon wird immer nur an einem Detektor nachgewiesen. Vor der Messung steht das Ergebnis in der Messbasis nicht fest.
:::
:::nachschlagen
grundlagen/superposition
:::
