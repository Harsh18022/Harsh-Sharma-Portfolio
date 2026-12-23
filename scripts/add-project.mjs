// Asks a few questions, copies the file into public/projects and adds the
// project to content/projects.json. Run it with: npm run add
import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";

const jsonFile = path.resolve("content/projects.json");
const root = path.resolve("public/projects");
const image = [".webp", ".png", ".jpg", ".jpeg", ".avif", ".gif", ".svg"];
const sections = {
  poster: { folder: "posters", accepts: image },
  video: { folder: "videos", accepts: [".mp4", ".webm"] },
  logo: { folder: "logos", accepts: image },
  social: { folder: "social", accepts: null },
  photos: { folder: "photos", accepts: null },
};

const rl = createInterface({ input: process.stdin, output: process.stdout });
rl.on("close", () => process.exit());

const ask = async (question) => (await rl.question(`${question}\n> `)).trim();

async function askNeeded(question) {
  for (;;) {
    const answer = await ask(question);
    if (answer) return answer;
    console.log("This one is needed.");
  }
}

async function choose(question, options) {
  const list = options.map((option, i) => `  ${i + 1}. ${option}`).join("\n");
  for (;;) {
    const answer = (await ask(`${question}\n${list}`)).toLowerCase();
    const pick = options[Number(answer) - 1] ?? options.find((o) => answer && o.startsWith(answer));
    if (pick) return pick;
    console.log(`Type a number from 1 to ${options.length}.`);
  }
}

/** Asks for a path until it points at something usable. Dragging a file in works too. */
async function askFile(question, accepts, optional = false) {
  for (;;) {
    const answer = (await ask(question)).replace(/^[&\s]*["']|["']$/g, "");
    if (!answer && optional) return "";
    if (!answer || !existsSync(answer)) console.log("I can't find that. Drag it into this window, or paste its full path.");
    else if (statSync(answer).isDirectory() !== (accepts === null)) console.log(accepts ? "That's a folder. I need a file." : "That's a file. I need the folder with the images in it.");
    else if (accepts && !accepts.includes(path.extname(answer).toLowerCase())) console.log(`Use one of these: ${accepts.join(", ")}`);
    else return path.resolve(answer);
  }
}

const clean = (name) => name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";

/** Copies into public/projects/<folder> without ever replacing a file. Returns the location. */
function bringIn(source, folder, name) {
  const inside = path.relative(root, source);
  if (!inside.startsWith("..") && !path.isAbsolute(inside)) return inside.replaceAll("\\", "/");
  const ext = statSync(source).isDirectory() ? "" : path.extname(source).toLowerCase();
  const base = clean(name || path.basename(source, path.extname(source)));
  let file = base + ext;
  for (let n = 2; existsSync(path.join(root, folder, file)); n++) file = `${base}-${n}${ext}`;
  mkdirSync(path.join(root, folder), { recursive: true });
  cpSync(source, path.join(root, folder, file), { recursive: true });
  return `${folder}/${file}`;
}

const project = { type: await choose("Which side is it for?", ["developer", "designer"]) };

if (project.type === "developer") {
  project.name = await askNeeded("What is the project called?");
  project.about = await askNeeded("What does it do? One or two lines.");
  project.stack = (await askNeeded("Which stack? Separate with commas, like: React, Express, MongoDB")).split(",").map((s) => s.trim()).filter(Boolean);
  const language = await ask("Which language? For example: JavaScript. Press Enter to skip.");
  if (language) project.language = language;
  const full = (link) => (/^(https?:\/\/|\/)/.test(link) ? link : `https://${link}`);
  const link = await ask("Link to the live site? Press Enter to skip.");
  if (link) project.link = full(link);
  const code = await ask("GitHub link to the code? Press Enter to skip.");
  if (code) project.code = full(code);
  const shot = await askFile("Screenshot? Drag the file here, or press Enter to skip.", image, true);
  if (shot) project.screenshot = bringIn(shot, "developer", project.name);
} else {
  const kind = await choose("What is it?", Object.keys(sections));
  const { folder, accepts } = sections[kind];
  const source = await askFile(accepts ? "Where is the file? Drag it here." : "Where is the folder of images? Drag it here.", accepts);
  const cover = kind === "video" ? await askFile("Cover image? Drag it here, or press Enter to skip.", image, true) : "";
  const name = await ask("Name to show? Press Enter to use the file name.");
  project.location = bringIn(source, folder, name);
  if (cover) {
    const target = path.join(root, project.location.replace(/\.\w+$/, path.extname(cover).toLowerCase()));
    if (!existsSync(target)) cpSync(cover, target);
  }
  if (name) project.name = name;
  const about = await ask("One line about it? Press Enter to skip.");
  if (about) project.about = about;
  const tools = kind === "video" || kind === "photos" ? "" : await ask("Made with? For example: Photoshop and Illustrator. Press Enter to skip.");
  if (tools) project.tools = tools;
}

const data = JSON.parse(readFileSync(jsonFile, "utf8"));
data.projects.push(project);
writeFileSync(jsonFile, `${JSON.stringify(data, null, 2)}\n`);
console.log(`\nAdded to the ${project.type} page:\n${JSON.stringify(project, null, 2)}`);
rl.close();
