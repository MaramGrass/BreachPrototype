# Breach report form demo: current vs proposed

A clickable mock-up that compares the live Personal Data Breach Report Form with the changes proposed in *Breach improvements Draft 3*. It is a single static page with no server, database or form submission. Answers and reviewer comments stay in each reviewer's own browser.

## What is in this folder

| File | What it does |
| --- | --- |
| `index.html` | The whole demo. This is the only file needed to run it. |
| `vercel.json` | Tells Vercel to keep the page out of search engines and not to cache it, so reviewers always see the latest version. |
| `robots.txt` | Second line of defence against search engine indexing. |
| `middleware.js` | Optional password gate. Does nothing until you set a password (see step 4). |
| `source/` | Everything used to build `index.html`, so it can be regenerated from a new draft of the spreadsheet. Not needed to deploy. |
| `.gitignore` | Keeps temporary build files out of GitHub, if you use it. |

You can also open `index.html` directly in a browser on your own machine to check it before deploying.

## Deploying to Vercel

There are two routes. Route A needs no software on your computer apart from a browser. Route B is quicker if you have Node.js installed.

### Route A: through GitHub (no installs)

1. Sign in to github.com (create a free account if needed) and choose **New repository**. Give it a name such as `breach-form-demo` and set it to **Private**.
2. On the empty repository page, choose **uploading an existing file**. Drag in everything from this folder (including the `source` folder), then choose **Commit changes**.
   Note: GitHub's web uploader may skip files starting with a dot, such as `.gitignore`. That does not matter.
3. Sign in to vercel.com with your GitHub account, choose **Add New → Project**, and **Import** the `breach-form-demo` repository. Leave the framework preset as **Other** and leave the build settings empty. Choose **Deploy**.
4. After about a minute Vercel gives you a link ending in `.vercel.app`. Send that to reviewers.

To update the demo later, upload the new `index.html` to the GitHub repository. Vercel redeploys automatically.

### Route B: Vercel command line

1. Install Node.js from nodejs.org if you do not have it.
2. Open a terminal in this folder and run:
   ```
   npx vercel
   ```
   Sign in when asked, accept the defaults, and answer **No** if it asks to link to an existing project.
3. That creates a preview link. To publish the main link, run:
   ```
   npx vercel --prod
   ```

To update later, run `npx vercel --prod` again from this folder.

## Controlling who can see it

By default anyone with the link can open the page. The content is a draft of the form wording rather than personal data, but you may still prefer to restrict it. Options, roughly in order of effort:

1. **Keep the link private.** Search engines are already told not to index it. This is likely to be enough for internal review.
2. **Use the included password gate (free).** In the Vercel project go to **Settings → Environment Variables**, add `DEMO_PASSWORD` with a password of your choice, then redeploy (**Deployments → ⋯ → Redeploy**). Reviewers get a browser sign-in box: any username works, with the password you set. Remove the variable and redeploy to switch it off. Please check it in a private browser window after setting it up.
3. **Vercel Authentication.** Under **Settings → Deployment Protection**, this restricts the site to people with Vercel accounts who belong to your Vercel team. It is free on all plans but impractical for colleagues who do not use Vercel.
4. **Vercel's built-in Password Protection** is a paid feature and is not available on the free Hobby plan, so option 2 is offered as the alternative.

## How reviewers use it

- **Summary** shows question counts per tab and the 20 inconsistencies found in the spreadsheet. Click a row to open that tab.
- **Side by side** steps through the tabs with the current form on the left and the proposed form on the right. Questions that move tab sit next to their new home.
- Answer questions to see conditional follow-ups appear. Tick **Show all conditional branches** to see every follow-up at once.
- Untick **Show review notes** to see the two forms without tags or notes.
- Set **Reviewer** to your initials, then use **Comment** on any question. **Export comments** gives a table to copy into Excel. Comments are stored only in that browser, so export before clearing browser data or switching computers.

## Rebuilding from a new draft of the spreadsheet

When a Draft 4 exists, you can regenerate the demo instead of editing it by hand.

1. Install Python 3 and the `openpyxl` package (`pip install openpyxl`).
2. From the `source` folder run:
   ```
   python build_demo.py "C:\path\to\Breach_improvements_Draft_4.xlsx"
   ```
3. This overwrites `index.html` in the main folder. Redeploy as above.

Points to bear in mind:

- The script expects the same tab order and column layout as Draft 3. If tabs are added, removed or reordered, the script will need adjusting.
- Conditional logic is read from the "Action required" column, in the form *"Add conditional field if 3.8 answered 'yes estimated'"*. Keep that wording pattern and new conditions will be picked up automatically.
- The "things to check" notes are written for Draft 3 and are kept in `source/scripts/build.py` (the `FLAGS` list). Once an issue is fixed in the spreadsheet, delete its line there. If the script prints `FLAG MISS`, a flagged question no longer exists and its line can be removed.
- The current (live) form is not in the spreadsheet. It was transcribed from the screenshots into `source/scripts/old.json`. Three details are assumed and marked in the demo: the options in the "Accidental or unlawful" drop-down, the special category list, and whether the potential risks list continues beyond the screenshot.
- The look and behaviour of the page live in `source/template.html`.
