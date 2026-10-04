# Bercan Kilic — writing archive

Ready-to-host update for [oliviadelavegax/BDK](https://github.com/oliviadelavegax/BDK), prepared 4 October 2026 from repository revision `060f9f4`.

## What changed

The homepage retains the original dark lunar background, IBM Plex Mono fonts, column width, numbered lists, navigation and footer. Writing is separated into:

- **Personal thoughts:** both X articles, “The Vector Theory of Organizations” and “Robotics Needs a New Kind of Neural Network,” with their original source links and microagi credits retained. The expandable “In progress” list contains one upcoming essay, “abundance 2029,” labelled “Coming soon.” Previous essay and short-note placeholder URLs remain available but are no longer listed.
- **microagi:** the six requested company posts, ordered by original publication date.

All eight posts have their full original article text, source links, publication dates, original credits, reading estimates and article metadata. Long articles include a collapsible contents list. Original article body wording is preserved, including source typos; duplicate titles/bylines are moved into the page heading where appropriate. The microSLAM article includes its October 2 benchmark correction.

The package includes 41 downloaded source assets: covers, photos, diagrams, a logo, the benchmark chart, and all 12 MP4 demonstrations with their poster images. Two YouTube videos retain their original privacy-enhanced embeds and direct watch links; they require an internet connection. Local comparison videos have native controls plus “Play both” / “Pause both” buttons and do not autoplay.

`content-sources.json` records every article URL, asset URL, file size and asset checksum. All site images and MP4s are served locally; there are no X embeds or X login requirements. Canonical URLs credit the original publications.

## Final requested details

- Browser-tab icon: BDK.
- Homepage intro: “CEO of microagi” and “Writing on intelligence, robotics, society, and human purpose”.
- microagi description: “Research and announcements from microagi (republished here)”.
- Source notes contain only “Originally published on” and the original publication link.
- Both X articles sit under Personal thoughts.
- “abundance 2029” is the only essay in progress; the Short notes section is removed.
- About is removed from navigation and its old URL redirects home.
- The background includes the tiny Millennium Falcon.
- Phone layouts have improved reading sizes, spacing, touch controls and scenery placement.

## Preview

Open `index.html` in a browser, keeping all folders together. Alternatively, serve the directory with any static web server. No installation or build step is needed.

## Update the existing website

1. Unzip the package.
2. In the existing **oliviadelavegax/BDK** repository, choose **Add file → Upload files**.
3. Drag the **contents** of `BDK-website` into the repository root. Include `assets`, `writing`, `about`, `interstellar`, and the root files. Do not upload the ZIP or put the outer `BDK-website` folder inside the repository.
4. Save the changes to a branch to review them, or commit to the configured Pages branch to publish them.
5. Once GitHub Pages finishes publishing, check the home page and the eight article links at `bercankilic.com`.

The existing `CNAME` value is preserved. A `.nojekyll` file is included for static hosting. No domain or DNS changes are needed. Existing page content and fonts are retained apart from the requested edits. The About page is removed from navigation; its former URL redirects to the homepage. The background now includes a tiny, distant Millennium Falcon near the Death Star; the original background asset is also retained.

This package has been prepared locally. It has not been pushed to GitHub or published.

## Editing later

- Edit `index.html` for the writing lists and collection descriptions.
- Edit `writing/<article-slug>/index.html` for an article.
- Keep source credits and dates when editing republished pieces.
- Put additional article assets inside `assets/articles/`.
- `styles.css` contains the original styles followed by the article-specific additions.
- `article.js` adds optional paired-video controls; articles remain readable without JavaScript.
- Keep `assets/OFL.txt` with the IBM Plex Mono fonts.

## Validation

All eight article bodies were checked against their retrieved originals. Local page, asset and section links were checked. The homepage, all eight articles, the upcoming essay and Interstellar were checked at 320, 390, 430, 768 and 1280px widths (55 page/width checks), with no horizontal overflow or failed cover images. Phone layouts use 16px article text, larger tap targets, stacked video comparisons, a compact header, and the full lunar scene below the footer. Expandable contents, the upcoming essay and paired video playback controls were also checked in the browser.
