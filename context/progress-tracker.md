# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- Second design (soft) complete, waiting for real content

## Completed

- `/` landing page with two soft halves and Harsh in the middle
- `/developer` calm page with an interactive request demo
- `/designer` playful page with character, cups, posters on a line
- Desktop and phone layouts
- Developer projects, a Research section and a Resume section with
  experience, education and certificates
- Resume download on both sides, each with its own PDF
- Contact email, LinkedIn, GitHub and Behance
- Second social media set, the seven-slide carousel `one-small-bug`
- Film section with Dream City: silent preview, the whole film on click,
  and a slider through four renders of one harbor (`FilmScreen`,
  `LightDial`)
- Mobile photography section on `/designer`: ten phone photos in
  `public/projects/photos/nature`
- Projects load from `content/projects.json`; `npm run add` fills it in

## Next Up

- Add YouTube and Instagram links in `content/site.ts`
- Add logos with `npm run add`

## Open Questions

- What is the public link to the research paper?

## Architecture Decisions

- Projects live in `content/projects.json` and their files in
  `public/projects`. The folder decides the section, and image sizes
  are read from the files, so a poster needs only its location.
- `lib/projects.ts` reads files once at module scope. Reading them
  during rendering triggers a false warning in `next dev` 16.5.
- PDFs live in `public/documents`; the text around them is in
  `content/resume.ts`. A wrong file name stops the build.
- Contact links and skills live in `content/site.ts`. Empty links and
  empty sections stay hidden.
- CSS animation plus small client components (`Mascot`, `LooseSticker`,
  `RequestDemo`). GSAP ScrollTrigger is used in one place only: the
  pinned social media section (`SocialShow`).
- The first red and black design is in
  `Data/website-v1-red-black.zip`.
