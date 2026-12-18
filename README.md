# RAJIVOS
https://rajivratanp.netlify.app/
Personal portfolio site styled like a old desktop OS. You get a boot screen, desktop icons, draggable windows, a taskbar, and a terminal that runs a few built-in commands.

Built by [Rajiv Ratan Pydi](https://github.com/RajivRatan27) — projects, experience, research, skills, contact, and the rest open as separate “folders” inside window frames.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Motion for window animations
- Lucide icons

## Run it locally

You need Node.js 18+ (20+ is fine).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Vite is set to port 3000.

## Other scripts

```bash
npm run build    # production build → dist/
npm run preview  # serve the build
npm run lint     # TypeScript check, no emit
```

## What’s on the desktop

| Icon | Window |
|------|--------|
| Projects | Project write-ups and links |
| Experience | Work history |
| Research | Papers / preprints |
| Skills | Skill breakdown |
| Awards | Achievements |
| Terminal | `help`, `ls`, `coffee`, etc. |
| Contact | Email and socials |
| Trash | Joke deleted files |

Use **START** on the taskbar for the same shortcuts. Window tabs along the taskbar minimize or bring a window back.

## Project layout

```
src/
  App.tsx              # window state, boot flow
  components/          # views + OS chrome (taskbar, icons, frames)
  data.ts              # portfolio content
  index.css            # retro theme overrides
```

Content edits usually mean updating `src/data.ts` and the matching view under `src/components/`.

## Deploy

Any static host works: run `npm run build` and upload `dist/`. No server required for the current build.

## License

Apache-2.0 (see file headers in `src/`).
