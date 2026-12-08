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
- `projects.js`: project descriptions, stacks, evidence notes, coursework and journey entries. After changing projects, run `node build-projects.cjs` to refresh the crawlable summaries in `index.html`.
- `styles.css` and `refinements.css`: colors, typography, layout and responsive rules.
- `certificates.js`: titles, issuers, dates and verification links for 11 certificates.
- `app.js`: filters, dialogs, navigation, copy action and decorative animation.
- `assets/`: locally hosted portrait, aircraft images, favicon and résumé.

Keep metrics and publication status current. Update both the résumé PDF and the corresponding website text when your work changes.

## Publish your changes

Your site is already hosted free at **https://takitamim.github.io/** from the `main` branch of [takitamim/takitamim.github.io](https://github.com/takitamim/takitamim.github.io). You do not need to create another repository or repeat the hosting setup.

### Edit on your computer

1. Open `F:\Portfolio\portfolio` in your editor (for example, VS Code).
2. Edit the appropriate file from the list above and save it. For example, search for your introduction in `index.html` and replace only its text, keeping the surrounding HTML tags.
3. Preview with the Python command above and refresh your browser. Run `python check_site.py` to catch missing local files and broken internal links.
4. In PowerShell, publish your saved edits:

```powershell
cd F:\Portfolio\portfolio
git status
git diff
git add .
git commit -m "Update portfolio content"
git push origin main
```

Review `git status` and `git diff` before committing; only add files intended for the public website. GitHub Pages automatically publishes the commit. Follow the deployment in the repository's **Actions** tab, then refresh https://takitamim.github.io/ with `Ctrl+F5` once it succeeds.

If you also edit files on GitHub, run `git pull --ff-only origin main` before starting your next local edits. If Git reports a conflict or rejects a push, resolve it without force-pushing.

### Edit directly on GitHub

Open the [source repository](https://github.com/takitamim/takitamim.github.io), select a file such as `index.html`, click the pencil (**Edit this file**), make your edit, and choose **Commit changes** to `main`. Use **Add file → Upload files** for new assets, inside the appropriate folder. The same automatic Pages deployment follows each commit.

### Change your photo again

The current portrait is `assets/taki-tamim-ruet.jpg`, copied unchanged from your supplied `My_Photo - Cropped_more.jpg`. Update the portrait and structured profile references in `index.html` when replacing it. The social preview is a separate 1200 × 630 PNG at `assets/social-preview.png`, designed in `scripts/social-preview.html`; update and render that source when the portrait changes. A new filename avoids stale image caches. Update image dimensions and preview the framing on desktop and mobile before publishing.

The `.nojekyll` file lets GitHub Pages serve the static website directly. Official instructions: [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart).

## Verify before publishing

```powershell
python check_site.py
node build-projects.cjs --check
```

Then check desktop and phone-width layouts in your browser. Try every category, a search with no matches, each project dialog (including Escape to close), journey categories, the mobile menu, résumé download and email controls.

Automated Edge browser checks were run during development at 1440px, 390px and 320px widths. They cover filtering, dialogs, journey entries, archive, mobile menu, image loading, motion controls, reduced motion, horizontal overflow and browser errors. This verifies the portfolio; it does not reproduce the ML experiments or certify the linked applications.

## Content sources and attribution

The supplied résumé is the source of professional experience, education, certifications, research metrics and publication status. Public repository code was reviewed for project descriptions. Aero-Venom's [website](https://aero-venom.vercel.app/), [team page](https://aero-venom.vercel.app/team) and [project page](https://aero-venom.vercel.app/projects) supplied team context and photographs.

Portrait: the supplied `My_Photo - Cropped_more.jpg`, updated on 29 November 2026. Aircraft photographs: team project images labeled “Fixed Wing” and “Quadcopter”. The geometric project artwork is conceptual, labeled accordingly, and does not depict measured results or live product interfaces.

`av-zoom` is credited as a collaborative fork. Blood Point retains original project attribution. No Orbeetal repository content is included; the employment description comes only from the résumé. LinkedIn restricted automated access, and Facebook exposed only a limited page shell, so no additional claims were inferred from them.

This folder is the complete website. The sibling `repositories/`, `research/` and `tools/` directories are development material and must not be uploaded with the portfolio.


## November 27, 2026 content update

- Added all 11 supplied certificates, with their actual completion dates and direct PDF links. Ten Coursera certificates include their embedded verification URLs. The EDGE certificate is an 80-hour PHP/Laravel training certificate issued 17 February 2025. Google certificates are listed as four individual courses, not a completed professional certificate.
- Added Aero-Venom’s NAGC 2026 fixed-wing runner-up achievement, corroborated by [The Financial Post’s competition results](https://www.thefinancialpostbd.com/news/8518).
- Updated MAGE-SBF to accepted at ICCIT 2026 and identified Taki Tamim as second author. Author order, method and metrics were read from `Paper Deliverables/2224.pdf`; the camera-ready summary corroborates the final submission. Acceptance was explicitly confirmed by Taki. The conference is scheduled for 18–20 December 2026; the website does not claim that the paper has already been presented or published on IEEE Xplore.
- The accepted paper’s method uses 88 CLIP pair-geometry features and tabular ensembles. NewsCLIPpings and MMFakeBench scores are labeled by their distinct tasks/protocols. Full manuscript, registration/payment documents and private submission details are not bundled into the public website.
- All 13 existing personal repositories are public. Earlier cleanup changes are recorded in the sibling `research/organization-results.json`; the thesis commit and metadata were verified on GitHub on 27 November 2026. Orbeetal organization repositories were excluded throughout.

The December 2026 update replaces the original downloadable résumé with a general-purpose professional résumé incorporating these achievements and publication updates.


## Public profiles and achievement evidence

The portfolio uses the supplied personal LinkedIn profile (`taki-tamim-5193a72a8`), Google Scholar profile (`yqFMi0AAAAAJ`) and ORCID (`0009-0003-3155-839X`). Research profiles are linked both in the research and contact sections.

The supplied `NAGC_26.jpeg` is included unchanged as `assets/nagc-2026-runner-up.jpeg`, with a full-size view and direct links to the Facebook and LinkedIn team announcements. The photo shows the runner-up fixed-wing award presentation dated 20 November 2026. Social platforms and scholarly profile pages may require their own sign-in or browser checks; their links do not imply additional scraped publication metrics.

The public portfolio address is https://takitamim.github.io/. Source: https://github.com/takitamim/takitamim.github.io. After initial publication, make changes in this folder, commit, and push to `main`; GitHub Pages republishes that branch automatically.

## December 8, 2026 public launch update

- Rebuilt the two-page public résumé from the latest academic résumé, paper materials and Taki's confirmed contributions. Its general-purpose profile includes current industry experience, ongoing RUET M.Sc., NAGC runner-up achievement, consistent LinkedIn and portfolio URLs. Source: `scripts/build_resume.py`; requires ReportLab. Regenerate with `python scripts/build_resume.py` and render both pages for visual review.
- Added industry experience immediately after the hero, simplified section and project titles, and embedded all nine project names, descriptions and source links in the HTML. JavaScript enhances those summaries with filtering and dialogs. `node build-projects.cjs --check` detects stale summaries.
- PATU-Net's full title, author order and DOI were checked against [Crossref](https://api.crossref.org/works/10.1109/ICCIT68739.2025.11491071). Its final paper reports test Dice 0.9351 and validation Dice 0.9496, replacing the previous ambiguous accuracy wording. Taki confirmed responsibility for technical work and paper writing. The source architecture diagram is available as PDF and PNG.
- MAGE-SBF remains **accepted, not yet published**. Taki confirmed that his primary contribution was paper writing and the first author handled technical investigation. The manuscript architecture and ROC plot are included; the model has 110 inputs, comprising 88 geometry features and 22 auxiliary inputs. The EVE-RAG link is explicitly identified as the earlier prototype, not final MAGE-SBF source code. No unverified DOI or final-code link has been added.
- Added a dedicated social preview, Open Graph dimensions and alt text, and Twitter large-card metadata. Design source: `scripts/social-preview.html`; render `.banner` in a browser at 1200 × 630 with device scale 1 to update `assets/social-preview.png`.
- Added `robots.txt` and `sitemap.xml`. The sitemap lists the canonical page, not fragment identifiers; update `lastmod` when substantive content changes.

### Search Console and LinkedIn preview

Search Console requires the owner's Google account. The supplied ownership file is deployed at `https://takitamim.github.io/googlea0dad0ba2ca1fd4a.html`. **Keep this file permanently**, including after verification. In the owner's URL-prefix property `https://takitamim.github.io/`, complete HTML-file verification, submit `https://takitamim.github.io/sitemap.xml`, and use URL Inspection to request indexing of the canonical homepage. Google controls indexing timing; a sitemap or request does not guarantee immediate search visibility. See [Google's ownership verification instructions](https://support.google.com/webmasters/answer/9008080) and [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

After the deployed version is live, inspect `https://takitamim.github.io/` in [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh its cached preview before sharing.
