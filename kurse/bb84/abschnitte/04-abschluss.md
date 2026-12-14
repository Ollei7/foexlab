---
titel: Abschluss
nr: 4
oeffnet_nach: knopf:abschluss
grund: Öffnet sich über „Experiment abschließen“ am Ende von Kapitel 3.
---
<!-- Überarbeitet 09.12.2026 (Claude, Pakete A–D, freigegeben von Moritz). Zahlen Quantum Link: Light Sci Appl 2024, s41377-024-01488-0, noch gegen das Paper zu prüfen. -->
Wo lässt sich das heute Gelernte anwenden, und wo liegen die Grenzen des Experiments?

## Grenzen des Analogieexperiments

Der reale Aufbau im Labor bildet das BB84-Protokoll nach. Er ist ein Analogieexperiment und keine echte Quantenkryptografie:

- Alices Laser emittiert kurze Laserpulse, keine einzelnen Photonen.
- Bei ungleicher Basis entscheidet ein Zufallsgenerator in der Elektronik, welcher Detektor ein Messergebnis anzeigt.
- Mit Laserpulsen könnte Eve einen kleinen Teil des Lichts abzweigen und messen, ohne Fehler im Schlüssel zu verursachen. Bei einzelnen Photonen geht das nicht, denn ein einzelnes Photon wird immer nur von einem Detektor nachgewiesen.
- Das Licht gelangt im Labor durch die Luft zu Bob und nicht durch eine Glasfaser.
- Basisabgleich und Auswertung geschehen per Hand.

:::merksatz
Übertragbar auf die echte Quantenkryptografie sind das Protokoll (Basiswahl, Basisabgleich, Fehlerrate) und seine Deutung mit Zustand, Präparation, Superposition und Messung. Den Quantenzufall selbst zeigt der reale Aufbau nicht.
:::

## Anwendung in der Praxis: Niedersachsen Quantum Link

**Reale Feldmessung • Niedersachsen, 2024**

#### Quantenschlüsselverteilung **zwischen Hannover und Braunschweig**

Niedersachsen Quantum Link · erste interstädtische QKD mit deterministischer Einzelphotonenquelle

![Quantenkanal Hannover–Braunschweig](media/quantenlink.png)

Abb. Quantum channel • 79 km Glasfaser, 25,49 dB Dämpfung • Hannover (Alice) → Braunschweig / PTB (Bob)

| | | |
|---|---|---|
| Streckenlänge | 79 km | Glasfaser zwischen den Städten |
| Kanalverlust | 25,49 dB | reale Feldbedingungen |
| QBER | ~ 0,65 % | Anteil fehlerhafter Schlüsselbits (Quantum Bit Error Rate) |

Was ihr heute im Labor am realen Aufbau nachvollzogen habt, wurde auch über eine reale Glasfaserstrecke erprobt. Forschende der **Leibniz Universität Hannover** und der **Physikalisch-Technischen Bundesanstalt (PTB) Braunschweig** haben das BB84-Protokoll über diese Strecke umgesetzt.

Als Quelle diente kein Laser, sondern ein **Halbleiter-Quantenpunkt**, der einzelne Photonen auf Abruf emittiert. Die Information ist, wie in eurem Experiment, im Polarisationszustand der Photonen kodiert.

**Grenzen und aktueller Stand**

Die Glasfaser zwischen Hannover und Braunschweig ist eine gemietete Telekommunikationsleitung, die für klassische Datenübertragung verlegt wurde. Eine eigene Infrastruktur für Quantenkommunikation gibt es bisher nicht.

Außerdem werden auf dieser Strecke weniger als 0,3 % der emittierten Photonen bei Bob nachgewiesen. Für jedes nutzbare Schlüsselbit müssen deshalb Hunderte Photonen präpariert werden. Die Rate nutzbarer Schlüsselbits ist für viele Anwendungen noch zu niedrig.

Die physikalischen Prinzipien sind also über eine reale Glasfaserstrecke erprobt. Ob daraus eine breit nutzbare Technik wird, hängt davon ab, wie gut sich die technischen Probleme lösen lassen.

:::lehrkraft
Hintergrund für Nachfragen: Nach dem Rohschlüssel folgen in der Praxis Fehlerkorrektur und Privacy Amplification, die weitere Bits kosten. Ohne Quantenrepeater ist die Reichweite von QKD über Glasfaser auf einige hundert Kilometer begrenzt. Die Sicherheit von BB84 gilt unter Modellannahmen über die Geräte; reale Geräte können Angriffsflächen bieten.
:::

Quelle: [Light: Science & Applications, 2024](https://www.nature.com/articles/s41377-024-01488-0) · Leibniz Universität Hannover & PTB Braunschweig

## Das habt ihr in diesem Workshop gelernt {#das-hast-du-in-diesem-workshop-gelernt}

:::merksatz
- **Quantenzustand:** Der Zustand beschreibt keine bereits vorliegende Eigenschaft des Photons, sondern ist ein Vorhersagekatalog für alle möglichen Messergebnisse.
- **Präparation:** Ein gezielter experimenteller Eingriff, durch den das Photon in einen definierten und bekannten Zustand gebracht wird. Damit ist festgelegt, welche Wahrscheinlichkeiten für alle nachfolgenden Messungen gelten.
- **Messung:** Kein passives Ablesen, sondern eine physikalische Wechselwirkung zwischen Messapparat und Quantenobjekt, die ein konkretes, eindeutiges Ergebnis liefert. Ist der Zustand kein Basiszustand der Messbasis, steht das Ergebnis vorher nicht fest, es ist **objektiv unbestimmt**.
- **Superposition:** Ist der präparierte Zustand kein Basiszustand der Messbasis, so hat er Anteile beider Basiszustände dieser Messbasis. Das Messergebnis fällt dann zufällig aus, und die Messung löst die Superposition auf.
- **Das BB84-Protokoll:** Alice präpariert Zustände in zufällig gewählten Basen, Bob misst in ebenfalls zufällig gewählten Basen. Anschließend vergleichen beide öffentlich nur ihre Basen, nie die Bitwerte.
- **Sifting:** Alle Bits, bei denen Alice und Bob ungleiche Basen verwendet haben, werden verworfen. Übrig bleibt der Rohschlüssel, ohne dass ein Bitwert öffentlich wurde.
- **Lauscher erkennen:** Eve muss messen, ohne Alices Basis zu kennen, und ein unbekannter Quantenzustand lässt sich nicht kopieren. Ein Lauschangriff verursacht deshalb mit einer bestimmten Wahrscheinlichkeit Fehler (beim Intercept-Resend-Angriff 25 % pro Schlüsselbit). Vergleichen Alice und Bob genügend Bits, wird Eve mit hoher Wahrscheinlichkeit entdeckt.
- **Vom Labor in die Praxis:** Das Protokoll wurde bereits mit einzelnen Photonen über 79 km Glasfaser zwischen Hannover und Braunschweig erprobt.
:::

:::info
Eure Definitionen und alle Ergebnisse findet ihr auf der [Ergebnisseite](#ergebnis) und im Protokoll-PDF.
:::
