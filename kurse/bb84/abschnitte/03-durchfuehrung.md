---
titel: "Durchführung: Das BB84-Protokoll"
nr: 3
oeffnet_nach: quiz:grundlagen/verstaendnisfragen-kapitel-2
nachschlag_link: nachschlagen/ueberblick-der-ablauf-des-bb84-protokoll
---
<!-- Überarbeitet 09.12.2026 (Claude, Pakete A–D, freigegeben von Moritz). Bisherige Aufgabe 2 (40-Bit-Schlüssel), Aufgabe 4 (Testbits, QBER) und die Karte zum Kein-Klon-Theorem stehen jetzt im Zusatzteil 91-zusatz.md. Bisherige Aufgabe 3 heißt jetzt Aufgabe 2. -->
Führt das BB84-Protokoll am realen Aufbau selbst durch. Bearbeitet die Aufgaben der Reihe nach und haltet eure Ergebnisse fest.

Wenn während der Durchführung Fragen aufkommen, findet ihr unter „Zum Nachschlagen“ einen ausführlichen Durchlauf des BB84-Protokolls.

## Aufgabe 1: Schlüsselaustausch & Verschlüsselung zwischen Alice und Bob

Ihr kennt nun alle Grundlagen, um das BB84-Protokoll selbst durchzuführen. Teilt euch so auf, dass Alice und Bob von mindestens einer Person besetzt sind, und bearbeitet die Aufgaben gemeinsam der Reihe nach. Haltet eure Ergebnisse in den Feldern fest.

![Gesamtaufbau Alice und Bob](media/alice-bob.png)

An jedem Aufbau liegen Würfel. Die Gruppe, die **Alice** bedient, bekommt einen Würfel mit **+** und **×** sowie einen mit **0** und **1**. Die Gruppe, die **Bob** bedient, braucht nur den Würfel mit **+** und **×**. Mit diesen Würfeln legt ihr die Basen und Bits für Präparation und Messung fest.

### Aufgabe 1: Zu welcher Gruppe gehört ihr? {.werkzeug name="rollenwahl"}

### Aufgabe 1: Runden, Rohschlüssel und Buchstabe {.werkzeug name="handtabelle"}

### Codetabelle {.info}
![Codetabelle: Jeder Buchstabe von A bis Z hat eine Schreibweise aus 5 Bits](media/codetabelle.svg)

Wenn ihr am Ende Zeit habt: Im Zusatzteil unter „Zum Nachschlagen“ könnt ihr mit einem 40-Bit-Schlüssel ein ganzes Wort übertragen.

## Der Lauscher (Eve)

Die Stärke der Quantenkryptografie liegt darin, dass sich ein Lauschangriff erkennen lässt. Wie sieht ein solcher Angriff aus?

In der Kryptografie wird ein Lauscher traditionell als **Eve** bezeichnet. Das ist ein Deckname, genau wie **Alice** für die Senderin und **Bob** für den Empfänger.

![Eve – Die Lauscherin](media/eve-seite.jpg)

Eve besteht aus denselben Teilen wie Alice und Bob. Links steht ein Messapparat, der zwischen der [+]- und der [×]-Basis wechseln kann und das Licht von Alice misst. Rechts steht ein Sender, mit dem Eve mithilfe eines eigenen Polarisationsdrehers den Zustand präpariert, den sie gemessen hat, und an Bob weitergibt.

![Eve Messteil](media/eve-messteil.jpg) ![Eve Senderteil](media/eve-senderteil.jpg)

![Überblick: Alice präpariert, Bob misst über den Quantenkanal; Eve könnte dazwischen lauschen; die Basen werden über einen öffentlichen klassischen Kanal verglichen](media/aufbau-ueberblick.svg)

:::merksatz
Im Labor übernimmt gleich jemand die Rolle von Eve.
:::

## Der Intercept-Resend-Angriff

Eve befindet sich zwischen Alice und Bob am Quantenkanal und versucht, Informationen über den geheimen Schlüssel zu gewinnen. Die verschlüsselte Nachricht selbst hört sie nicht ab, nur die Erzeugung des Schlüssels.

Dazu muss Eve messen. Würde Eve nur messen und nichts weitergeben, käme bei Bob nichts mehr an. Ein solcher Angriff wäre sofort erkennbar.

Deshalb geht Eve anders vor: Nach jeder Messung präpariert sie den Zustand, den sie gemessen hat, neu und gibt ihn an Bob weiter. So versucht sie, ihre Anwesenheit zu verbergen und gleichzeitig Informationen über den Schlüssel zu erhalten. Einen unbekannten Quantenzustand einfach zu kopieren, ist nach der Quantenphysik nicht möglich (Kein-Klon-Theorem).

![Intercept-Resend: Alice präpariert, Eve misst und präpariert neu, Bob misst](media/intercept-resend.svg)

:::merksatz
**Eves Problem:** Eve kennt Alices Basis nicht, denn der Basisabgleich findet erst später statt. Sie muss die Basis für ihre Messung zufällig wählen.
:::

## Aufgabe 2: BB84 mit Eve

Ihr wisst jetzt, wie Eve vorgeht. Setzt Eve nun in den realen Aufbau ein: Stellt Eve an die markierte Stelle und achtet darauf, dass die Strahlengänge korrekt ausgerichtet sind. Lasst euren Aufbau von der Betreuung überprüfen, bevor ihr startet.

![Gesamtaufbau Alice, Eve und Bob](media/alice-eve-bob.png)

Teilt euch so auf, dass mindestens eine Person Alice, eine Person Bob, eine Person Eves Messapparat und eine Person Eves Sender bedient. Seid ihr nur zu dritt, übernimmt eine Person beide Aufgaben von Eve.

Erstellt erneut einen Schlüssel. Das Werkzeug zum Würfeln findet ihr unten in angepasster Form wieder. Das Vorgehen ändert sich so:

1. Alice und Bob würfeln wie bisher ihre Basen und Alice ihr Bit. Eve würfelt die Basis, in der sie misst.
2. Alice stellt ihren Polarisationsdreher ein und löst einen Laserpuls aus.
3. Eve misst in der gewürfelten Basis. Der Detektor, der ein Messergebnis anzeigt, gibt das Bit an, das Eve nun selbst präpariert. Eve stellt ihren Polarisationsdreher entsprechend ein und löst an ihrem Sender einen Laserpuls aus.
4. Bob misst und notiert sein Messergebnis.
5. Am Ende vergleichen Alice und Bob wie bisher ihre Basen. Stimmen sie überein, wird das Bit in den gemeinsamen Schlüssel übernommen.

Erstellt so einen Schlüssel aus 10 Bits. Verschlüsselt diesmal keine Nachricht, sondern vergleicht eure Schlüsselbits: Die Gruppe Bob liest ihre Bits langsam vor, die Gruppe Alice trägt sie in die Spalte „Schlüssel-Bits der anderen Gruppe“ ein. Danach macht die Gruppe Bob dasselbe mit Alices Bits. Markiert mit dem roten Knopf in den Zeilen die Unterschiede in den Schlüsseln.

### Aufgabe 2: Zu welcher Gruppe gehört ihr? {.werkzeug name="rollenwahl" eve="true"}

### Aufgabe 2: Schlüssel mit Eve, Vergleich und Fehlerrate {.werkzeug name="schluessel" modus="eve"}

### Frage 1: Ursache der Fehler {.frei platzhalter="…"}
Erklärt mithilfe der Basen von Alice, Bob und Eve, wie die Fehler in eurem Schlüssel entstehen.

### Frage 2: Baumdiagramm {.werkzeug name="baumdiagramm"}
Ermittelt mit einem Baumdiagramm die Wahrscheinlichkeit, mit der Eve bei einem Schlüsselbit einen Fehler verursacht. Tragt die Wahrscheinlichkeiten an den Pfaden ein und beschriftet die Endknoten.

### Frage 3: Gesamtwahrscheinlichkeit {.frei platzhalter="…"}
Gebt die Gesamtwahrscheinlichkeit an, mit der Eve bei einem Schlüsselbit einen Fehler verursacht.

### Frage 4: Wahrscheinlichkeit beim Schlüsselvergleich {.frei platzhalter="…"}
Ermittelt die Wahrscheinlichkeit, mit der Alice und Bob Eve entdecken, wenn sie alle 10 Schlüsselbits vergleichen.

### Warum wird Eve entdeckt? {.frei sperrt platzhalter="…" #warum-wird-eve-entdeckt}
Erläutert mithilfe der Begriffe Zustand, Präparation, Superposition und Messung, warum Eves Abhörversuch Fehler im Schlüssel von Alice und Bob hinterlässt. Nutzt dafür auch die Fehlerrate, die ihr in Aufgabe 2 ermittelt habt.
:::lehrkraft
**Erwartungshorizont:** Eve kennt Alices Basis nicht und misst in der Hälfte der Fälle in der anderen Basis. Dann ist Alices Zustand bezüglich Eves Messbasis eine Superposition, Eves Messergebnis ist zufällig, und Eve präpariert einen Zustand der anderen Basis. Misst Bob in Alices Basis, ist sein Ergebnis dann zufällig und in der Hälfte dieser Fälle falsch: 1/2 · 1/2 = 25 % Fehler. Bei 10 verglichenen Bits wird Eve mit 1 − 0,75¹⁰ ≈ 94 % entdeckt.

**Besprechung:** Fehlerraten der Gruppen sammeln und vergleichen. Der Mittelwert liegt nahe 25 %, einzelne Gruppen weichen bei 10 Bits deutlich ab.
:::

### Experiment abschließen → Kapitel 4 freischalten {.knopf oeffnet="abschluss" id="abschluss"}
