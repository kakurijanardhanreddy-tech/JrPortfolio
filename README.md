# Kakuri Janardhan Reddy — Portfolio

Responsive portfolio built with Next.js, TypeScript, Tailwind CSS and Motion.

## ✏️ How to change your website any time

**Everything you will ever want to change is in ONE file:**

```
src/content/site.ts
```

Open it in any editor (even Notepad), change the text between the quotes, save. It is divided into numbered, commented sections:

| Section | What it controls |
|---|---|
| 1. PROFILE | Name, email, phone, location, logo text |
| 2. SOCIAL | LinkedIn, **GitHub (add yours — the icon appears automatically)**, résumé file |
| 3. HERO | Top headline, rotating words, intro text, the 4 numbers |
| 4. ABOUT | About paragraphs |
| 5. PROJECTS | Add / edit / remove projects (optional Live + Source buttons) |
| 6. EXPERIENCE | Internships / jobs |
| 7. EDUCATION | Degrees and marks |
| 8. SKILLS | Skill groups and items |
| 9. CERTIFICATIONS | Certificates |
| 10. TECH_STRIP | Scrolling logos strip |

- **Add something:** copy an existing `{ ... }` block, paste it right below, change the text.
- **Remove something:** delete that whole `{ ... }` block.
- **New résumé:** replace `public/Kakuri_Janardhan_Reddy_Resume.pdf` with your new PDF (same name).
- Section titles / button labels: `src/shared/i18n/en.ts`.
- Colours: top of `src/app/globals.css` (`--accent`).

## ▶️ See your changes on your computer

```bash
npm install      # first time only
npm run dev      # open http://localhost:3000 — updates as you save
```

## 🌐 Put it online (and update it later)

**Easiest — Vercel (free):**
1. Upload this project to a GitHub repository.
2. On vercel.com → *Add New Project* → import the repo → Deploy.
3. From then on, every time you edit `src/content/site.ts` (you can even do it on github.com by clicking the pencil ✏️ icon, from your phone too) and save/commit, the live site **updates automatically in about a minute**.

Set `NEXT_PUBLIC_SITE_URL` (Vercel → Settings → Environment Variables) to your live address for better SEO.

**GitHub Pages:** push to `main`; the included workflow builds and publishes. Settings → Pages → Source: *GitHub Actions*.

**Any other host:** run `npm run build` and upload the `out` folder.

## 📬 Contact form
The form uses [FormSubmit](https://formsubmit.co). The first message sends you an activation email — click it once and later messages arrive in your inbox.

---

## What's new in this version
- Opening screen: JR logo draws itself, then the curtain lifts.
- Hero: animated name (blur → focus-bracket hops word by word → frames full name).
- JR logo in the top-left of the navbar.
- JR favicon (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`).
- Edit the name lines in `src/content/site.ts` → `HERO.nameLines`.
