

## Plan: Add "My Services" Section Above Testimonials

Based on the reference image, a new **ServicesSection** component will be created and placed between SkillsSection and TestimonialsSection.

### Layout (from reference image)

The section has two main areas:

```text
┌─────────────────────────────────────────────────┐
│  MY SERVICES (label)                            │
│  Unmatched Services for        [Start a Project]│
│  Your Needs (heading)                           │
│                                                 │
│  ┌──────────────┐   01 — User Experience (UX)   │
│  │              │       Design                  │
│  │   Designer   │   02 — User Interface (UI)    │
│  │   Workspace  │       Design                  │
│  │   Image      │   03 — Website Design Using   │
│  │              │       Wix Studio              │
│  └──────────────┘   04 — Prototyping & UX       │
│                         Testing                 │
│                     05 — AI-Assisted Design +   │
│                         Tools                   │
└─────────────────────────────────────────────────┘
```

### Services Data

1. **User Experience (UX) Design** — Crafting intuitive, user-first flows that make interactions feel natural and delightful.
2. **User Interface (UI) Design** — Clean, modern visuals that leave a lasting impression — optimized for web and mobile.
3. **Website Design Using Wix Studio** — Custom, responsive websites built on Wix Studio with attention to UX fundamentals.
4. **Prototyping & UX Testing** — Figma and Canva prototypes to validate ideas and shape final design decisions.
5. **AI-Assisted Design + Tools** — Leveraging Gemini AI Studio for smarter ideation and rapid UX iteration.

### Files to Change

1. **Create `src/components/ServicesSection.tsx`** — New component with:
   - Left side: workspace image (the uploaded image, copied to `src/assets/services-workspace.png`)
   - Right side: numbered list of services with titles and descriptions
   - Top: heading with "MY SERVICES" label and "Start a Project" button (links to `#contact`)
   - Styling consistent with existing sections (section-padding, same fonts, colors)

2. **Edit `src/pages/Index.tsx`** — Import and add `<ServicesSection />` between `<SkillsSection />` and `<TestimonialsSection />`

3. **Copy uploaded image** — `user-uploads://image.png` to `src/assets/services-workspace.png` for the left-side workspace photo

### Technical Details

- The image from the reference will be used as the workspace photo on the left
- "Start a Project" button will link to `#contact` section
- Each service item will show: number, em-dash, bold title, and description text below
- Responsive: stacks vertically on mobile (image on top, services list below)
- Uses existing design tokens (accent color, font-serif for headings, muted-foreground for descriptions)

