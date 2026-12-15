# Bewerbungsseite

Eine statische Seite: kein Framework, kein Build-Schritt, kein JavaScript, keine
Schriften oder Zählpixel von fremden Servern. Wer sie ändern will, braucht einen
Texteditor.

**Live: https://litmeyer.github.io**

## Was wo liegt

| Datei | Zweck |
| --- | --- |
| `index.html` | die ganze Seite, ein Dokument |
| `stil.css` | die Gestaltung |
| `diagramm-*.svg`, `heatmap-*.svg` | die Grafiken, aus den Rechenergebnissen erzeugt |
| `vorschaubild.png` | was beim Verschicken des Links angezeigt wird |
| `vorschaubild-quelle.svg` | die Vorlage dazu |
| `favicon.svg` | das Zeichen im Browser-Tab |
| `myth-optimizer.html` | das verlinkte Werkzeug – eine eigenständige Datei, läuft ohne Server und ohne Installation |

## Ändern und hochladen

Dateien hier ändern, speichern, dann eine Ebene höher **Seite hochladen** starten.
Das Datum unten auf der Seite wird dabei automatisch gesetzt.

Wurde `vorschaubild-quelle.svg` geändert, vorher **vorschaubild-rendern** starten –
die Dienste zeigen nur das PNG an, nicht die SVG-Datei.

## Hinweise

Die Seite trägt `noindex, nofollow` und soll nicht in Suchmaschinen erscheinen.
Sie ist als Link in Bewerbungen gedacht, nicht als öffentliches Angebot.

`myth-optimizer.html` ist die Fassung vom 05.11.2026. Die neuere Fassung im
Projektordner führt zuerst durch eine siebenstufige Einrichtung und bleibt so
lange gesperrt – brauchbar für Spieler, unbrauchbar für jemanden, der sich das
Werkzeug nur ansehen will. Deshalb steht hier bewusst die ältere.
