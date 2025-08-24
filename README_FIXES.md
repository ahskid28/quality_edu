
# Student Hub — Fixed & Enhanced

## What was fixed

- **Colors not appearing**: ensured CSS paths are correct and added robust base styles with CSS variables.
- **Per-page JS**: pages now load their correct JS files (`index.js`, `about.js`, etc.) instead of a generic or missing script.
- **Dark mode**: toggle button in the header (top-right). Preference is saved.

## New features

- **Resources search** (Wikipedia, Open Library, Free Dictionary).
- **Study Buddy LLM** with pluggable provider (mock/OpenAI/HuggingFace).
- **Free Education hub** with curated OER links.
- **UI polish**: cards, buttons, spacing, shadows, better container, accessibility improvements.

## Deploy path notes (important for CSS/colors)

If you saw no colors before, it’s usually because `../css/style.css` couldn’t be loaded depending on where your pages are hosted.

**Options to ensure CSS loads:**
1. Serve the site so that `/education-website/pages/index.html` is accessed with the directory structure intact.
2. Or make links root-relative by changing `<link href="../css/style.css">` to `<link href="/css/style.css">` *if* your web root is `education-website/`.
3. Or add `<base href="/education-website/">` inside `<head>` on all pages.

## LLM Setup

Edit `js/index.js`:
```
let STUDY_LLM_PROVIDER = "mock"; // change to "openai" or "hf"
localStorage.OPENAI_KEY = "sk-..." // set in browser console
localStorage.HF_KEY = "hf_..."     // set in browser console
```

Open the home page, pick a prompt from the dropdown, and click **Ask Buddy**.

## Local testing

Use a simple server at the `education-website/` folder:
```
python3 -m http.server 8080
# then visit: http://localhost:8080/pages/index.html
```

