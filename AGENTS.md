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
