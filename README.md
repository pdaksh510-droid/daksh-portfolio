# Daksh Prajapati — Personal Portfolio

Personal portfolio website for **Daksh Prajapati**, second-year B.Tech Computer Science student at Mohan Lal Sukhadia University, Udaipur, exploring Artificial Intelligence, Data Science, frontend engineering, and creative technology.

## Tech Stack
- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** (interactive 3D tilt cards, scroll parallax, reduced-motion support)
- **Lucide React**
- **Firebase Hosting**

## Sections
1. **Hero** — Full name display (`DAKSH PRAJAPATI`), role identity, 3D orbital rings, interactive 3D portrait
2. **About** — Personal background, university details, and guiding mantra
3. **Education** — MLSU Udaipur, Class 12 PCM (`93.40%`), Semester I (`8.34`), Semester II (`8.00`)
4. **Expertise** — Honest categorization of hands-on skills, active learning areas, and core traits
5. **Selected Work** — Real GitHub repositories pulled from `pdaksh510-droid` (`UIwallpapers`, `sahkaar-seva`, `ADD-TO-CART`, `RESUME_BUILDER`) plus archive repos and curiosity empty-state filters
6. **Achievements & Certificates** — Smart India Hackathon (Qualifier), Google Cloud Community Hackathon / Cloud Community Days 2026, DevFest Udaipur (`26 December 2026`), and verified AWS Training & Certification PDFs
7. **Beyond The Screen** — Boxing, Karate, and Wushu editorial frames ready for personal training photos
8. **Contact** — Direct social links (GitHub, LinkedIn, Email) and validated contact form
9. **Footer** — Minimal editorial navigation and social footer

## Customization
All personal content and assets live outside presentation components:
- `src/data/personal.ts` — Identity, academics, social links, image paths
- `src/data/skills.ts` — Skill categories and stages
- `src/data/projects.ts` — GitHub projects and live demo links
- `src/data/achievements.ts` — Hackathons, events, AWS certificates, and martial arts photo slots
- `public/assets/images/` — Uploaded photographs
- `public/assets/certificates/` — Completion certificate PDFs

### Direct Contact Form Delivery (Optional)
Create a `.env` file and set:
```env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/yourFormId
```
Without `VITE_CONTACT_ENDPOINT`, the form validates inputs and opens a pre-filled `mailto:` draft to `pdaksh510@gmail.com`.

## Local Development & Build
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy to Firebase Hosting
```bash
npm run build
firebase deploy --only hosting
```
