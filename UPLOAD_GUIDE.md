# Step-by-Step GitHub Upload & Setup Guide

Follow this quick checklist to publish your **Gujarati Calendar 2027** website and **Android APK** on GitHub with a free live HTTPS link.

---

## 1. Create a New Repository on GitHub
1. Sign in to [GitHub](https://github.com/) (account: `harshalnagori25-10`).
2. Click the **`+`** icon (top-right) → **New repository**.
3. Set:
   - **Repository name:** `calendar2027`
   - **Visibility:** **Public** *(required for free GitHub Pages)*
   - Leave *"Add a README file"* **unchecked** (you will upload the included `README.md`).
4. Click **Create repository**.

---

## 2. Upload All Website Files (Including `wallpaper.apk`)
1. On your new empty repository page, click **uploading an existing file**.
2. Upload **everything inside your `website/` folder** (keep `assets/` as a subfolder!):
   - `index.html`, `styles.css`, `app.js`
   - `desktop-widget.html`, `desktop-widget.js`
   - `privacy.html`, `manifest.json`, `sw.js`
   - `_headers`, `vercel.json`, `.nojekyll`
   - **`wallpaper.apk`** (v1.0.4 — `607 KB`, SHA-256: `36b85b1f50d48fb88cd847818f390a3f794ca5bdcdc959a877615236caeea619`)
   - `README.md`, `UPLOAD_GUIDE.md`
   - **`assets/` folder** (`adp_banner.jpg`, `adp_logo.png`, `qr_instagram.png`, `qr_youtube.png`, `calendar_2027.json`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `A_Design_Passion_2027_Gujarati_Calendar.pdf`)
3. Scroll down, write commit message: `Initial launch — Gujarati Calendar 2027 & APK v1.0.4`, and click **Commit changes**.

> **Tip:** If dragging a folder doesn't preserve `assets/` in your browser, first upload the root files, then click **Add file → Create new file**, type `assets/.gitkeep`, commit, open `assets/`, and upload all files inside `assets/`. Or use Git CLI below:
> ```bash
> git init -b main
> git add -A
> git commit -m "Initial launch — Gujarati Calendar 2027 & APK v1.0.4"
> git remote add origin https://github.com/harshalnagori25-10/calendar2027.git
> git push -u origin main
> ```

---

## 3. Turn On Free GitHub Pages (Instant HTTPS Link)
1. Inside your repository, go to **Settings → Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select Branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1–2 minutes and refresh. Your free live HTTPS website will be active at:
   - **`https://harshalnagori25-10.github.io/calendar2027/`**
   - Direct APK download link: **`https://harshalnagori25-10.github.io/calendar2027/wallpaper.apk`**

---

## 4. Add Your Live Instagram Feed & YouTube Video
1. **Instagram Grid (Behold / Elfsight):**
   - Create a free 3×2 grid widget at Behold.so or Elfsight.com connected to `@a_design_passion00`.
   - Open `index.html`, find `[PASTE YOUR BEHOLD / ELFSIGHT EMBED CODE HERE]`, and replace the fallback tiles inside `#ig-embed-container` with your widget snippet.
2. **YouTube Video Embed:**
   - Copy the YouTube iframe snippet from `README.md` (Section 4) and replace `YOUR_VIDEO_ID` with your video's ID.
3. **Update `Content-Security-Policy` (so browsers allow the embeds):**
   - In `index.html` (line 7), `_headers`, and `vercel.json`, add:
     - `frame-src https://www.youtube-nocookie.com;` (for YouTube)
     - The script/frame/connect domains listed by Behold or Elfsight (if used).

---

## 5. Update `wallpaper.apk` Later
1. Open the repo on GitHub → click **`wallpaper.apk`** → delete or click **Add file → Upload files** to overwrite it with the new APK (keep the exact filename `wallpaper.apk`!).
2. Update the version & SHA-256 table in `README.md` and `privacy.html`.
3. Never upload your private `.jks` signing keystore or password to a public GitHub repo.

---

## 6. Connect Your Custom Domain Later (`adesignpassion.com/calendar2027`)
- Once you register `adesignpassion.com` (for example on Cloudflare Registrar, Namecheap, or GoDaddy):
  - **Path `https://adesignpassion.com/calendar2027/`:** Host your main `adesignpassion.com` site and place these website files inside a `calendar2027/` folder (all links are already relative `./`, so everything works without edits!).
  - **Or Subdomain `https://calendar2027.adesignpassion.com/`:** Add a DNS `CNAME` record pointing `calendar2027` to `harshalnagori25-10.github.io`, then enter `calendar2027.adesignpassion.com` in **GitHub Settings → Pages → Custom domain** and enable **Enforce HTTPS**.
