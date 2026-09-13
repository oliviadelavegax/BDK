# Bercan Kilic — GitHub Pages setup

This guide accompanies `bercan-kilic-github-pages-fixed.zip`. The ZIP contains the actual HTML, CSS, background image, fonts, and font license from the successfully published website, plus this guide and a `.nojekyll` file for GitHub Pages. No installation, JavaScript framework, build command, or server is needed.

The essay and short-note pages currently say “Coming soon,” and Interstellar has its existing short introduction. These match the published site. There are no unpublished articles in this export.

GitHub Pages hosting is available free with a public repository. Your domain is registered and paid for separately. The published GitHub Pages website and files in a public repository will be publicly accessible; the current Sites sign-in restriction does not transfer. See [GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## 1. Unzip the download

Double-click `bercan-kilic-github-pages-fixed.zip`. Inside the resulting folder you will find:

```text
index.html                 Home page
styles.css                 All styling and background settings
404.html                   Page-not-found page
about/index.html           About page
interstellar/index.html    Interstellar page
writing/                   Five essay / short-note pages
assets/                    Background image, fonts, font license
.nojekyll                  GitHub Pages configuration (may be hidden)
README.md                  This guide
```

These are editable source files and ready-to-host files. Keep the folders intact.

## 2. Create your GitHub repository

1. Sign in at [GitHub](https://github.com/).
2. Choose **+ → New repository**.
3. Use the exact name **YOUR-USERNAME.github.io**, replacing `YOUR-USERNAME` with your actual GitHub username. For example, a username of `bercan123` means `bercan123.github.io`.
4. Choose **Public**, enable **Add a README file**, and create the repository.

This repository name gives you the address YOUR-USERNAME.github.io. The corrected package also works in a project repository such as `portfolio`, at YOUR-USERNAME.github.io/portfolio/, because all internal paths are relative. If you already use YOUR-USERNAME.github.io for another website, use a separate repository to avoid overwriting it.

See [GitHub's site creation instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## 3. Upload the website

1. In the repository's **Code** tab, choose **Add file → Upload files**.
2. Open the unzipped folder. Drag its **contents** into the upload area, including the `assets`, `about`, `interstellar`, and `writing` folders. Do not upload the ZIP or its outer folder.
3. Enter a message such as `Add website`, save/commit to `main`, and confirm. If GitHub instead proposes a new branch, complete the pull request and merge it into `main`.
4. Check that `index.html` and `styles.css` appear at the repository's top level, alongside `assets/`.

The hidden `.nojekyll` file is included. On Mac, **Command + Shift + .** shows hidden files. If it was missed, use **Add file → Create new file**, name it `.nojekyll`, enter `GitHub Pages static site` as its content, and commit it. Its presence is what matters.

See [GitHub's upload instructions](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).

## 4. Turn on hosting

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch** as the source.
3. Select **main** and **/(root)**, then **Save**.
4. Wait for publishing to finish. The **Actions** tab shows the publishing run; **Settings → Pages** provides the website link.
5. Open `https://YOUR-USERNAME.github.io/`. Check the background, About page, and writing links.

Use branch publishing for this package; no custom build workflow is required. See [GitHub's publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## 5. Verify your own domain

In your **GitHub profile Settings → Pages → Add a domain**, enter the domain you own. Copy GitHub's TXT record into your domain provider's DNS settings, then return to GitHub and click **Verify**. Keep that TXT record afterward. Verification happens in profile settings; hosting configuration happens in repository settings.

See [GitHub's domain verification instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

## 6. Connect the domain

In **repository Settings → Pages → Custom domain**, enter `example.com` (replace with yours; omit `https://`) and save **before** changing the pointing records. GitHub creates a `CNAME` file; keep it when updating the website.

At your domain provider, open DNS settings and add:

| Type | Host / Name | Value / Target |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-USERNAME.github.io |

Use default TTL. Replace conflicting website records; preserve email records. The CNAME target excludes `https://` and any repository path. DNS updates may take 24 hours. GitHub handles the `www` redirect. See [GitHub's domain and DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## 7. Enable HTTPS and check the site

Return to **repository Settings → Pages** and enable **Enforce HTTPS** once available. Certificate provisioning can take time after DNS changes. Visit your domain, `www` address, About page, and a writing page; check that images and fonts load. See [GitHub's HTTPS instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

## Editing later

- Edit `index.html` to change the home page, introduction, or list of writing.
- Edit a page inside `writing/` to replace its “Coming soon” paragraph with your article.
- Edit `about/index.html` or `interstellar/index.html` for those pages.
- Edit `styles.css` for colors, type, spacing, and the background.
- Keep `assets/OFL.txt` with the bundled IBM Plex Mono fonts.

Upload changed files into the same locations and commit them. Pages republishes from `main`. Preserve the `CNAME` and `.nojekyll` files.

For a local preview, double-click `index.html` inside the unzipped folder. Keep the other files and folders alongside it. The corrected package uses relative paths for styling, images, fonts, and navigation. You can also serve the folder with `python3 -m http.server 8000` if Python 3 is installed, then open `http://localhost:8000`.

## If something looks wrong

- **404 at the main address:** check that `index.html` is at the repository root and Pages uses `main / (root)`.
- **Missing styling or broken links:** make sure you extracted and uploaded the complete corrected package, including `styles.css` and `assets/`. Keep the original folders and filename capitalization.
- **Domain not working yet:** compare your DNS records with step 6 and review the check in Pages settings.
- **HTTPS unavailable:** allow certificate provisioning time and check for old conflicting web-hosting DNS records.
- **Old version appears:** wait for the publishing run to finish, then refresh the browser.

Export prepared on 13 September 2026 from the source revision recorded for the published site. The Sites management files and Git history are not needed for GitHub Pages and are excluded.

Correction: internal file references were changed to relative paths so the export works when opened locally and under a GitHub repository path. Website content and appearance were preserved.
