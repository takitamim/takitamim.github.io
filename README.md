# Taki Tamim — Personal Portfolio

A responsive portfolio built with HTML, CSS and JavaScript. Python serves the local preview. No npm installation, frontend build, API key, database or paid hosting is needed.

## Run locally on Windows

Open PowerShell:

```powershell
cd F:\Portfolio\portfolio
python -m http.server 8000 --bind 127.0.0.1
```

Open **http://localhost:8000**. Press `Ctrl+C` in the terminal to stop. If port 8000 is busy, use 8080 instead. After editing a file, refresh the browser; `Ctrl+F5` refreshes cached styles/scripts.

Python is used for local serving because it is already familiar to you. The published site uses browser-native HTML/CSS/JavaScript: GitHub Pages serves static files and does not run a Python web backend.

## What is included

- Responsive editorial design with portrait, orbital animation and original Aero-Venom aircraft photos.
- Nine project case studies with category filters, search and accessible detail dialogs.
- Four additional coursework projects in an expandable archive.
- Aero-Venom leadership, experience, education, certifications, skills and publications.
- Résumé download, email link, copy-email control, GitHub and LinkedIn links.
- Keyboard navigation, mobile menu, reduced-motion support and pause control.

## Edit the content

- `index.html`: main text, sections, links and metadata.
- `projects.js`: project descriptions, stacks, evidence notes, coursework and journey entries.
- `styles.css` and `refinements.css`: colors, typography, layout and responsive rules.
- `certificates.js`: titles, issuers, dates and verification links for 11 certificates.
- `app.js`: filters, dialogs, navigation, copy action and decorative animation.
- `assets/`: locally hosted portrait, aircraft images, favicon and résumé.

Keep metrics and publication status current. Update both the résumé PDF and the corresponding website text when your work changes.

## Publish free on GitHub Pages

1. Sign in to **takitamim** on GitHub.
2. Create a new **public** repository named **`takitamim.github.io`**. Leave it empty: do not initialize a README, license or `.gitignore` on GitHub.
3. In PowerShell, run the following **from this portfolio folder**, not `F:\Portfolio`:

```powershell
cd F:\Portfolio\portfolio
git init -b main
git add .
git commit -m "Build personal portfolio"
git remote add origin https://github.com/takitamim/takitamim.github.io.git
git push -u origin main
```

4. Open that repository → **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select **main**, folder **/(root)**, then **Save**.
7. After the Pages deployment finishes, visit **https://takitamim.github.io/**. The first deployment can take several minutes.

The `.nojekyll` file allows the static files to be served directly. GitHub Pages is available free for public repositories. A custom domain is optional and not required.

Alternative without Git commands: upload the contents of this folder through GitHub's **Add file → Upload files**, preserving `assets/` and putting `index.html` at the repository root. Then follow steps 4–7.

### If the repository already exists

Do not force-push over existing work. Clone it into a separate folder, copy the portfolio files into that checkout, review the changes, commit, then push normally.

### Updates after publication

```powershell
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Pages will publish the new commit. Relative asset paths also allow the site to work under a project URL such as `https://takitamim.github.io/portfolio/` if you choose a different repository name.

Official instructions: [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart).

## Verify before publishing

```powershell
python check_site.py
```

Then check desktop and phone-width layouts in your browser. Try every category, a search with no matches, each project dialog (including Escape to close), journey categories, the mobile menu, résumé download and email controls.

Automated Edge browser checks were run during development at 1440px, 390px and 320px widths. They cover filtering, dialogs, journey entries, archive, mobile menu, image loading, motion controls, reduced motion, horizontal overflow and browser errors. This verifies the portfolio; it does not reproduce the ML experiments or certify the linked applications.

## Content sources and attribution

The supplied résumé is the source of professional experience, education, certifications, research metrics and publication status. Public repository code was reviewed for project descriptions. Aero-Venom's [website](https://aero-venom.vercel.app/), [team page](https://aero-venom.vercel.app/team) and [project page](https://aero-venom.vercel.app/projects) supplied team context and photographs.

Portrait: the supplied `Taki_Tamim_Passport_Size_300_300.jpg`. Aircraft photographs: team project images labeled “Fixed Wing” and “Quadcopter”. The geometric project artwork is conceptual, labeled accordingly, and does not depict measured results or live product interfaces.

`av-zoom` is credited as a collaborative fork. Blood Point retains original project attribution. No Orbeetal repository content is included; the employment description comes only from the résumé. LinkedIn restricted automated access, and Facebook exposed only a limited page shell, so no additional claims were inferred from them.

This folder is the complete website. The sibling `repositories/`, `research/` and `tools/` directories are development material and must not be uploaded with the portfolio.


## November 27, 2026 content update

- Added all 11 supplied certificates, with their actual completion dates and direct PDF links. Ten Coursera certificates include their embedded verification URLs. The EDGE certificate is an 80-hour PHP/Laravel training certificate issued 17 February 2025. Google certificates are listed as four individual courses, not a completed professional certificate.
- Added Aero-Venom’s NAGC 2026 fixed-wing runner-up achievement, corroborated by [The Financial Post’s competition results](https://www.thefinancialpostbd.com/news/8518).
- Updated MAGE-SBF to accepted at ICCIT 2026 and identified Taki Tamim as second author. Author order, method and metrics were read from `Paper Deliverables/2224.pdf`; the camera-ready summary corroborates the final submission. Acceptance was explicitly confirmed by Taki. The conference is scheduled for 18–20 December 2026; the website does not claim that the paper has already been presented or published on IEEE Xplore.
- The accepted paper’s method uses 88 CLIP pair-geometry features and tabular ensembles. NewsCLIPpings and MMFakeBench scores are labeled by their distinct tasks/protocols. Full manuscript, registration/payment documents and private submission details are not bundled into the public website.
- All 13 existing personal repositories are public. Earlier cleanup changes are recorded in the sibling `research/organization-results.json`; the thesis commit and metadata were verified on GitHub on 27 November 2026. Orbeetal organization repositories were excluded throughout.

The downloaded résumé PDF remains the supplied original; the portfolio contains these newer achievements and publication updates.


## Public profiles and achievement evidence

The portfolio uses the supplied personal LinkedIn profile (`taki-tamim-5193a72a8`), Google Scholar profile (`yqFMi0AAAAAJ`) and ORCID (`0009-0003-3155-839X`). Research profiles are linked both in the research and contact sections.

The supplied `NAGC_26.jpeg` is included unchanged as `assets/nagc-2026-runner-up.jpeg`, with a full-size view and direct links to the Facebook and LinkedIn team announcements. The photo shows the runner-up fixed-wing award presentation dated 20 November 2026. Social platforms and scholarly profile pages may require their own sign-in or browser checks; their links do not imply additional scraped publication metrics.

The public portfolio address is https://takitamim.github.io/. Source: https://github.com/takitamim/takitamim.github.io. After initial publication, make changes in this folder, commit, and push to `main`; GitHub Pages republishes that branch automatically. The earlier creation instructions above are retained for rebuilding on a new account, not for reinitializing an existing checkout.
