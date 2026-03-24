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

### Design System (Current)
```
Background:   #0a0a0a
Card bg:      white/3 to white/6
Border:       white/8 to white/10
Text primary: white
Text muted:   white/45 to white/50
Text dim:     white/25 to white/35
Accent grad:  purple-600 → blue-600 (135deg)
Gradient text: #c084fc → #818cf8 → #60a5fa
Section pad:  py-32 (128px top/bottom)
Max width:    max-w-7xl mx-auto px-6
Border radius: rounded-2xl (cards), rounded-full (badges/buttons)
```

### Section Template
Every section follows this pattern:
```jsx
<section id="section-id" className="py-32 px-6 relative">
  {/* Optional background glow */}
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute ... rounded-full bg-purple-600/6 blur-[110px]" />
  </div>

  <div className="max-w-7xl mx-auto">
    {/* Centered header */}
    <div className="flex flex-col items-center text-center mb-16">
      <div className="inline-flex ... rounded-full border border-white/10 bg-white/5 text-white/50 text-xs mb-5">
        Badge Label
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
        Title <span className="gradient-text">highlight.</span>
      </h2>
      <p className="text-white/45 max-w-xl text-lg leading-relaxed">
        Description text.
      </p>
    </div>

    {/* Content grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {/* Cards */}
    </div>
  </div>
</section>
```

### Section Dividers
Between every section, add a thin gradient divider:
```jsx
<div className="max-w-7xl mx-auto px-6">
  <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
</div>
```

### Animation Pattern
```jsx
function Card({ data, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      ...
    </motion.div>
  )
}
```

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
