# Liquid Navbar

This standalone Vite demo runs the Nimbus UI Liquid Navbar with Russian labels on the original pale blue background. The component source includes the original author credit.

## Run locally

Use Node.js 20.19+ or 22.12+ within a supported Node release line. Open a terminal in this project folder and run the following commands. In PowerShell, `npm.cmd` works when script execution blocks `npm.ps1`.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the URL Vite prints. Run `npm.cmd run build` to type-check and generate `dist/`, or `npm.cmd run preview` to serve that build locally.

## Paths

| File | Purpose |
| --- | --- |
| `src/components/ui/liquid-glass-navbar.tsx` | Reusable navbar, inline component CSS, icons, and shader |
| `src/demo.tsx` | Supplied five-item demo |
| `src/index.css` | Global Tailwind and shadcn styles |
| `components.json` | shadcn CLI configuration |

`@/` resolves to `src/` in Vite and TypeScript. The shadcn `aliases.ui` setting directs generated UI components to `src/components/ui`. If your app uses another source root, create `components/ui` under that root and align `aliases.ui` with the actual import path. This keeps registry-generated files and imports such as `@/components/ui/liquid-glass-navbar` pointing to the same directory. [shadcn components.json reference](https://ui.shadcn.com/docs/components-json)

## Use in an existing app

Copy `liquid-glass-navbar.tsx` to the app’s `components/ui` directory and import `LiquidNavbar` from your layout or navigation shell. In Next.js the supplied `"use client"` directive marks the component as a client component.

- Pass `items` with `label`, optional `href`, optional React `icon`, and optional `fx`. An item with an `href` renders as a link. The demo uses buttons for Главная, Обзор, Рейсы, Погода, and Профиль. Set `ariaLabel` to give the navigation landmark an accessible name in the page’s language.
- Use `defaultActive` for local selection. To follow app routing or external state, derive `active` from that state and use `onChange(index, item)` for selection callbacks. No context provider is required.
- The supplied `NimbusIcons` cover all five demo items. The `icon` prop also accepts Lucide icons if your app uses them. The demo requires no image or audio files.
- The default layout shows icons and labels above 520 px and switches to an icon-only layout at 520 px and below. Supply an icon for each item when using that layout. Set `compact={true}` for icons only or `compact={false}` to always show labels. Compact items retain their accessible names.
- Choose `tone="light"` or `tone="dark"` to suit the page. Sound is opt-in through `sound`. The navbar uses browser WebGL for the water effect and a CSS indicator when WebGL is unavailable.

## Set up another Vite project

To create a project with React, TypeScript, Tailwind, and shadcn already wired together, run the shadcn CLI and follow its prompts. [shadcn Vite installation](https://ui.shadcn.com/docs/installation/vite)

```powershell
npx.cmd shadcn@latest init -t vite
```

For an existing React Vite app that lacks TypeScript or Tailwind, install the missing packages, then follow the configuration steps below. [Tailwind Vite installation](https://tailwindcss.com/docs/installation/using-vite)

```powershell
npm.cmd install -D typescript @types/react @types/react-dom @types/node
npm.cmd install -D tailwindcss @tailwindcss/vite
```

1. Use `tsconfig.json` here as a reference for TSX, DOM types, and the `@/*` alias. Merge those settings into the app’s existing config.
2. Add `tailwindcss()` from `@tailwindcss/vite` to the Vite plugins and import `tailwindcss` in the global stylesheet. Configure Vite’s `@` alias to match TypeScript’s alias.
3. Run `npx.cmd shadcn@latest init` from the app root if shadcn is new to the project. Confirm `aliases.ui` and `tailwind.css` match your component and stylesheet paths before copying in the navbar.
