<p align="center"><img src="brand/sage-logo-180.png" alt="SAGE logo: a sage plant whose leaves are the profiles of six different students" width="140"></p>

# SAGE: Same Goals, Different Pathways

**Support for Adaptive Guidance in Education.** Created by Prem Chandran.

**Use SAGE:** https://prempchandran.github.io/sage/

SAGE helps Singapore secondary teachers of Craft & Technology (D&T, FCE, NFS, Art) and Music adapt their own lesson plans for students with dyslexia, ADHD, autism (ASD) and dyspraxia (DCD). The learning goals stay the same; SAGE suggests different pathways to reach them.

## What it does
1. Pick the subject (D&T, FCE, NFS, Art, Music) and level (Sec 1 to 5). SAGE links the matching MOE and SEAB syllabuses.
2. Add a lesson plan: a Word file, a PDF, a scan or photo (read with text recognition), or pasted text.
3. Check what SAGE found: topic, objectives, activities.
4. Choose the learning needs in the class (needs, not students).
5. Read what to watch for, and why it happens.
6. Review suggested changes laid out by lesson phase; filter by need, untick any you don't want.
7. Download Word files: an annotated copy, a clean revision (both keep your own Word layout), a one-page facilitation guide and a student pack.

There is a 9-card walkthrough ("How it works") and a live demo that runs a real example lesson for each subject.

## Privacy
- No login, no account and no AI service. Everything runs in the teacher's browser.
- Lesson files are read on the device and never uploaded.
- No student names, diagnoses or personal details are entered or stored.
- The optional feedback form sends only the teacher's ratings and comments (plus the subject, level and needs chosen) to the SAGE team's Google Sheet.
- Anonymous usage stats (pages reached, files downloaded, subject, level, needs, device type) go to the same Sheet's Usage tab. No names, emails, IP addresses or lesson text are sent. Teachers can turn this off under Display, and it is off by default when the browser asks sites not to track.
- Visits are also counted by GoatCounter (goatcounter.com), a free counter that uses no cookies and stores no personal data. The same Display switch turns it off; set goatcounterCode in config.js to "" to remove it.

## Files
| Path | Purpose |
|---|---|
| `index.html` | The whole app, including the knowledge base and the logo |
| `config.js` | Settings: the feedback link (`feedbackUrl`); AI is off (`aiEndpoint: ""`) |
| `lib/` | Bundled libraries: PDF.js, Mammoth (Word), JSZip, and Tesseract.js with English data in `lib/ocr/` |
| `feedback/` | The Google Apps Script that saves feedback to the Google Sheet, and how it was set up |
| `brand/` | Logo files (full size with a transparent background, and smaller sizes) |

## Updating
- **Syllabus links** live in `const SYLLABI` near the top of the script in `index.html`. A termly check runs on 10 March, June, September and December; the "Links checked" date is shown in the app.
- **Hosting:** GitHub Pages serves this repository's `main` branch. Any change pushed to `main` goes live within a minute or two.
- SAGE also works on any other static host (Netlify, Vercel, a school web server). Text recognition needs it to be served over the web, not opened as a local file.

## Credits and licences
SAGE's content and design: Prem Chandran. Bundled libraries keep their own licences: PDF.js (Apache 2.0), Mammoth (BSD-2-Clause), JSZip (MIT or GPLv3), Tesseract.js and its English data (Apache 2.0, see `lib/ocr/LICENSE.md`).

SAGE describes patterns and suggests supports; it does not diagnose. Suggestions are a starting point for professional judgement and are best reviewed with your school's AED(LBS) or SEN officer.
