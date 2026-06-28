# RightClick Agency Website – Claude Instructions

## Project Context

This is the **RightClick** agency website — an AI Automation & Web Development agency.
Built with: **React + Vite + Tailwind CSS v4 + Framer Motion + Lucide React**. No backend.

**Agency services:**
- Web Development: E-Commerce, Real Estate, Restaurant, Plumber/Trades, Photography, Dental & Medical, Corporate, Creative Portfolio, and any industry
- AI Automation: Chatbots, Workflow Automation, Cold Outreach, Data & Reporting, Lead Scoring, Custom AI Systems

---

## Design Recreation Workflow

When the user provides a **screenshot of a reference website** and wants a similar design:

### Step 1 — Analyze the Reference
Read the screenshot carefully. Extract:
- Overall layout structure (sections, grid, spacing)
- Color palette (background, text, accent colors — note exact hex if visible)
- Typography (font sizes, weights, hierarchy)
- Component patterns (cards, buttons, badges, dividers)
- Animations or effects mentioned or visible
- Navigation and footer patterns

### Step 2 — Map Content to RightClick
Replace all reference content with RightClick content:
- Agency name: **RightClick**
- Tagline ideas: *"We Build Websites That Actually Work."* / *"AI Automation & Web Development Agency"*
- Services: use the service list above
- CTA: **"Get a Free Audit"** (primary) and **"View Services"** (secondary)
- Contact: email `hello@rightclick.ai`, response within 24 hours
- Keep any stats, testimonials, or case study sections — fill with placeholder RightClick data

### Step 3 — Build the Component
- Create or update React components in `src/components/`
- Use **Tailwind CSS v4** utility classes (no `tailwind.config.js` needed — `@tailwindcss/vite` handles it)
- Use **Framer Motion** for animations (`motion.div`, `useInView`, `AnimatePresence`)
- Use **Lucide React** for icons
- Never call React hooks (`useRef`, `useInView`, etc.) inside `.map()` — always extract to a named sub-component

### Step 4 — Visual Comparison
After building, run `npm run build` to verify zero errors.
Then compare your implementation against the reference screenshot:
- Spacing and padding (section gaps, card padding)
- Font sizes and weights
- Colors and gradients
- Border radii, shadows, glow effects
- Alignment (centered vs left-aligned headers)
- Card grid columns at different breakpoints

### Step 5 — Fix & Iterate
Fix every mismatch. Re-check. Do **at least 2 comparison passes** before considering done.
Only stop when visually matching the reference or the user says so.

---

## Code Rules

### Structure
- All components live in `src/components/`
- `App.jsx` imports and stacks components top-to-bottom
- Each major section is its own component file

### Tailwind v4 Notes
- Import in CSS: `@import "tailwindcss";` (no `@tailwind base/components/utilities`)
- Plugin in vite.config.js: `import tailwindcss from '@tailwindcss/vite'`
- Arbitrary values work: `bg-[#0a0a0a]`, `text-white/45`, `w-[600px]`
- No separate `tailwind.config.js` needed





---

## Do Not
- Do NOT add features or sections not present in the reference or requested by the user
- Do NOT call hooks inside `.map()` — always extract to a named component
- Do NOT use `tailwind.config.js` — this project uses Tailwind v4 with `@tailwindcss/vite`
- Do NOT create a backend — this is a pure frontend project
- Do NOT use `@tailwind base/components/utilities` — use `@import "tailwindcss"` instead
- Do NOT change the agency name, services, or CTA text without being asked

## Dev Commands
```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Build for production — must pass with 0 errors
npm run preview  # Preview production build
```
When comparing screenshots, be specific about what's wrong (e.g., "heading is 32px but reference shows ~24px", "gap between cards is 16px but should be 24px")