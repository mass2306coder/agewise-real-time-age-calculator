<div align="center">
  <img src="agewise-readme-banner.png" alt="Agewise — Real-Time Age Calculator" width="100%" />
  <h1>Agewise — Real-Time Age Calculator</h1>
  <p><strong>Every second counts. Discover your age with precision.</strong></p>
  <p>
    <a href="https://nith2003m.github.io/agewise-real-time-age-calculator/">
      <img src="https://img.shields.io/badge/✨%20Live%20website-Open%20Agewise-cb3d83?style=for-the-badge" alt="Open the Agewise website" />
    </a>
    &nbsp;
    <a href="https://nith2003m.github.io/agewise-real-time-age-calculator/calculator.html">
      <img src="https://img.shields.io/badge/🧮%20Calculator-Launch%20tool-81264f?style=for-the-badge" alt="Launch the calculator" />
    </a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/HTML5-Structure-e76f9b?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-Responsive%20UI-bb6aa5?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-Vanilla-f0b7d0?style=flat-square&logo=javascript&logoColor=54203c" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Font-Montserrat-9b6b91?style=flat-square" alt="Montserrat" />
    <img src="https://img.shields.io/badge/Hosting-GitHub%20Pages-6d294d?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages" />
  </p>
</div>

---

## ✨ About Agewise

**Agewise** is a responsive, privacy-first age calculator designed to make every moment count. Enter a date of birth to calculate an exact calendar age, track elapsed time as the seconds pass, compare dates, and celebrate meaningful milestones.

The interface pairs a deep burgundy-to-rose palette with Montserrat typography, soft gradients and subtle glass-inspired surfaces. The project is built with **HTML, CSS and vanilla JavaScript**—with no framework, account or backend required.

<div align="center">
  <a href="https://nith2003m.github.io/agewise-real-time-age-calculator/">🌐 Visit the website</a>
  &nbsp; · &nbsp;
  <a href="https://nith2003m.github.io/agewise-real-time-age-calculator/calculator.html">🧮 Go straight to the calculator</a>
</div>

## 🌸 What you can do

| Feature | What it does |
| --- | --- |
| **Exact age** | Calculates calendar age in years, months and days. |
| **Live elapsed-time recorder** | Tracks total time lived, with a ticking `HH:MM:SS` display that refreshes every second when calculating against today. |
| **Birthday countdown** | Shows the time remaining until the next birthday. |
| **Age comparison** | Compares two dates and shows the age difference. |
| **Baby age** | Presents younger ages in a more useful format. |
| **Eligibility checker** | Checks age against a chosen threshold and reference date. |
| **Milestone celebration** | Celebrates the most recently reached 1,000-day milestone. |
| **Flexible date settings** | Supports a custom calculation date, today's-date shortcut and optional birth-time precision. |
| **Responsive interface** | Adapts to desktop, tablet and mobile screens. |

> **Date handling:** The calculator uses calendar arithmetic for years, months and days rather than estimating age by dividing the total number of days by 365.25. Date entry is validated with four-digit years (1000–9999).

## 🚀 Try it

<div align="center">
  <a href="https://nith2003m.github.io/agewise-real-time-age-calculator/">
    <img src="https://img.shields.io/badge/OPEN%20THE%20INTRODUCTION%20PAGE-9b285d?style=for-the-badge" alt="Open introduction page" />
  </a>
  <br /><br />
  <a href="https://nith2003m.github.io/agewise-real-time-age-calculator/calculator.html">
    <img src="https://img.shields.io/badge/USE%20THE%20AGE%20CALCULATOR-cb3d83?style=for-the-badge" alt="Use Agewise" />
  </a>
</div>

## 🛠️ Run locally

Agewise is a static website. No build step, package manager or backend is needed.

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with the **Live Server** extension, or open it directly in a browser.
4. Choose **Open calculator** on the landing page to use `calculator.html`.

You can also start a simple local server from the project folder:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## 📁 Project structure

```text
agewise-real-time-age-calculator/
├── agewise-readme-banner.png
├── index.html          # Project introduction / landing page
├── calculator.html     # Interactive age calculator
├── landing.css         # Landing page styles
├── landing.js          # Landing page interactions and live preview
├── styles.css          # Calculator styles
├── script.js           # Calculator logic
├── README.md
└── LICENSE
```

## 🌐 GitHub Pages deployment

The project is published with GitHub Pages from the `main` branch and the repository root (`/`). To enable or review publishing:

1. Open **Settings → Pages** in the repository.
2. Set the source to **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**.
4. Save. GitHub Pages serves the landing page from `index.html`.

**Live site:** https://nith2003m.github.io/agewise-real-time-age-calculator/

## 👩‍💻 Project creators

<div align="center">
  <table>
    <tr>
      <td align="center" width="50%">
        <a href="https://github.com/nith2003m">
          <img src="https://github.com/nith2003m.png" width="112" alt="Nithish's GitHub avatar" />
          <br /><strong>Nithish</strong>
        </a>
        <br />Project creator · Development
        <br /><a href="https://github.com/nith2003m">@nith2003m</a>
      </td>
      <td align="center" width="50%">
        <a href="https://github.com/mass2306coder">
          <img src="https://github.com/mass2306coder.png" width="112" alt="Masha's GitHub avatar" />
          <br /><strong>Masha</strong>
        </a>
        <br />Project collaborator · Bioinformatics
        <br /><a href="https://github.com/mass2306coder">@mass2306coder</a>
      </td>
    </tr>
  </table>
</div>

## 🔒 Privacy & implementation notes

- Date calculations run locally in the browser; the entered date of birth is not uploaded to a server by this project.
- The live elapsed-time recorder uses the device's local clock when the calculation date is set to today.
- Age in years, months and days is based on calendar dates, including month-length and leap-year boundaries.
- The project uses vanilla JavaScript, without a third-party application framework.

## 📄 License

Released under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<div align="center">
  <sub>Made with care by Nithish &amp; Masha · Agewise — Every second counts.</sub>
</div>
