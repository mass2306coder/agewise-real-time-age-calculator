## 🚀 Live Demo

### [✨ Open Agewise – Real-Time Age Calculator](https://nith2003m.github.io/agewise-real-time-age-calculator/)

Try the calculator directly:

[Open Calculator](https://nith2003m.github.io/agewise-real-time-age-calculator/calculator.html)

# Agewise — Exact Age Calculator

Agewise is a responsive, privacy-first age calculator built with HTML, CSS and vanilla JavaScript. It combines a burgundy-and-rose visual identity, Montserrat typography, precise calendar calculations and a live elapsed-time recorder.

## Pages

- `index.html` — project introduction, feature overview and contributor credits.
- `calculator.html` — the interactive age calculator.

## Features

- Exact calendar age in years, months and days
- Total days, weeks, hours, minutes and seconds lived
- Live elapsed-time recorder with a ticking HH:MM:SS clock, refreshed every second when calculating against today
- Next birthday countdown
- Age comparison between two dates
- Baby age mode
- Age eligibility threshold checker
- Custom calculation date and today's-date shortcut
- Four calculator modes: exact age, age comparison, baby age and eligibility
- Four-digit year validation (1000–9999)
- Celebration of the most recently reached 1,000-day milestone
- Responsive layout and accessible reduced-motion handling
- Local browser calculations; no account, backend or date upload

## Run locally

No build tools, package manager or backend are required.

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension, or open it directly in a browser.
4. Select **Open calculator** to launch `calculator.html`.

Alternatively, run a local server from the repository folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a public repository under `nith2003m` named `agewise-calculator`.
2. Upload all files and folders from this repository to the repository root. Keep `index.html` in the root folder.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Once GitHub Pages finishes deploying, the site will be available at:

   `https://nith2003m.github.io/agewise-calculator/`

GitHub Pages hosts this static project; a separate paid website or domain is not required.

## Project contributors

- **Nithish** — [@nith2003m](https://github.com/nith2003m)
- **Masha** — [@mass2306coder](https://github.com/mass2306coder)

## Tech stack

- HTML5
- CSS3 (custom responsive layouts, gradients and subtle motion)
- Vanilla JavaScript (calendar arithmetic and DOM interactions)
- Google Fonts: Montserrat

## Privacy and calculation notes

Date calculations run locally in the browser. Entered dates are not transmitted to a server or saved by this project. Exact age is calculated using calendar years, months and days rather than dividing elapsed days by 365.25. The live elapsed-time recorder uses the device's local clock when the calculation date is set to today.

## License

MIT — see `LICENSE`.
