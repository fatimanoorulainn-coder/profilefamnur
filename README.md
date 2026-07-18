# Portfolio Website — Next.js 14 + Tailwind CSS

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + custom CSS variables
- **Icons:** Lucide React + custom SVG brand icons
- **Fonts:** Space Grotesk, Inter, JetBrains Mono (Google Fonts)

## File Structure
```
portfolio/
├── app/
│   ├── globals.css        ← Design tokens, animations, field styles
│   ├── layout.tsx         ← Root layout + metadata
│   └── page.tsx           ← Home page (assembles all sections)
├── components/
│   ├── Navbar.tsx         ← Sticky nav with mobile menu
│   ├── Hero.tsx           ← Typing animation, CTA, code block
│   ├── About.tsx          ← Bio, avatar, highlight cards
│   ├── Skills.tsx         ← Progress bars by category
│   ├── Projects.tsx       ← 3 project cards with links
│   ├── Experience.tsx     ← Timeline (work + education)
│   ├── Contact.tsx        ← Form with full client-side validation
│   ├── Footer.tsx         ← Social links + copyright
│   └── SocialIcons.tsx    ← SVG brand icons
└── tailwind.config.ts
```

## Customisation Checklist
- [ ] Replace "Alex Carter" with your name in all components
- [ ] Update bio text in About.tsx
- [ ] Replace project data in Projects.tsx
- [ ] Update experience/education in Experience.tsx
- [ ] Update social links in Hero.tsx and Footer.tsx
- [ ] Update email in Contact.tsx info section
- [ ] Add /public/resume.pdf for the CV download link

## Next Steps (Task 4)
Connect the contact form to `/api/contact` route → Supabase via Prisma.
In Contact.tsx, replace the `setTimeout` simulation with a real fetch call.
