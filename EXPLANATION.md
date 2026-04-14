# Portfolio — Code Explanation

A plain-English breakdown of every file in this project.
Use this to explain the code to anyone — interviewers, friends, or yourself.

---

## Project Overview

This is a personal portfolio website built with:
- **Next.js 14** — React framework with App Router
- **Tailwind CSS** — utility-first CSS library for styling
- **Framer Motion** — animation library for React

---

## File Structure

```
portfolio/
├── app/
│   ├── globals.css       ← global styles (fonts, colours, reusable classes)
│   ├── layout.jsx        ← root HTML shell (wraps every page)
│   └── page.jsx          ← the actual homepage
│
├── components/
│   ├── Navbar.jsx        ← top navigation bar
│   ├── Hero.jsx          ← first thing visitor sees (big name + buttons)
│   ├── About.jsx         ← short bio and stats
│   ← Skills.jsx         ← tech stack displayed as pill tags
│   ├── Projects.jsx      ← grid of project cards
│   ├── ProjectCard.jsx   ← individual project card with 3D tilt
│   ├── Achievements.jsx  ← timeline of notable achievements
│   └── Contact.jsx       ← contact form + social links
│
├── package.json          ← lists all npm packages the project needs
├── next.config.js        ← Next.js configuration (minimal, default)
├── tailwind.config.js    ← tells Tailwind which files to scan for classes
└── postcss.config.js     ← required by Tailwind to process CSS
```

---

## File-by-file Explanation

---

### `package.json`

Lists what the project depends on.
- `next`, `react`, `react-dom` — core framework
- `framer-motion` — for animations
- `tailwindcss`, `autoprefixer`, `postcss` — for CSS processing

When someone clones the repo, they run `npm install` and this file tells npm exactly what to download.

---

### `tailwind.config.js`

Tailwind needs to know which files it should scan for class names.
The `content` array points it to the `app/` and `components/` folders.
We also add a custom font family (`Inter` for body text, `JetBrains Mono` for code-style text) and two custom colour names (`dark`, `surface`).

---

### `postcss.config.js`

A tiny config file that wires Tailwind and autoprefixer into the CSS build pipeline.
You almost never change this file — it just needs to exist.

---

### `next.config.js`

Next.js config. Currently empty (default settings).
This is where you'd enable things like image domains or environment variables in a larger app.

---

### `app/layout.jsx`

This is the **root layout** — every page on the site is wrapped inside it.
It imports `globals.css` so styles apply globally.
The `metadata` export sets the browser tab title and the description (used by search engines / link previews).

Think of it like the HTML `<head>` and the outer `<body>` wrapper.

---

### `app/globals.css`

Global stylesheet.

Key things defined here:
| Class / rule | What it does |
|---|---|
| `@import` Google Fonts | loads Inter + JetBrains Mono fonts |
| `*` reset | removes default browser margin/padding |
| `body` | sets dark background and base text colour |
| `::-webkit-scrollbar` | custom thin scrollbar (dark + blue) |
| `.glass-card` | semi-transparent card with blur + border |
| `.gradient-text` | blue-to-purple gradient on text |
| `.section-wrapper` | centred, max-width container with padding |

---

### `app/page.jsx`

The homepage. Imports all the section components and renders them in order.

Also renders two fixed `<div>` elements behind everything — these are the soft glow blobs visible in the background. They use inline styles with `filter: blur()` to create a soft light effect without any extra library.

The `"use client"` directive at the top marks this as a client-side component so React hooks and browser APIs work inside it.

---

### `components/Navbar.jsx`

The sticky top navigation bar.

**What it does:**
- On mount, attaches a `scroll` event listener
- As the user scrolls, it checks which section they're on and highlights the matching nav link
- When the user scrolls past 30px, adds a blurred dark background to the bar so it doesn't blend into content
- On mobile, shows a hamburger button that opens a dropdown menu
- Clicking any link smoothly scrolls to that section using `scrollIntoView`

**Key libraries used:**
- `useState` — to track whether scrolled, menu open, active section
- `useEffect` — to attach/remove the scroll listener
- `motion.header` from Framer Motion — slides the nav down from above on page load
- `AnimatePresence` — animates the mobile menu in and out

---

### `components/Hero.jsx`

The full-screen landing section. First thing the visitor sees.

**Broken into two parts:**

#### `ParticleBg` (inside Hero.jsx)
A `<canvas>` element that draws 60 small dots.
- Each dot has a random starting position, speed, colour (blue or purple), and opacity
- Every frame, each dot moves slightly and bounces off the edges
- If two dots are within 130px of each other, a faint line is drawn between them
- `requestAnimationFrame` runs the drawing loop at 60fps
- On component unmount, the loop is cancelled and the resize listener is removed

This creates the "neural network" particle effect in the background.

#### Main content
- Framer Motion `initial` → `animate` on each element so they fade and slide up one by one, staggered with `delay`
- Two buttons: "View My Work" scrolls to the projects section, "Contact Me" scrolls to contact
- A subtle animated scroll indicator at the bottom (a line that pulses downward)

---

### `components/About.jsx`

Two-column layout.

**Left column:**
- Heading + 3 paragraphs of bio text
- "Get in touch" link that scrolls to the contact section

**Right column:**
- A small card showing name, title, and a green "Open to work" dot
- A 2×2 grid of stat cards (projects, tech count, ML models, domain)
- Each stat card lifts upward on hover using `whileHover={{ y: -3 }}`

**Animation:** uses `useInView` to detect when the section enters the viewport. When it does, elements animate in. `once: true` means the animation only plays once — it won't re-trigger if you scroll up and back down.

---

### `components/Skills.jsx`

Displays 4 skill categories in a grid.

Each category has:
- A `title` (Frontend, Backend, AI/ML, Tools)
- A list of `skills`
- An `accent` colour used for the left border stripe and hover glow

**How the colour stripe works:** Instead of an emoji icon, each card has a `<div>` that is 4px wide and 24px tall with a background colour matching the category's accent. This gives each card a distinct visual identity without being decorative for decoration's sake.

Each skill is rendered as a `<motion.span>` pill that scales up slightly on hover.

Cards use `whileHover` with a `boxShadow` matching the category's accent at low opacity — so the Backend card glows purple and the Frontend card glows blue.

---

### `components/ProjectCard.jsx`

A single project card with a **3D tilt effect** on mouse movement.

**How the tilt works:**
1. `onMouseMove` fires every time the cursor moves over the card
2. We calculate how far the cursor is from the card's centre using `getBoundingClientRect()`
3. We convert that into `rotateX` and `rotateY` values (max 8 degrees each)
4. These are applied as Framer Motion style properties
5. `onMouseLeave` resets both to 0, and Framer Motion smoothly transitions back

**Card content:**
- Project number (in mono font) + title
- GitHub icon link + external link icon (using inline SVG, no icon library needed)
- Description paragraph
- Tech tags styled as blue pills

---

### `components/Projects.jsx`

Imports `ProjectCard` and renders the 4 projects defined in a `projects` array.

The project data is kept here (title, description, tech list, github/demo links).
Keeping the data in the same file as the layout means you can update project info quickly without hunting through multiple files.

Uses `useInView` and passes `isInView` down to each `ProjectCard` so the cards animate in only when the section is on screen.

---

### `components/Achievements.jsx`

A vertical timeline layout.

Each achievement has: `year`, `title`, `description`.

**Timeline visual:**
- A vertical `<div>` of width 1px on the left acts as the timeline line
- Each item has a dot (small circle with a blue inner dot) positioned on that line
- The actual content is in a card to the right of the dot

Cards slide in from the left with a staggered `delay` based on their index in the array.

---

### `components/Contact.jsx`

Two-column layout: social links on the left, contact form on the right.

**Social links:**
- GitHub, LinkedIn, Email — each is an anchor tag with an SVG icon
- On hover: slides 5px to the right (`whileHover={{ x: 5 }}`) and the border lightens

**Contact form:**
- Three fields: Name, Email, Message
- `onSubmit` is handled locally — sets `sent` to `true` and shows a success message
- In a real deployment, you'd replace the `handleSubmit` function with a call to a form backend like Formspree or EmailJS
- The submit button has a blue glow on hover and presses in on click

**Footer:** a one-line copyright at the very bottom of the page in monospace font.

---

## How Animations Work (General Pattern)

Every section follows this pattern:

```jsx
const ref = useRef(null);
const visible = useInView(ref, { once: true, margin: "-80px" });

<section ref={ref}>
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={visible ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.5 }}
  >
    content
  </motion.div>
</section>
```

- `useRef` attaches to the section element
- `useInView` watches if that element is visible in the browser window
- `margin: "-80px"` means the animation triggers 80px before the element actually hits the edge — so it starts slightly before you reach it
- `once: true` means it only animates once per page load

---

## How to Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

---

## What You'd Change to Personalise Further

| What | Where |
|---|---|
| Your real project links | `components/Projects.jsx` → `github` and `demo` fields |
| Your email | `components/Contact.jsx` → `socials` array + form `handleSubmit` |
| Your social handles | `components/Contact.jsx` → `socials` array |
| Stats numbers | `components/About.jsx` → `stats` array |
| Achievements content | `components/Achievements.jsx` → `achievements` array |
| Resume PDF | `components/Navbar.jsx` → `href="#"` on the Resume link |
