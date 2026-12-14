---
titel: "Zusatz: Längere Nachrichten, Testbits, Kein-Klon-Theorem"
nachschlagen: true
---
<!-- Neu 09.12.2026 (Claude, Paket C, freigegeben von Moritz): ausgelagert aus Kapitel 3. Begründung: nicht im KC (eA Zustand, Präparation, Superposition; eine Anwendung), im 4-h-Rahmen als Pflicht zu lang. Inhalte für schnelle Gruppen. -->
Dieser Teil ist freiwillig. Bearbeitet ihn, wenn ihr mit Kapitel 3 fertig seid oder die Betreuung ihn euch empfiehlt.

## Zusatz 1: Längere Nachrichten verschlüsseln und entschlüsseln

In Aufgabe 1 habt ihr Basen und Bits gewürfelt, Buchstaben in der Codetabelle nachgeschlagen und die Binäraddition selbst durchgeführt. Das kostet Zeit.

Hier übertragt ihr ein längeres Wort. Erstellt dafür einen Schlüssel aus mindestens 40 Bits. Damit könnt ihr ein Wort mit bis zu 8 Buchstaben übertragen.

Das Werkzeug unterstützt euch: Basen und Bits lassen sich per Tipp würfeln, ihr stellt nur noch die Polarisationsdreher ein und löst die Laserpulse aus.

Sobald euer Schlüssel mindestens 5 Bits hat, könnt ihr euren Text eingeben. Umwandlung in Bits und Binäraddition erfolgen automatisch. Für 40 Bits reicht die Tabelle nicht aus: Tippt auf „Zeilen in den Schlüssel übernehmen“, wenn die Tabelle voll ist. Die Tabelle wird geleert, und neue Bits werden an euren Schlüssel angehängt.

Tauscht zum Schluss eure Geheimnachrichten mit anderen Gruppen aus.

### Zusatz 1: Schlüssel und Nachricht {.werkzeug name="schluessel"}

## Zusatz 2: Wie viele Testbits braucht man?

Eves Abhörversuche hinterlassen Fehler. Um das zu prüfen, vergleichen Alice und Bob einen Teil ihrer Schlüsselbits offen. Diese **Testbits** können sie danach nicht mehr für den Schlüssel verwenden.

Schätzt ab, ab wie vielen verglichenen Testbits ihr mit einer Sicherheit von 99 % sagen könnt, ob Eve dabei war. Notiert eure Schätzung und prüft sie anschließend mit dem Zufallsversuch.

### Zusatz 2: Schätzung, Testbits und Zufallsversuch {.werkzeug name="testbits"}

### Hinweise zum Zufallsversuch {.info}
:::merksatz
Bei wenigen Testbits kann Eve auch bei 25 % Fehlerwahrscheinlichkeit pro Bit zufällig keinen Fehler hinterlassen. Je mehr Testbits verglichen werden, desto zuverlässiger wird Eve entdeckt.
:::

:::mehr Fehler ohne Lauscher: die Quantum Bit Error Rate (QBER)
In echten Quantenkommunikationssystemen entstehen Fehler nicht nur durch Lauschangriffe. Ungenauigkeiten in den Messgeräten, Streulicht in der Glasfaser oder Erschütterungen am Aufbau können dazu führen, dass Bob ein anderes Bit misst, als Alice präpariert hat, obwohl niemand abgehört hat. Auch Detektoren zeigen gelegentlich ein Messergebnis an, ohne dass ein Photon angekommen ist.

Den Anteil der verglichenen Bits, die nicht übereinstimmen, nennt man **Quantum Bit Error Rate (QBER)**. In der Praxis gibt es einen Schwellenwert, je nach Protokoll typischerweise um 10 bis 11 %. Liegt die gemessene QBER darüber, wird der Schlüssel verworfen und neu erzeugt. Liegt sie darunter, lässt sich mit weiteren Rechenschritten ein sicherer Schlüssel gewinnen.
:::

## Zusatz 3: Das Kein-Klon-Theorem

Warum kann Eve nicht einfach eine Kopie des Zustands anfertigen, diese messen und den ursprünglichen Zustand unverändert an Bob weitergeben?

Die Antwort liefert das **Kein-Klon-Theorem** der Quantenphysik: Ein unbekannter Quantenzustand lässt sich nicht perfekt kopieren.

| Klassische Kopie | Quantenzustand |
|---|---|
| Eine Datei wird gelesen und dupliziert. Das Original bleibt unverändert. Ob eine Kopie gemacht wurde, lässt sich nicht feststellen. | Um Information über einen unbekannten Zustand zu erhalten, muss man messen. Eine Messung in einer anderen Basis löst eine Superposition auf und verändert den Zustand. Eine perfekte Kopie ohne Messung ist nicht möglich. |

**Konsequenz für Eve:** Eve kann einen einzelnen Quantenzustand nicht kopieren und das Original unverändert weitergeben. Sie muss messen, und das Photon wird dabei an einem Detektor nachgewiesen. Ein neu präparierter Zustand an Bob ist nur der Versuch, die Messung zu verbergen.

:::merksatz
Wegen des Kein-Klon-Theorems verursacht jeder Lauschangriff mit einer bestimmten Wahrscheinlichkeit Fehler im Schlüssel. Je mehr Testbits Alice und Bob vergleichen, desto unwahrscheinlicher bleibt ein Lauscher unentdeckt.
:::
