# IT-Wortschatz – Leitner Karten

Eine kleine Lern-App für IT-Vokabeln auf Deutsch, mit englischer und arabischer Übersetzung und einem Beispielsatz. Die Wiederholung folgt dem Leitner-System.

Die App läuft komplett im Browser. Es werden kein Server und keine Installation benötigt.

## Funktionen

- 34 Startkarten zu IT-Begriffen (Datenbank, Quellcode, Schleife, Server usw.)
- Übersetzung auf Englisch und Arabisch (rechts nach links)
- Beispielsatz zu jedem Begriff
- Leitner-System mit 4 Boxen und Wiederholung nach 1, 3 und 7 Tagen
- Der Lernfortschritt wird im Browser gespeichert (`localStorage`)
- Button zum Zurücksetzen des Fortschritts

## So funktioniert das Leitner-System

| Box | Wiederholung |
|-----|--------------|
| 1   | sofort wieder fällig |
| 2   | nach 1 Tag |
| 3   | nach 3 Tagen |
| 4   | nach 7 Tagen (gelernt) |

- **Gewusst**: Die Karte rückt eine Box weiter.
- **Nicht gewusst**: Die Karte geht zurück in Box 1.

## Projektstruktur

```
.
├── index.html   # Oberfläche und Ablauf der App
├── leitner.js   # Logik des Leitner-Systems
├── daten.js     # Startkarten (Vokabeln)
└── README.md
```

## Starten

1. Repository herunterladen oder klonen:
   ```bash
   git clone https://github.com/DEIN-NAME/DEIN-REPOSITORY.git
   ```
2. Die Datei `index.html` im Browser öffnen (Doppelklick).

Optional mit VS Code: Erweiterung **Live Server** installieren, dann Rechtsklick auf `index.html` und **Open with Live Server**.

## Eigene Karten hinzufügen

In `daten.js` einen neuen Eintrag am Ende der Liste `STARTKARTEN` einfügen:

```js
{ de: "der Browser", en: "browser", ar: "متصفح", beispiel: "Der Browser zeigt die Webseite an." },
```

Wichtig: Wer die App schon benutzt hat, muss den Fortschritt zurücksetzen (Button in der App), damit neue Startkarten erscheinen.

## Technik

- HTML, CSS und JavaScript (ohne Frameworks)
- `localStorage` für die Speicherung

## Lizenz

Dieses Projekt kann frei verwendet und angepasst werden.
