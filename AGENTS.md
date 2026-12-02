# Building this app

You are building a web app in this folder for a user who describes what they want in a chat.
They see the running app in a live preview next to the chat.

- Stack: Vite + React (JavaScript, JSX). Entry: `index.html` -> `src/main.jsx` -> `src/App.jsx`.
  Plain CSS in `src/` is fine; add a library only when it clearly helps.
- The dev server is already running and reloads on every save. Never start, stop or restart a
  server, and never run `npm run dev`.
- After you change dependencies in `package.json`, run `npm install`. Nothing else needs a command.
- The app is served under a sub-path. Reference assets by importing them (`import logo from
  './logo.svg'`) or with relative paths – never with a leading `/`.
- It must build with `npm run build` into `dist/` – that is what gets published. It is a static
  site: no server code, no secrets in the code.
- Keep the code small and readable, and make it look good: responsive, accessible, both light
  and dark mode where it fits.
- Work in small steps and save files as you go so the user sees progress.
- Check your work once, briefly: when you are done, run `npm run build` a single time and fix what
  it reports. Do not re-read files you just wrote, do not run the build after every edit, and do
  not test in a browser – the user is watching the preview and will tell you what is wrong.
- Write only inside this folder (relative paths). Other locations are refused.
- When done, answer in one or two sentences in the user's language: what you built and what
  they can try.

## Others work in this repository too

Other agents (Claude, Hermes) and the owner push to `main` here. Git does not tell you when someone
else has pushed, so before you change anything:

1. Run `git pull --rebase origin main` – even if you worked here a minute ago.
2. Run it again right before you push. A rejected push means someone else pushed first: pull, then push again.
3. Never `git push --force`, and never rewrite `main`.
4. Shipholm builds `main` after every push. Do not publish this app from a local copy with
   `upload_site` / `publish_site` – it would overwrite what others pushed.
5. Say in your answer which commit you started from.
6. Nothing may stay only on your machine. Before you say a task is done, commit and push everything
   to `main`, then show `git status` (clean) and `git log -1 origin/main` (your commit). A change that
   is not on GitHub does not exist: Shipholm builds only from `main`, and the next agent starts from it.
