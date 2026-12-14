---
titel: Das BB84-Protokoll
nr: N
nachschlagen: true
---
<!-- Überarbeitet 09.12.2026 (Claude, Pakete A–D, freigegeben von Moritz). -->
Wie Alice und Bob mit präparierten Quantenzuständen einen geheimen Schlüssel erzeugen.

**Diese Seite ist zum Nachschlagen gedacht.** Ihr müsst hier nichts der Reihe nach lesen. Schaut hier nach, wenn ihr **während der Durchführung** Fragen zum Ablauf des BB84-Protokolls habt, z. B. welche Schritte es gibt, wie ein Beispieldurchlauf aussieht oder wie die Verschlüsselung funktioniert.

## Einleitung

Auf dieser Seite findet ihr einen ausführlichen Ablauf des BB84-Protokolls, weitere Beispiele und Erklärungen zur Binäraddition. Das **BB84-Protokoll** wurde 1984 von **Charles H. Bennett** und **Gilles Brassard** entwickelt. Es nutzt Präparation und Messung von Quantenzuständen, um einen gemeinsamen Schlüssel zu erzeugen, bei dem sich ein Lauscher an Fehlern im Schlüssel erkennen lässt. Die folgenden Schritte zeigen den Ablauf zunächst nur zwischen der Senderin **Alice** und dem Empfänger **Bob**.

## Überblick: Der Ablauf des BB84-Protokolls

| Schritt 1 | Alice wählt zufällig Bit (0/1) und Basis (+/×) |
|---|---|
| Schritt 2 | Bob wählt zufällig eine Messbasis (+/×) |
| Schritt 3 | Alice präpariert den Zustand |
| Schritt 4 | Bob misst in seiner Basis |
| Schritt 5 | Basisabgleich: Alice und Bob vergleichen öffentlich ihre Basen |
| Schritt 6 | Sifting: Bits mit gleicher Basis werden dem Rohschlüssel hinzugefügt, die anderen verworfen |

:::merksatz
**Wichtig:** Beim Basisabgleich tauschen Alice und Bob **nur** ihre Basen aus, nicht die Bits. Aus dem Basisabgleich allein erfährt ein möglicher Lauscher (Eve) deshalb nichts über die Bitwerte.
:::

## Ablauf des BB84 Protokolls anhand eines Beispiels

**Schritt 1: Alice wählt Bit und Basis**

Bevor Alice präpariert, wählt sie zufällig das Bit und die Basis, in der das Bit kodiert wird. In diesem Beispiel wurde zufällig Folgendes bestimmt:

| Bit | 0 |
|---|---|
| Basis | + |

Diese Wahl ist zufällig und geheim. Weder Bob noch Eve kennen sie.

**Schritt 2: Bob wählt seine Messbasis**

Bob wählt **unabhängig und zufällig** eine Messbasis und stellt seinen Messapparat ein. Er weiß zu diesem Zeitpunkt nicht, welche Basis Alice für die Präparation verwendet.

| Bob Basis | + |
|---|---|

In diesem Beispiel stimmen die Basen überein. Das ist Zufall: Die Wahrscheinlichkeit dafür beträgt 50 %.

**Schritt 3: Alice präpariert den Zustand**

Mit Basis **+** und Bit **0** präpariert Alice mit dem auf 0° eingestellten Polarisationsdreher den Zustand |↑⟩ (vertikal). Am realen Aufbau löst sie dazu einen Laserpuls aus.

![Alice](media/alice.jpg) ![Alices Polarisationsdreher](media/alice-poldreher.jpg)

**Schritt 4: Bob misst**

Bob misst mit seinem **[+]-Messapparat**. Die Basen von Alice und Bob stimmen überein (**+**). Deshalb zeigt mit Sicherheit **Detektor 0** ein Messergebnis an. Bob erhält das Bit **0**.

![Bobs Polarisationsdreher](media/bob-polfilter.jpg) ![Detektor 0 zeigt ein Messergebnis an](media/d0-leuchtet.jpg)

**Schritt 5·6: Basisabgleich & Schlüssel**

**Schritt 5:** Alice und Bob tauschen öffentlich ihre Basen aus, nicht aber die Bits.

| # | Alice Bit | Alice Basis | Zustand | Bob Basis | Bob Messung | Basis gleich? | Im Schlüssel |
|---|---|---|---|---|---|---|---|
| 1 | **0** | + | \|↑⟩ | + | **0** | ✓ Ja | **0** |

**Schritt 6:** Da die Basen übereinstimmen, wird das übermittelte Bit in den gemeinsamen Rohschlüssel übernommen.

Rohschlüssel: **0**

## Schritt-für-Schritt: 8 Photonen

Oben wurde ein Durchlauf im Detail betrachtet. Hier seht ihr acht weitere. Achtet darauf, unter welchen Bedingungen ein Bit in den Rohschlüssel übernommen oder verworfen wird. Tippt auf „Nächstes Photon“, um die Durchläufe nacheinander aufzudecken.

### 8 Photonen {.werkzeug name="photonen8"}

## Von Text zu Bits: „Hallo"

Computer und Quantenkryptografie arbeiten mit Nullen und Einsen, den sogenannten **Bits**. Bevor eine Nachricht verschlüsselt werden kann, muss sie daher in diesen Binärcode umgewandelt werden.

In unserem vereinfachten Alphabet-Code hat jeder Buchstabe eine Schreibweise, die aus **5 Bits** besteht. So lassen sich mit nur 2 Ziffern ganze Wörter oder Sätze schreiben und verschicken:

![Codetabelle: Jeder Buchstabe von A bis Z hat eine Schreibweise aus 5 Bits](media/codetabelle.svg)

| | | | | | |
|---|---|---|---|---|---|
| | H | A | L | L | O |
| wird zu | 00111 | 00000 | 01011 | 01011 | 01110 |

**Binärtext (25 Bits für „HALLO")**

00111 00000 01011 01011 01110

## Verschlüsselung: H mit dem Quantenschlüssel

Der mit dem BB84-Protokoll erstellte Schlüssel lautet **01001**. Per **Binäraddition** wird der erste Buchstabe **H** (Binär: 00111) Bit für Bit verschlüsselt:

| | | | | | |
|---|---|---|---|---|---|
| Schlüssel (BB84) | 0 | 1 | 0 | 0 | 1 |
| H in Binärschreibweise | 0 | 0 | 1 | 1 | 1 |
| = Verschlüsselt | 0 | 1 | 1 | 1 | 0 |

**Binäraddition (⊕)**

| | |
|---|---|
| 0 + 0 = **0** | 0 + 1 = **1** |
| 1 + 0 = **1** | 1 + 1 = **0** |

Bob hat die verschlüsselte Nachricht **01110** erhalten. Wie kommt er jetzt an den ursprünglichen Buchstaben?

:::merksatz
Bob addiert den Schlüssel **01001** noch einmal binär. Die Verschlüsselung ist selbstinvers: **01110 + 01001 = 00111 = H**
:::

## Gleiche Basis bedeutet vollständige Informationsübertragung

Wird ein Photon in einem Zustand einer Basis präpariert und anschließend in derselben Basis gemessen, erhält Bob mit Sicherheit den von Alice präparierten Zustand als Messergebnis. Die Information wird so vollständig übertragen, ohne dass Alice und Bob den präparierten Zustand austauschen müssen. Schon das gemeinsame Vergleichen der Basen genügt, da beide wissen, dass bei gleicher Basis das Messergebnis dem präparierten Zustand entspricht.

Dadurch können Bits übertragen werden. Alice und Bob vereinbaren lediglich, welcher Polarisationszustand für **0** und welcher für **1** steht. Verwendet Bob dieselbe Basis wie Alice, erhält er mit Sicherheit denselben Bitwert. So können beide dieselbe Bitfolge erzeugen, ohne die Bitwerte direkt miteinander auszutauschen.

Zustand **|→⟩** bzw. **|↗⟩** entspricht dem Bit **1**, Zustand **|↑⟩** bzw. **|↘⟩** dem Bit **0**.

**Gleiche Basis [+]**

Alice präpariert |↑⟩, Bob misst in [+]: Bob erhält mit **100 %** Wahrscheinlichkeit das Messergebnis **|↑⟩**. Das Ergebnis ist **sicher**.

**Gleiche Basis [×]**

Alice präpariert |↗⟩, Bob misst in [×]: Bob erhält mit **100 %** Wahrscheinlichkeit das Messergebnis **|↗⟩**. Das Ergebnis ist **sicher**.

:::merksatz
Verwenden Alice und Bob dieselbe Basis, erhält Bob mit Sicherheit den von Alice kodierten Bitwert. Die Information steckt im präparierten Zustand. Das Bit selbst wird nie öffentlich ausgetauscht.
:::

Was bei **ungleichen** Basen passiert, findet ihr in Kapitel 2 unter „Superposition“.
