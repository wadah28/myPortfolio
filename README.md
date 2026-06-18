# Mein Portfolio

Eine moderne Portfolio-Webseite mit React, JavaScript, HTML und CSS.  
Die Seite zeigt meine Skills, Projekte und einen Bereich fuer GitHub, E-Mail und weitere Links.

## Features

- Moderne Startseite mit IT-Hintergrundbild
- Animierter Skill-Kreis fuer Java, C, Web und Python
- Projektbereich mit GitHub-aehnlichen Projektkarten
- Platzhalter fuer GitHub, E-Mail und weitere Profile
- Eigenes IT-Favicon
- Responsives Design fuer Desktop und Smartphone

## Technologien

- React
- JavaScript
- HTML
- CSS
- Vite
- Lucide Icons

## Projekt Starten

Installiere zuerst die Abhaengigkeiten:

```bash
npm install
```

Starte danach die Webseite lokal:

```bash
npm run dev
```

Vite zeigt dann eine lokale Adresse an, zum Beispiel:

```text
http://localhost:5173/
```

Falls der Port schon belegt ist, nimmt Vite automatisch einen anderen Port, zum Beispiel `5174`.

## Build Erstellen

Fuer eine fertige Production-Version:

```bash
npm run build
```

Die gebauten Dateien landen danach im Ordner `dist/`.

## Inhalte Bearbeiten

Die wichtigsten Inhalte stehen in:

```text
src/main.jsx
```

Dort kannst du bearbeiten:

- Skill-Werte und Beschreibungen
- Projekte
- GitHub-, E-Mail- und weitere Links

Das Design befindet sich in:

```text
src/styles.css
```

Das Favicon liegt hier:

```text
public/favicon.svg
```

## Projektstruktur

```text
.
├── index.html
├── package.json
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── it-hero-background.png
│   ├── main.jsx
│   └── styles.css
└── README.md
```

## Autor

Dieses Portfolio wurde als persoenliche Webseite erstellt, um Skills, Projekte und Kontaktlinks professionell zu praesentieren.
