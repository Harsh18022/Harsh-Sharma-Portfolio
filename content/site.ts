/** Name, contact links and skills. Projects live in projects.json. */

export type Social = {
  name: string;
  icon: string;
  /** Leave empty until you have the URL: the icon stays hidden until then. */
  href: string;
};

export const site = {
  name: "Harsh Sharma",
  /** Shown on the "Email me" buttons. Empty hides them. */
  email: "hbharadwaj627@gmail.com",
};

export const socials: Social[] = [
  { name: "LinkedIn", icon: "/art/linkedin.svg", href: "https://www.linkedin.com/in/harsh-kumar-sharma-a8a170205/" },
  { name: "GitHub", icon: "/art/github.svg", href: "https://github.com/Harsh18022" },
  { name: "YouTube", icon: "/art/youtube.svg", href: "" },
  { name: "Instagram", icon: "/art/instagram.svg", href: "" },
  { name: "Behance", icon: "/art/behance.svg", href: "https://www.behance.net/harshbharadwaj1" },
];

export const designSkills = [
  { name: "Photoshop", icon: "/art/tile-ps.svg", level: 70, drink: "#8fb8f5" },
  { name: "Illustrator", icon: "/art/tile-ai.svg", level: 60, drink: "#ffb870" },
  { name: "After Effects", icon: "/art/tile-ae.svg", level: 40, drink: "#bba0f2" },
];
