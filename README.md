# Frontend Mentor - Intro section with dropdown navigation solution

**English** | [Español](./README.es.md)

This is my solution to the [Intro section with dropdown navigation challenge on Frontend Mentor](https://www.frontendmentor.io/challenges). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

![Design preview for the Intro section with dropdown navigation coding challenge](public/images/preview.jpg)

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Features](#features)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Project structure](#project-structure)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Getting started](#getting-started)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the relevant dropdown menus on desktop and mobile when interacting with the navigation links
- View the optimal layout for the content depending on their device's screen size
- See hover states for all interactive elements on the page

### Features

- **Responsive hero layout:** a single semantic markup that stacks the illustration on top of the text on mobile and places the text on the left on desktop.
- **Desktop navigation:** floating dropdowns for *Features* and *Company*, aligned to match the design. Only one dropdown is open at a time, and it closes on outside click, on `Escape`, or when a link is selected.
- **Mobile menu:** slide-in side panel with a dimmed overlay, accordion submenus, and body scroll lock while it is open. It closes automatically if the viewport grows to desktop size.
- **Hover and cursor states** on every interactive element.
- **Accessible by default:** `aria-expanded` and `aria-controls` on every toggle, a labelled `nav`, a `picture` element that swaps the hero image per breakpoint, and hidden panels removed from the tab order.

### Links

- Solution URL: [https://github.com/coronelhernan/frontend-mentor-intro-section-with-dropdown-navigation](https://github.com/coronelhernan/frontend-mentor-intro-section-dropdown-navigation)
- Live Site URL: [https://intro-section-dropdown-navigation-xi.vercel.app/](https://intro-section-dropdown-navigation-xi.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- [React 19](https://react.dev/) - JS library
- [Vite](https://vite.dev/) - Build tool and dev server
- [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework, configured with `@theme` design tokens
- Mobile-first workflow
- Flexbox
- [pnpm](https://pnpm.io/) - Package manager
- Deployed on [Vercel](https://vercel.com/)

### Project structure

```text
src/
├── components/
│   ├── Layout.jsx      # Page shell: header + main
│   ├── Header.jsx      # Logo + navbar
│   ├── Navbar.jsx      # Mobile toggle, state and side effects
│   ├── Menu.jsx        # Mobile side panel with accordion submenus
│   ├── DesktopNav.jsx  # Desktop links, dropdowns, Login and Register
│   └── Hero.jsx        # Intro section
├── data/
│   └── navigation.js   # Single source of truth for the navigation links
├── App.css             # Tailwind import and theme tokens
├── App.jsx
└── main.jsx
```

### What I learned

**1. One markup, two layouts.** Instead of duplicating the hero for mobile and desktop, the DOM keeps a single order (text first, illustration second) and only the flex direction changes. That keeps the `h1` first for screen readers and SEO.

```jsx
<section className="flex flex-col-reverse lg:flex-row lg:items-start">
  <div>{/* text */}</div>
  <figure>{/* illustration */}</figure>
</section>
```

**2. Choosing the right semantic element.** `article` is for self-contained content and `aside` is for tangential content, so neither fit the hero. A `section` labelled by its heading, plus a `figure` with a `picture` for the art-directed image, describes the content more honestly.

```jsx
<picture>
  <source media="(min-width: 1024px)" srcSet="/images/image-hero-desktop.png" />
  <img src="/images/image-hero-mobile.png" alt="..." />
</picture>
```

**3. Tailwind 4 changed the default button cursor.** Buttons no longer get `cursor: pointer` out of the box, so I restored it with a single base rule instead of repeating a utility on every button.

```css
@layer base {
  button:not(:disabled),
  [role="button"]:not(:disabled) {
    cursor: pointer;
  }
}
```

**4. Reusable navigation data.** Both the mobile menu and the desktop navbar render from the same `navigation.js` file, so adding a link or a dropdown item is a one-line change.

**5. Accessible disclosure patterns.** The dropdowns and the mobile toggle use `aria-expanded` and `aria-controls`, close with `Escape`, and clean up their event listeners in `useEffect`. The closed mobile panel uses `invisible` so its links never receive focus while hidden.

### Continued development

- Add keyboard arrow navigation inside the dropdowns
- Trap focus inside the mobile menu while it is open
- Animate the dropdowns on open and close
- Add unit tests for the menu behavior

## Getting started

1. Clone the repository

   ```bash
   git clone https://github.com/coronelhernan/frontend-mentor-intro-section-with-dropdown-navigation.git
   cd frontend-mentor-intro-section-with-dropdown-navigation
   ```

2. Install the dependencies

   ```bash
   pnpm install
   ```

3. Start the development server

   ```bash
   pnpm dev
   ```

   The app will be available at `http://localhost:5173`.

4. Build for production

   ```bash
   pnpm build
   ```

## Author

- GitHub - [@coronelhernan](https://github.com/coronelhernan)
- Frontend Mentor - Add your Frontend Mentor profile link here
