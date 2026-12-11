# Ikonta private photograph gallery / v21.18

The gallery is statically hosted but **preview and full-resolution image bytes are encrypted** with AES-256-GCM. Image labels and filenames are encrypted inside `manifest.json`, too. Browser key derivation uses PBKDF2-SHA256 with 600,000 iterations and a random salt. Unique random 96-bit IVs are used for each encrypted blob. Password is **never stored** in site HTML, JavaScript, JSON, or repository.

## Build

Install `python -m pip install pillow cryptography`. Place the approved images in a **private folder outside the repo**; optionally supply `selection.json`, e.g.:

```json
{
  "title": "Miwa Tanaka",
  "description": "Tokyo, August 2026. Photographs by Anders Blomqvist.",
  "photos": [
    {"file": "19325.jpg", "label": "Rolleiflex / 01", "alt": "Portrait outdoors"},
    {"file": "19329.jpg", "label": "Rolleiflex / 02", "alt": "Portrait beneath trees"}
  ]
}
```

Run `python tools/build_miwa_gallery.py --source /path/to/private/photos --output private/miwa --metadata /path/to/selection.json` and enter a **unique random access phrase of at least 20 characters** (or supply via `IKONTA_GALLERY_PASSWORD` environment variable). To change the password, re-encrypt all files by rebuilding and removing old encrypted files from the GitHub history if sensitive about historical access. Never put source photos, selection.json, password files or plaintext previews in GitHub.

Only commit encrypted `private/miwa/manifest.json` and `private/miwa/protected/*.bin`, along with the code. Keep the gallery unlinked from navigation. A public GitHub repository still exposes *encrypted bytes and the gallery URL*. Offline password guessing is possible if the phrase is weak; encryption does not provide per-user revocation or a guarantee against redistribution once decrypted.

## Umami Cloud – country reports

1. Create an Umami Cloud account; select the EU region if appropriate. Create a website named **Ikonta** with domain `ikonta.github.io`.
2. Copy the website **UUID (Website ID)** from its tracking code into the `WEBSITE_ID` constant in `assets/js/ikonta-analytics.js`.
3. Include `<script defer src="/assets/js/ikonta-analytics.js"></script>` on Ikonta pages (relative URLs are needed for local previews). The tracker is **disabled by default** without the Website ID and runs only on `ikonta.github.io`. It enables Do Not Track and excludes query strings.
4. Check Umami → Website reports → Country. Filter path `/private/miwa/` for the gallery; events `miwa_gallery_open`, `miwa_open`, `miwa_download` give aggregate interactions.
5. Add a transparent, brief privacy notice to Ikonta. Country is estimated from IP, so a Japanese visit is not proof of Miwa viewing the gallery.

Note: page-level analytics collects pageviews before password verification. Do not send passwords, names or image filenames in custom event data. Umami account credentials are never put on GitHub.
