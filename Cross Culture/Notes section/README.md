# Cross Culture website

Static storefront: no build step, no dependencies, no server. Open `index.html`
directly, or serve the folder over http for the smoothest local testing.

```
index.html              markup for every section
style.css               all styling (design tokens at the top in :root)
script.js               product data, cart, checkout, nav behaviour
assets/
  favicon.svg           tab icon
  products/*.jpg        product + gallery photography
_headers                security headers for Netlify / Cloudflare Pages
internal/brand-notes.txt  your own notes, not part of the site, gitignored
```

## Before going live

1. **Payment details**: `script.js` around line 350. `MERCHANT_WHATSAPP`,
   `BCA_NUMBER`, `BCA_NAME` and `GOPAY_NUMBER` are all placeholders.
2. **QRIS**: save your QRIS image as `assets/qris.png` and point `QRIS_IMAGE`
   at it.
3. **Missing product photos**: `Faith Over Fear Tee` and `Colossians 3:2 Tee`
   have `image: ""` and fall back to a letter tile.
4. **Gallery**: two tiles still show "Lifestyle photo coming soon".
5. **Social links**: Instagram is wired to `@crosscultureid`. TikTok, Email and
   the FAQ link are still `href="#"`.
6. **Link previews**: swap `og:image` / `twitter:image` in `index.html` for
   full `https://` URLs once there is a domain.
7. **Newsletter**: works on-device only. To actually receive signups, set
   `NEWSLETTER_ENDPOINT` in `script.js` to a form service URL and add that
   origin to `connect-src` in the CSP (both the `<meta>` tag and `_headers`).
8. **Remove the noindex signals when you launch**. There are three:
   `<meta name="robots">` in `index.html`, `X-Robots-Tag` in `_headers`, and
   `robots.txt`. While any of them is present, search engines will not list
   the site.

## Publishing changes

The live site is built from GitHub, so publishing is one command:

```bash
./publish.sh
./publish.sh "New product photos"     # optional message
```

It stages every change, commits it and pushes `main`. Netlify sees the push and
republishes in about 30 seconds. Your notes and the `internal/` folder are
gitignored, so they never leave this Mac.

## First-time setup

Four one-off steps. After these, you only ever run `./publish.sh`.

**1. Let this Mac push to GitHub.** An SSH key already exists on this machine.
Copy the public half:

```bash
cat ~/.ssh/id_ed25519.pub
```

Paste it at <https://github.com/settings/ssh/new> (Title: `MacBook`), then
confirm it worked:

```bash
ssh -T git@github.com
```

**2. Point the repo at SSH** (once, from the repository root):

```bash
cd "/Users/macbookpro/Documents/Cross Culture"
git remote set-url origin git@github.com:b3njos3phh-jpg/cross-culture.git
git remote -v
```

**3. Create the repo if it is not there yet.** While logged in, open
<https://github.com/b3njos3phh-jpg/cross-culture>. If it 404s, create it at
<https://github.com/new>: name `cross-culture`, leave "Add a README" unticked.
Then upload everything:

```bash
git push -u origin main
```

**4. Connect Netlify.** app.netlify.com → Add new site → Import an existing
project → GitHub → pick `cross-culture`. Branch `main`, build command empty,
publish directory `Notes section` (read automatically from `netlify.toml` if
you have pushed it). Deploy.

### Checking it works

Change any text, run `./publish.sh`, and watch the Netlify dashboard show a new
deploy. When it turns green, reload your site link.

## Manual deploy (optional)

The site is static, so it needs no build command. For a one-off upload instead:

```bash
./deploy.sh
```

That rebuilds `dist/` with only the files the site needs. `internal/`, `.kombai`
and dotfiles are excluded, so your notes can't go public by accident. Drag
`dist` onto <https://app.netlify.com/drop>.

`_headers` is only honoured by Netlify and Cloudflare Pages. Hosts that ignore
it (GitHub Pages) still get the CSP from the `<meta>` tag in `index.html`, but
not the other headers.
