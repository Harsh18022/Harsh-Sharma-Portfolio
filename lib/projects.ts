import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import data from "@/content/projects.json";

/** One project as written in content/projects.json. */
type Entry = {
  type?: string;
  name?: string;
  about?: string;
  // developer
  stack?: string[];
  language?: string;
  link?: string;
  code?: string;
  screenshot?: string;
  highlights?: { title: string; about: string; screenshot: string }[];
  // designer
  location?: string;
  tools?: string;
  length?: string;
  making?: { title: string; about: string };
};

export type Picture = { src: string; width: number; height: number };
export type Work = Picture & { title: string; about?: string; tools?: string };
export type PostSet = { title: string; about?: string; tools?: string; posts: Work[] };
export type Video = { src: string; mime: string; title: string; about?: string; cover?: Picture };
export type Film = {
  title: string;
  about?: string;
  tools?: string;
  length?: string;
  src: string;
  /** A lighter copy for phones. */
  small?: string;
  preview: string;
  cover: Picture;
  /** One place from one camera in different light. */
  making?: { title: string; about: string; views: Work[] };
};
export type DeveloperProject = {
  name: string;
  about: string;
  stack: string[];
  language?: string;
  link?: string;
  code?: string;
  screenshot?: Picture;
  highlights: { title: string; about: string; screenshot: Picture }[];
};

const root = path.join(process.cwd(), "public", "projects");
const images = [".webp", ".png", ".jpg", ".jpeg", ".avif", ".gif", ".svg"];
const videoTypes: Record<string, string> = { ".mp4": "video/mp4", ".webm": "video/webm" };

const entries = () => (data.projects as Entry[]).map((entry, i) => ({ entry, i }));

/** Points at the exact project, so a typo in the JSON is quick to find. */
function fail(i: number, problem: string): never {
  throw new Error(`content/projects.json, project number ${i + 1}: ${problem}`);
}

/** Accepts "posters/a.png" as well as "/public/projects/posters/a.png". */
const tidy = (location: string) =>
  location.replaceAll("\\", "/").replace(/^\/?(public\/)?(projects\/)?/, "");

/** "2-every_cup-matters.webp" becomes "Every cup matters". */
function titleFrom(file: string) {
  const words = path.parse(file).name.replace(/^\d+[-_ ]+/, "").replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function mustExist(location: string, i: number) {
  const { dir, base } = path.parse(path.join(root, location));
  const names = existsSync(dir) ? readdirSync(dir) : [];
  if (names.includes(base)) return;
  // Windows ignores capital letters in file names, but web servers don't.
  const near = names.find((n) => n.toLowerCase() === base.toLowerCase());
  fail(
    i,
    near
      ? `"${location}" should be written with "${near}". Capital letters matter.`
      : `can't find public/projects/${location}. Check the folder and file name.`,
  );
}

function picture(location: string, i: number): Picture {
  mustExist(location, i);
  if (!images.includes(path.extname(location).toLowerCase())) {
    fail(i, `"${location}" is not an image. Use ${images.join(", ")}.`);
  }
  const { width, height } = imageSize(readFileSync(path.join(root, location)));
  return { src: url(location), width, height };
}

const url = (location: string) =>
  `/projects/${location.split("/").map(encodeURIComponent).join("/")}`;

function loadDeveloperProjects(): DeveloperProject[] {
  return entries()
    .filter(({ entry }) => entry.type === "developer")
    .map(({ entry, i }) => {
      const { name, about, stack = [], language, link, code, screenshot, highlights = [] } = entry;
      if (!name || !about) fail(i, 'a developer project needs a "name" and an "about".');
      return {
        name,
        about,
        stack,
        language: language || undefined,
        link: link || undefined,
        code: code || undefined,
        screenshot: screenshot ? picture(tidy(screenshot), i) : undefined,
        highlights: highlights.map((item) => ({
          ...item,
          screenshot: picture(tidy(item.screenshot), i),
        })),
      };
    });
}

function loadDesignWork() {
  const posters: Work[] = [];
  const logos: Work[] = [];
  const videos: Video[] = [];
  const sets: PostSet[] = [];
  const photos: PostSet[] = [];
  const films: Film[] = [];

  for (const { entry, i } of entries()) {
    if (entry.type === "developer") continue;
    if (entry.type !== "designer") fail(i, '"type" must be "developer" or "designer".');
    if (!entry.location) fail(i, 'a designer project needs a "location".');

    const location = tidy(entry.location).replace(/\/$/, "");
    const { about, tools } = entry;
    const title = entry.name || titleFrom(location);

    switch (location.split("/")[0]) {
      case "posters":
        posters.push({ ...picture(location, i), title, about, tools });
        break;
      case "logos":
        logos.push({ ...picture(location, i), title, about, tools });
        break;
      case "videos":
        videos.push({ ...video(location, i), title, about });
        break;
      case "social":
        sets.push({ title, about, tools, posts: postsIn(location, i) });
        break;
      case "photos":
        photos.push({ title, about, tools, posts: postsIn(location, i) });
        break;
      case "films":
        films.push(film(location, i, title, entry));
        break;
      default:
        fail(i, `"${entry.location}" must start with films/, posters/, videos/, logos/, social/ or photos/.`);
    }
  }
  return { films, posters, logos, videos, sets, photos };
}

/** A cover is any image next to the video with the same name. */
function video(location: string, i: number) {
  mustExist(location, i);
  const ext = path.extname(location);
  const mime = videoTypes[ext.toLowerCase()];
  if (!mime) fail(i, `"${location}" won't play in every browser. Export it as an .mp4.`);
  const base = location.slice(0, -ext.length);
  const cover = images.find((image) => existsSync(path.join(root, base + image)));
  return { src: url(location), mime, cover: cover ? picture(base + cover, i) : undefined };
}

/** A folder with film.mp4, preview.mp4 and cover.webp. film-small.mp4 and views/ are optional. */
function film(folder: string, i: number, title: string, entry: Entry): Film {
  const file = (name: string) => {
    mustExist(`${folder}/${name}`, i);
    return url(`${folder}/${name}`);
  };
  const { about, tools, length, making } = entry;
  return {
    title,
    about,
    tools,
    length,
    src: file("film.mp4"),
    small: existsSync(path.join(root, folder, "film-small.mp4")) ? file("film-small.mp4") : undefined,
    preview: file("preview.mp4"),
    cover: picture(`${folder}/cover.webp`, i),
    making: making ? { ...making, views: postsIn(`${folder}/views`, i) } : undefined,
  };
}

/** Every image in the folder, in file name order. */
function postsIn(folder: string, i: number): Work[] {
  mustExist(folder, i);
  if (!statSync(path.join(root, folder)).isDirectory()) {
    fail(i, `"${folder}" should be a folder of images, like social/matcha-cafe.`);
  }
  return readdirSync(path.join(root, folder))
    .filter((file) => images.includes(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((file) => ({ ...picture(`${folder}/${file}`, i), title: titleFrom(file) }));
}

// Read once, here, instead of while a page renders: Next.js reports a file
// read during rendering as an unstable value in development.
export const developerProjects = loadDeveloperProjects();
export const designWork = loadDesignWork();
