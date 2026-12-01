# Starlink Mini UAV pre-flight guide

A training manual (in Ukrainian) for ground crews: how to prepare a Starlink Mini mounted on a UAV before a flight, using the official Starlink app and Star Debug.

Static site, no build step. Hosted on GitHub Pages.

## Structure

```
index.html                    the manual
css/app.css                   site styles on top of Ground Control UI
js/app.js                     pre-flight checklist (saved in the browser) and nav highlight
assets/img/                   annotated screenshots
vendor/ground-control/        Ground Control UI v0.2.2 (CSS + fonts, OFL)
```

## Screenshot annotation colours

| Colour | Meaning |
|---|---|
| Green-cyan frame | value is as required |
| Red frame | value does not meet requirements, no flight |
| Amber frame with number | tap here, in this order |

All personal data and device identifiers in screenshots are masked or replaced with placeholders. Do not commit unmasked screenshots: this repository is public.

## Local preview

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Credits

Design: [Ground Control UI](https://github.com/irreligious86/ground-control-ui). Fonts: IBM Plex Sans and JetBrains Mono (SIL Open Font License).
