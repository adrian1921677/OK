# Bildnachweise (Sample / Stock)

Beispielbilder für Design und Vorschau. Alle Quellen sind frei für kommerzielle Nutzung gemäß der genannten Lizenz. Eigene Objektfotos von Gebäudereinigung Kienle können diese Dateien später 1:1 ersetzen (gleiche Dateinamen).

| Datei-Slots | Fotograf | Quelle | Lizenz | Motiv |
| --- | --- | --- | --- | --- |
| `hero-glasfassade`, `og-image` | Unsplash contributor | [https://images.unsplash.com/photo-1481026469463-66327c86e544](https://images.unsplash.com/photo-1481026469463-66327c86e544) | Unsplash License | Helle Glasfassaden-Ecke, kühle Töne |
| `wipe-klar`, `wipe-beschlagen`, `nachher-glas`, `strip-fassade` | Joel Filipe | [https://unsplash.com/photos/1487958449943-2429e8be8625](https://unsplash.com/photos/1487958449943-2429e8be8625) | Unsplash License | Helle Glas-/Betonfassade mit Himmel |
| `service-fenster`, `referenz-fenster` | Cihat Dede | [https://www.pexels.com/photo/professional-window-cleaner-at-work-outdoors-37440103/](https://www.pexels.com/photo/professional-window-cleaner-at-work-outdoors-37440103/) | Pexels License | Fensterreinigung mit Abzieher |
| `service-treppenhaus`, `referenz-treppenhaus` | adrian vieriu | [https://www.pexels.com/photo/stairwell-in-a-building-11660580/](https://www.pexels.com/photo/stairwell-in-a-building-11660580/) | Pexels License | Treppenhaus in einem Wohngebäude mit Granitstufen und Handläufen |
| `service-buero` | Nastuh Abootalebi | [https://unsplash.com/photos/1497366216548-37526070297c](https://unsplash.com/photos/1497366216548-37526070297c) | Unsplash License | Heller Büroraum mit Glaswänden |
| `ueber-uns-raum` | Nastuh Abootalebi | [https://unsplash.com/photos/1497366811353-6870744d04b2](https://unsplash.com/photos/1497366811353-6870744d04b2) | Unsplash License | Besprechungsraum mit Glasfront |
| `strip-treppenhaus` | mingche lee | [https://www.pexels.com/photo/modern-interior-of-a-multi-story-glass-building-28532416/](https://www.pexels.com/photo/modern-interior-of-a-multi-story-glass-building-28532416/) | Pexels License | Helles Glas-Atrium |
| `strip-buero`, `referenz-buero` | Nastuh Abootalebi | [https://unsplash.com/photos/1497366754035-f200968a6e72](https://unsplash.com/photos/1497366754035-f200968a6e72) | Unsplash License | Heller Büroflur mit Glas |

## Vom Auftraggeber geliefert

Herkunft und Nutzungsrechte sind noch zu bestätigen.

| Datei-Slots | Original (WhatsApp, 16.11.2026) | Verwendung |
| --- | --- | --- |
| `fensterreinigung-frau` | `21.32.34.jpeg` | Fensterreinigung (Startseite, Leistungen) |
| `bueroreinigung-frau` | `21.32.34 (1).jpeg` | Büroreinigung (Startseite, Leistungen) |
| `ueber-uns-reinigung` | `21.32.33 (3).jpeg` | Über uns (Startseite, Über uns) |
| `wipe-dreckig`, `wipe-sauber` | `buero-dreckig.webp`, `buero-sauber.webp` (Chat, 08.12.2026) | Wisch-Effekt im Hero der Startseite |

## Lizenzen (Kurz)

- [Unsplash License](https://unsplash.com/license) – freie Nutzung inkl. kommerziell; Namensnennung erwünscht.
- [Pexels License](https://www.pexels.com/license/) – freie Nutzung inkl. kommerziell; Namensnennung erwünscht.

## Technik

Export: `node scripts/import-sample-photos.mjs` (JPG + WebP + AVIF, passende Zuschnitte). Wipe-/Vorher-Varianten aus dem Klar-Motiv per starkem Fog (Blur + weißer Schleier ~60 %) abgeleitet, damit Clip-Path-Wipes deckungsgleich bleiben.

Hero-Wisch (`wipe-sauber`, `wipe-dreckig`): `node scripts/make-hero-wipe.mjs`.
