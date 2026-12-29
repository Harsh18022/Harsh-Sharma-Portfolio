# Harsh Sharma, portfolio

## Add a project

The easy way: run this and answer the questions. It copies your file into the right folder and updates the list.

```bash
npm run add
```

By hand: put the file in a folder inside `public/projects`, then add a few lines to `content/projects.json`.

| Folder | Shows up in |
| --- | --- |
| `films/film-name/` | Film, the big screen near the top. Needs `film.mp4` (under 100 MB), a short silent `preview.mp4` and `cover.webp`. `film-small.mp4` is a lighter copy for phones. Pictures in `views/` become a slider when the project has a `making` text. |
| `posters/` | Posters, on the washing line |
| `videos/` | Video. Add an image with the same name to use it as the cover. |
| `logos/` | Logos. The section appears with the first logo. |
| `social/set-name/` | Social media. One folder is one set of posts, shown in file name order. A set of seven gets a big cover. |
| `photos/set-name/` | Mobile photography. One folder is one set of photos, shown in file name order. Save them about 1800 pixels wide. |
| `developer/` | Screenshots for developer projects |

A poster only needs its location:

```json
{ "type": "designer", "location": "posters/my-poster.png" }
```

Add `name`, `about` and `tools` to tell people more about it.

A developer project:

```json
{
  "type": "developer",
  "name": "Food App",
  "about": "What it does and who it is for.",
  "stack": ["React", "Express", "MongoDB"],
  "language": "JavaScript",
  "link": "https://example.com",
  "code": "https://github.com/you/food-app",
  "screenshot": "developer/food-app.png"
}
```

`language`, `link`, `code` and `screenshot` are optional. To show up to three features under a project, add `highlights`, a list where each one has a `title`, an `about` and a `screenshot` (CollabBoard has an example). Projects appear in the same order as the list. If you add images to a `social/` or `photos/` folder that is already on the site, save `content/projects.json` again to see them while `npm run dev` is running.

Your email, social links and skill levels are in `content/site.ts`.

## Update your resume

The resumes, research paper, certificate and internship letter are PDFs in `public/documents`. Replace a file and keep its name, and the site uses the new one. The text around them is in `content/resume.ts`.

## About the setup

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
