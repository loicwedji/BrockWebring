# Brock Webring

A webring for Brock University students and alumni. We connect personal websites so visitors can discover what our community is building, writing, and thinking about — one site at a time.

## Join the ring

Have a personal website and a connection to Brock University? Here’s how to add yourself.

**Before you start:** the ring is still in local development. You can prepare your entry now, but the public badge links will work after deployment. `https://webring.example/` below is a placeholder, not a live address.

### 1. Fork this repository

Click **Fork** on GitHub to make your own copy, then create a branch for your entry, such as `add-jane-doe`.

### 2. Add your website

Open [`ring-data.mjs`](ring-data.mjs) in your fork. Add one entry at the end of the `members` array, before its closing `];`. Keep the existing entries and the navigation function below the array.

For example:

```js
export const members = [
  { id: 'loic', name: 'Loic Wedji', url: 'https://loicwedji.com/' },
  { id: 'jane-doe', name: 'Jane Doe', url: 'https://janedoe.com/' },
];
```

Replace Jane’s details with your own:

| Field | What to enter |
| --- | --- |
| `id` | A unique lowercase ID, using hyphens between words, such as `jane-doe`. |
| `name` | The name you want displayed in the directory and graph. |
| `url` | Your full personal website URL, starting with `https://`. |

You only need to edit this list. The directory, graph, and navigation use it automatically.

### 3. Add the widget to your site

Choose an option under [Add the widget](#add-the-widget) and place it in your footer or shared layout. Use the exact same ID from your member entry in `site=your-slug`.

While the ring is undeployed, prepare the snippet with the placeholder URL. Replace that URL with the public address when it is available. For local testing, you can use `http://localhost:3000/`; that address will only work on your own computer.

### 4. Check your entry locally

From your fork’s project directory, run:

```sh
npm run dev
```

Open [localhost:3000](http://localhost:3000) and check that your name appears in the directory and graph, your website link works, and searching for your name finds your entry. Preview your badge at `http://localhost:3000/widget.html?site=your-slug`, replacing `your-slug` with your ID.

See [Development](#development) for prerequisites and the Python-only command.

### 5. Open a pull request

Commit your change, then open a pull request from your branch to this repository. Include your website URL and a short note about your connection to Brock. Mention whether the widget is installed or prepared for deployment.

Once your entry is reviewed, merged, and deployed, your site will appear in the public directory and become part of the ring.

**Requirements:** a personal website with real content, a connection to the Brock community, a unique member ID, and the navigation widget installed when the ring goes live.

## Add the widget

The widget displays a small **← fingerprint →** navigation. The arrows visit the previous and next member sites; the fingerprint returns to the Brock Webring homepage.

In the examples below, replace `https://webring.example/` with the deployed Brock Webring URL and `your-slug` with your member ID. The example domain is a placeholder.

### Option 1: Iframe embed (recommended)

Copy this into your site’s footer or shared layout:

```html
<iframe
  src="https://webring.example/widget.html?site=your-slug"
  title="Brock Webring"
  width="180"
  height="56"
  style="border: 0; display: block;"
  loading="lazy"
></iframe>
```

The badge has a transparent background and works on light and dark pages. Its links navigate the main page rather than opening the destination inside the iframe.

The homepage also provides copyable embed code configured for the first member. Use the deployed page to generate it, then replace its site ID with yours. Code copied from localhost points to your local server.

### Option 2: HTML links

Use these links if you prefer to style the widget yourself:

```html
<nav aria-label="Brock Webring">
  <a href="https://webring.example/go.html?site=your-slug&amp;direction=previous"
     aria-label="Previous website in the Brock Webring">←</a>
  <a href="https://webring.example/" aria-label="Brock Webring homepage">
    <img src="https://webring.example/fingerprint.svg"
         alt="Brock Webring" width="28" height="28" />
  </a>
  <a href="https://webring.example/go.html?site=your-slug&amp;direction=next"
     aria-label="Next website in the Brock Webring">→</a>
</nav>
```

Both options use the same navigation routes, which require JavaScript to redirect visitors.

### Customization

For the iframe, adjust its placement and margins in your site’s CSS. Keep enough room for the 180 × 56 widget. To change the arrows, spacing, or icon size, use the HTML option and style its links and image directly.

### Framework examples

Place the iframe or HTML links in a shared footer or layout:

- Next.js: a footer component used by `app/layout.tsx`. In JSX, use `style={{ border: 0, display: 'block' }}` for the iframe.
- Astro: `src/layouts/Layout.astro`.
- SvelteKit: `src/routes/+layout.svelte`.
- Hugo: `layouts/partials/footer.html`.
- Jekyll: `_includes/footer.html`.

## How the ring works

[`ring-data.mjs`](ring-data.mjs) supplies the directory, graph, and navigation. Its array order determines the previous and next sites, wrapping at either end. A ring with one member returns to that member in both directions.

Unknown member IDs or directions show a link back to the directory instead of redirecting. Search filters the directory and dims nonmatching graph nodes.

## Development

You’ll need Node.js/npm to run the convenience command and Python 3 to serve the files:

```sh
npm run dev
```

Open [localhost:3000](http://localhost:3000). There are no package dependencies to install and no build step. You can also run `python3 -m http.server 3000` directly.

## Deploy

Publish this directory to a static host that serves `.mjs` files as JavaScript. Keep the HTML, scripts, stylesheet, and SVG assets together.

Allow other websites to embed `widget.html`: its response must not use `X-Frame-Options: DENY`, `X-Frame-Options: SAMEORIGIN`, or a `frame-ancestors` policy that blocks member sites. If you use a Content Security Policy on a member site, allow the webring host in `frame-src`.

After deployment, check the homepage, directory search, and badge from a member site. Confirm both arrows navigate the main page and the fingerprint returns home.

## Artwork

The current badge uses [`fingerprint.svg`](fingerprint.svg), a vector interpretation of the Brock fingerprint reference. It is not an exact extraction of the original mark.

The older badger SVG is from [Brock University Athletics](https://gobadgers.ca/images/responsive_2020/logo_main_2022.svg).
