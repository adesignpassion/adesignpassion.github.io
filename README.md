<p align="center">
  <img src="adp_banner.jpg" alt="A Design Passion Studio Banner" width="100%" />
</p>

<p align="center">
  <img src="adp_logo.png" alt="A Design Passion Logo" width="130" />
</p>

<h1 align="center">Gujarati Calendar 2027 — A Design Passion</h1>

<p align="center">
  <strong>Interactive 2027 Gujarati Calendar (Vikram Samvat 2083–2084) • Daily-Changing Android Live Wallpaper APK • Dark-Mode Widget • Windows &amp; Mac Desktop Widget • Printable 12-Page A4 PDF</strong>
</p>

<p align="center">
  <a href="./wallpaper.apk"><strong>⬇ Download Android APK (v1.0.7)</strong></a> &nbsp;•&nbsp;
  <a href="./A_Design_Passion_2027_Gujarati_Calendar.pdf"><strong>📄 Download 2027 PDF</strong></a> &nbsp;•&nbsp;
  <a href="https://www.instagram.com/a_design_passion00?avpt=MTcxMm53ZWw0azZ4Nw=="><strong>📸 Instagram</strong></a> &nbsp;•&nbsp;
  <a href="https://youtube.com/@adesignpassion?si=a4Z8tZIlJq4kICZo"><strong>▶ YouTube</strong></a> &nbsp;•&nbsp;
  <a href="https://whatsapp.com/channel/0029VbDodyC2Jl8EIYzMsW3E"><strong>💬 WhatsApp Channel</strong></a>
</p>

<p align="center">
  <sub>Android 8.0+ • Free Direct Download • 100% Offline &amp; Privacy-First • Zero Permissions • All Ages</sub>
</p>

---

## Brand Links, Logo, Banner & QR Codes

Follow **A Design Passion** for interior design walkthroughs, architectural layouts, festival decor ideas, and 2027 Gujarati Calendar updates:

<p align="center">
  <img src="adp_banner.jpg" alt="A Design Passion 16:9 Banner" width="720" />
</p>

| Brand Asset / Channel | Preview / QR Code | Link / Handle |
| :--- | :---: | :--- |
| **Official Logo** | <img src="adp_logo.png" alt="A Design Passion Logo" width="120" /> | **A Design Passion** |
| **Instagram** | <img src="qr_instagram.png" alt="Instagram QR Code" width="120" /> | [`@a_design_passion00`](https://www.instagram.com/a_design_passion00?avpt=MTcxMm53ZWw0azZ4Nw==) |
| **YouTube** | <img src="qr_youtube.png" alt="YouTube QR Code" width="120" /> | [`@adesignpassion`](https://youtube.com/@adesignpassion?si=a4Z8tZIlJq4kICZo) |
| **WhatsApp Channel** | <img src="qr_whatsapp.png" alt="WhatsApp Channel QR Code" width="120" /> | [A Design Passion Channel](https://whatsapp.com/channel/0029VbDodyC2Jl8EIYzMsW3E) |
| **Contact Email** | — | `nagori.ott01@gmail.com` |
| **Planned Website URL** | — | `https://adesignpassion.com/calendar2027/` |

---

## Website Design & Feature Blueprint

All features requested for the **Gujarati Calendar 2027** website and companion app are included below in exact section order:

### 1. Hero Section — Daily Live Wallpaper
- **Headline:** `"A Fresh Wallpaper, Every Single Day."`
- **Subheadline:** Explains that the custom Android live wallpaper automatically updates every day based on the current date — displaying the **Date, Month, Year, Gujarati Calendar Tithi, Vikram Samvat, A Design Passion promotion, and upcoming holidays**.
- **Primary CTA Button:** `Download APK` linking to `./wallpaper.apk` (with the `download` attribute so it works at both `/` and `/calendar2027/`).
- **Badge underneath:** `Android 8.0+ • Free Direct Download`
- **Smartphone Mockup Preview:** Sleek dark-mode phone frame next to the text previewing the live wallpaper with today's date overlaid (plus Previous / Today / Next Day preview controls).

### 2. "How to Install" Section (3-Step Guide)
Friendly, non-technical setup guide:
1. **Step 1:** Tap **"Download APK"** above and open the downloaded file from your notifications or My Files app.
2. **Step 2:** Allow **"Install unknown apps"** if prompted (and on **Samsung** phones, temporarily disable **Auto Blocker** in Security settings if needed).
3. **Step 3:** Open your phone's **Wallpaper settings** (or the Google Wallpapers app), select **Live Wallpapers**, and apply.

### 3. "Latest on Instagram" Section
- Centered heading: **"Latest on Instagram"** with a subtle subtext link to [`@a_design_passion00`](https://www.instagram.com/a_design_passion00?avpt=MTcxMm53ZWw0azZ4Nw==).
- Responsive container: **3×2 grid (6 posts) on desktop** and **2×3 grid on mobile**.
- Marked placeholder comment inside `index.html`:
  ```html
  <!-- [PASTE YOUR BEHOLD / ELFSIGHT EMBED CODE HERE] -->
  ```
- Includes clean styled fallback tiles until you paste your live Behold or Elfsight embed widget.

### 4. YouTube Video & Channel Showcase (Add Any Video)
To embed a featured **A Design Passion** YouTube video directly on the website (privacy-enhanced, no cookies until clicked):

```html
<!-- Featured YouTube Video Section -->
<section class="section" id="youtube-video" aria-labelledby="yt-heading">
  <div class="section-head">
    <span class="eyebrow">Featured Video</span>
    <h2 id="yt-heading">Watch on YouTube</h2>
    <p>
      Subscribe to
      <a href="https://youtube.com/@adesignpassion?si=a4Z8tZIlJq4kICZo" target="_blank" rel="noopener noreferrer">@adesignpassion</a>
      for interior design walkthroughs &amp; guides.
    </p>
  </div>
  <div class="glass-card" style="max-width: 820px; margin: 0 auto; padding: 12px;">
    <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 12px;">
      <iframe
        src="https://www.youtube-nocookie.com/embed/YOUR_VIDEO_ID"
        title="A Design Passion — YouTube Video"
        style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    </div>
  </div>
</section>
```

> **Note:** Replace `YOUR_VIDEO_ID` with the 11-character ID from your YouTube video URL (for example, from `https://www.youtube.com/watch?v=AbCdEfGhIjK`, use `AbCdEfGhIjK`).
> **Important CSP Update:** When adding YouTube or Behold/Elfsight embeds, add `frame-src https://www.youtube-nocookie.com;` (and the Instagram widget origin) to the `Content-Security-Policy` meta tag in `index.html` and in `_headers` / `vercel.json`.

### 5. Creator Brand Banner (Logo + Background Banner + Links + QR Codes)
- Uses the uploaded **16:9 studio banner** (`adp_banner.jpg`) as the dark-scrim background.
- Features the **square brand logo** (`adp_logo.png`) on the left, **A Design Passion** studio copy in the center, and **scannable QR codes** (`qr_instagram.png`, `qr_youtube.png`, and `qr_whatsapp.png`) plus direct Instagram, YouTube, WhatsApp Channel, and 12-page A4 PDF download buttons.

### 6. Full Interactive Gujarati Calendar 2027 & Side Menu
- **Side Menu Drawer:** `Full Calendar`, `Holidays 2027`, `Light Mode`, `Dark Mode`, `Desktop Widget`, and `Privacy Policy`.
- **Interactive Month Grid (Jan–Dec 2027):** Complete Gregorian + Gujarati Amanta Vikram Samvat 2083–2084 tithis (calculated at Ahmedabad sunrise IST), Poonam (`○`), Amas (`●`), Ekadashi (`◆`), Gujarat GAD public holidays, national holidays, and optional observances.
- **Click-to-Enlarge Date Details:** Clicking any date opens a clean modal with large date number, Gujarati month & tithi, Vikram Samvat year, sunrise time (IST), and holiday details.
- **Holidays Tab:** Filterable full-year list (`All`, `Public`, `Gujarat`, `Optional`).
- **Windows PC & Mac Desktop Widget:** [`desktop-widget.html`](desktop-widget.html) — installable dark-mode PWA widget showing today's date, Gujarati tithi, Vikram Samvat, and next holiday.
- **Printable Calendar PDF:** [`A_Design_Passion_2027_Gujarati_Calendar.pdf`](A_Design_Passion_2027_Gujarati_Calendar.pdf) (12-page print-ready A4 calendar with logo, banner, and scannable QR codes on every page).

### 7. Aesthetic, Privacy & Security
- **Dark-Mode Default:** Sleek dark glassmorphism cards, smooth hover animations, high-contrast typography, plus a working **Light / Dark Mode toggle**.
- **Privacy & Security Hardened:** Strict `Content-Security-Policy` headers (`index.html`, `_headers`, `vercel.json`), `rel="noopener noreferrer"` on external links, `referrer="strict-origin-when-cross-origin"`, zero tracking scripts, zero cookies, dedicated [`privacy.html`](privacy.html), and HTTPS-ready static deployment.

### 8. Minimalist Footer
- Simple copyright text (`© 2027 A Design Passion`), contact email (`nagori.ott01@gmail.com`), secondary **"Download APK"** link, iOS Widget & App link, Privacy Policy link, YouTube link, WhatsApp Channel link, and Instagram icon link.

---

## Uploading & Hosting the Android APK on the Website

Current verified release bundled in this repository:

| Field | Value |
| :--- | :--- |
| **App Label** | A Design Passion - Calendar 2027 |
| **Package ID** | `com.adesignpassion.gujaraticalendar2027` |
| **File Name** | `wallpaper.apk` (placed in the website root) |
| **Version** | `1.0.7` (`versionCode=8`) |
| **File Size** | `615 KB` (under GitHub's 100 MB file limit) |
| **Android Support** | Android 8.0+ (`minSdk 26`, `targetSdk 35`) |
| **Permissions** | **0 permissions** (no internet, location, storage, or tracking) |
| **Signature** | APK Signature Scheme v2 & v3 verified |
| **SHA-256** | `5318411e3ecab5ed1b8e5560b1a5a81677db3c409a6403464ea66bd8cc64e99a` |

### How to Upload / Replace `wallpaper.apk` on GitHub
1. **Option A — Direct Upload (Recommended for files under 25 MB via browser):**
   - Open your GitHub repository → click **Add file → Upload files**.
   - Drag **`wallpaper.apk`** into the **root folder** (right next to `index.html`).
   - Scroll down, enter a commit message like `Upload Gujarati Calendar 2027 APK v1.0.7`, and click **Commit changes**.
   - Both download buttons (`href="./wallpaper.apk" download="wallpaper.apk"`) will immediately serve the uploaded APK!

2. **Option B — Using Git CLI (Recommended for updates):**
   ```bash
   cp /path/to/new/Gujarati_Calendar_2027.apk ./wallpaper.apk
   git add wallpaper.apk
   git commit -m "Update wallpaper.apk to vX.Y.Z"
   git push origin main
   ```

3. **Option C — GitHub Releases (Optional backup mirror for version history):**
   - Go to **Releases → Draft a new release** on GitHub.
   - Create tag `v1.0.7`, attach `wallpaper.apk`, paste the SHA-256 checksum in the release notes, and publish.
   - You can link directly to `https://github.com/<USERNAME>/<REPO>/releases/latest/download/wallpaper.apk`.

### HTML Snippet for the APK Download Button
```html
<a href="./wallpaper.apk" download="wallpaper.apk" class="btn-primary">
  ⬇ Download APK
</a>
<p class="download-badge">Android 8.0+ • Free Direct Download</p>
```

> **Security Tip:** Always publish the SHA-256 checksum beside your APK release so users can verify the file wasn't altered, and never upload your private signing keystore (`.jks`) or keystore passwords to GitHub.

---

## Companion Android App Features (Included in `wallpaper.apk` v1.0.7)
- **Full Interactive Gujarati Calendar 2027** with click-to-enlarge date popup.
- **Side Menu:** Full Calendar, Holidays 2027, Light Mode, Dark Mode, Set Daily Live Wallpaper, About & Privacy, plus **Instagram (`@a_design_passion00`)**, **YouTube (`@adesignpassion`)**, and **WhatsApp Channel** quick links & offline QR codes.
- **Dark-Mode Home Screen Widget** showing today's date, Gujarati tithi, Vikram Samvat, and next holiday.
- **Daily-Changing Live Wallpaper** showing Date, Month, Year, Gujarati Tithi, A Design Passion promotion, and upcoming holidays.
- **Edge-to-Edge Safe:** Properly respects the notification/status bar and navigation bar (`WindowInsets`) across Android 8–16.
- **Optimized & Crash-Safe:** All brand images stored in `res/drawable-nodpi/` to prevent upscaling/OOM crashes, PNG social icons for OEM compatibility, and safe fallback error display.

---

## Repository File Structure

```text
calendar2027/
├── .nojekyll                         # Tells GitHub Pages to serve raw files cleanly
├── README.md                         # This documentation file
├── UPLOAD_GUIDE.md                   # Step-by-step GitHub Pages & custom domain guide
├── index.html                        # Main landing page + interactive calendar
├── styles.css                        # Dark glassmorphism + light mode theme styles
├── app.js                            # Calendar logic, modal popup, holiday filter, mockup preview
├── desktop-widget.html               # Installable Windows PC / Mac desktop widget (PWA)
├── desktop-widget.js                 # Desktop widget live date/tithi logic
├── privacy.html                      # Privacy Policy & APK security details
├── manifest.json                     # PWA manifest (install as desktop/mobile app)
├── sw.js                             # Offline-ready service worker (relative paths)
├── _headers                          # Security headers for Cloudflare Pages / Netlify
├── vercel.json                       # Security headers & APK download headers for Vercel
├── wallpaper.apk                     # Signed Android APK v1.0.7 (615 KB, 0 permissions)
├── ADP_Calendar_2027_iOS_Widget_Scriptable.js   # Instant dark-mode iOS widget (Small/Medium/Large, offline)
├── ADP_Calendar_2027_iOS_Xcode.zip   # Complete native SwiftUI iOS App + WidgetKit Xcode project
├── A_Design_Passion_2027_Gujarati_Calendar.pdf   # 12-page print-ready A4 PDF
├── adp_banner.jpg                    # 16:9 A Design Passion background banner
├── adp_logo.png                      # Official square brand logo
├── apple-touch-icon.png              # iOS/macOS home-screen icon
├── calendar_2027.json                # 365-day panchang & 72 Gujarat/national holidays
├── icon-192.png                      # PWA icon (192x192)
├── icon-512.png                      # PWA icon (512x512)
├── qr_instagram.png                  # Scannable Instagram QR code
├── qr_youtube.png                    # Scannable YouTube QR code
└── qr_whatsapp.png                   # Scannable WhatsApp Channel QR code
```

---

## iPhone & iPad (iOS) Support
- **Instant Home Screen App (PWA):** Open `https://adesignpassion.github.io/` in Safari → **Share → Add to Home Screen**.
- **Dark-Mode iOS Widget (Scriptable):** [ADP_Calendar_2027_iOS_Widget_Scriptable.js](./ADP_Calendar_2027_iOS_Widget_Scriptable.js) — `Small`, `Medium`, and `Large` offline widget with midnight auto-refresh (uses free **Scriptable** app from the App Store).
- **Native SwiftUI App + WidgetKit Project:** [ADP_Calendar_2027_iOS_Xcode.zip](./ADP_Calendar_2027_iOS_Xcode.zip) — ready for Xcode on macOS or GitHub Actions `macos-15`.

---

## Developer, Store Listing & Contact
- **Developer Name:** A Design Passion
- **Contact Email:** `nagori.ott01@gmail.com`
- **Age Rating:** All Ages (Everyone — no restrictions)
- **Privacy Policy:** [`privacy.html`](privacy.html)
- **License / Copyright:** © 2027 A Design Passion. All rights reserved.
