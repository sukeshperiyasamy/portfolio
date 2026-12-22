import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import achievementsJson from "@/content/achievements.json";
import educationJson from "@/content/education.json";
import experienceJson from "@/content/experience.json";
import journeyPhotosJson from "@/content/journey-photos.json";
import siteJson from "@/content/site.json";
import skillsJson from "@/content/skills.json";
import { site as baseSite, type Site } from "@/lib/site";

/* ---------- Types ---------- */

export type TodoWarning = { file: string; where: string; text: string };

export type MarkdownSection = { heading: string; markdown: string };

export type SiteContent = Site & {
  /** Only set when the "now" line has no TODO in it. */
  now?: string;
  /** Only set when the file exists on disk. */
  photo?: string;
  ogImage?: string;
  resumeMaster: string;
};

/** A picture from content, with its size so the page can reserve space for it. */
export type Picture = { src: string; alt: string; caption?: string; width: number; height: number };

export type SkillGroup = { name: string; items: string[] };

export type Experience = {
  role: string;
  org: string;
  project?: string;
  from: string;
  to: string;
  bullets: string[];
};

export type Education = {
  degree: string;
  school: string;
  from: number;
  to: number;
  cgpa: string;
};

export type Certificate = { name: string; issuer: string; date: string };

export type Achievements = {
  achievements: string[];
  certificates: Certificate[];
  /** Personal extras. Not shown unless a page opts in. */
  optional: string[];
};

export type Bio = {
  oneLine?: string;
  short?: string;
  medium?: string;
  lookingFor?: string;
};

export type JourneyEntry = {
  /** For example "2019 to 2022". Missing for the closing entry. */
  period?: string;
  title: string;
  markdown: string;
  photos: Picture[];
};

export type Journey = { title: string; entries: JourneyEntry[] };

export type MotivationLetter = {
  title: string;
  markdown: string;
  /** False while any paragraph is hidden because of a TODO. */
  complete: boolean;
};

export const PROJECT_CATEGORIES = ["AI", "Apps and Web", "Hardware", "Research"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  status: string;
  category: ProjectCategory[];
  stack: string[];
  links: { live?: string; github?: string };
  featured: boolean;
  /** False keeps the project off the public site. */
  publish: boolean;
  /** Card picture. Only set when the file exists on disk. */
  cover?: string;
  /** Only pictures that exist on disk. */
  screenshots: Picture[];
  sections: MarkdownSection[];
};

export type Content = {
  site: SiteContent;
  skills: SkillGroup[];
  experience: Experience[];
  education: Education[];
  achievements: Achievements;
  bio: Bio;
  journey: Journey;
  motivationLetter: MotivationLetter;
  /** Every project, including unpublished ones. Use getProjects() for pages. */
  allProjects: Project[];
  warnings: TodoWarning[];
};

/* ---------- TODO filtering ---------- */

const CONTENT_DIR = path.join(process.cwd(), "content");
const TODO = /\bTODO\b/;
const TODO_LINE = /^\s*(?:[-*]\s+)?TODO\b/;
const LIST_ITEM = /^\s*[-*]\s+/;
/** Sections with these headings are notes for the developer and are never published. */
const DEVELOPER_NOTES = /before publishing/i;

const hasTodo = (value: string) => TODO.test(value);
const snippet = (value: string) => {
  const flat = value.replace(/\s+/g, " ").trim();
  return flat.length > 110 ? `${flat.slice(0, 107)}...` : flat;
};
/** True when an `assets/...` path from content exists on disk. */
const exists = (relativePath: string) =>
  relativePath.startsWith("assets/") &&
  fs.existsSync(path.join(process.cwd(), "assets", relativePath.slice("assets/".length)));

type Collector = (where: string, text: string) => void;

/**
 * Removes TODO text from a Markdown fragment.
 * - A line that starts with TODO is a standalone note: only that line is dropped.
 * - A paragraph or list item with TODO anywhere else is dropped whole.
 * - A blockquote with TODO is an instruction to the author and is dropped silently.
 */
function filterBlocks(text: string, where: string, warn: Collector) {
  const kept: string[] = [];
  let hiddenParagraphs = 0;

  for (const block of text.split(/\n\s*\n/)) {
    const lines = block.split("\n").filter((line) => line.trim() !== "");
    if (lines.length === 0) continue;

    if (lines.every((line) => line.trimStart().startsWith(">"))) {
      if (!hasTodo(block)) kept.push(lines.join("\n"));
      continue;
    }

    if (lines.some((line) => LIST_ITEM.test(line))) {
      const items: string[] = [];
      for (const line of lines) {
        if (LIST_ITEM.test(line) || items.length === 0) items.push(line);
        else items[items.length - 1] += `\n${line}`;
      }
      const keptItems = items.filter((item) => {
        if (!hasTodo(item)) return true;
        warn(where, snippet(item));
        return false;
      });
      if (keptItems.length > 0) kept.push(keptItems.join("\n"));
      continue;
    }

    const proseLines = lines.filter((line) => {
      if (!TODO_LINE.test(line)) return true;
      warn(where, snippet(line));
      return false;
    });
    const paragraph = proseLines.join("\n");
    if (paragraph.trim() === "") continue;
    if (hasTodo(paragraph)) {
      warn(where, snippet(paragraph));
      hiddenParagraphs += 1;
      continue;
    }
    kept.push(paragraph);
  }

  return { markdown: kept.join("\n\n"), hiddenParagraphs };
}

/** Splits Markdown into a title, an intro and `##` sections, with TODO text removed. */
function parseMarkdown(body: string, warn: Collector) {
  let title = "";
  const raw: { heading: string; lines: string[] }[] = [{ heading: "", lines: [] }];

  for (const line of body.replace(/\r\n/g, "\n").split("\n")) {
    if (!title && raw.length === 1 && line.startsWith("# ")) {
      title = line.slice(2).trim();
    } else if (line.startsWith("## ")) {
      raw.push({ heading: line.slice(3).trim(), lines: [] });
    } else {
      raw[raw.length - 1].lines.push(line);
    }
  }

  let hiddenParagraphs = 0;
  const sections: MarkdownSection[] = [];
  let intro = "";

  raw.forEach((section, index) => {
    const where = section.heading || "intro";
    const text = section.lines.join("\n");

    if (DEVELOPER_NOTES.test(section.heading)) {
      // Never published. Still report its TODO lines so the developer sees them.
      filterBlocks(text, where, warn);
      return;
    }

    const result = filterBlocks(text, where, warn);
    hiddenParagraphs += result.hiddenParagraphs;
    if (index === 0) intro = result.markdown;
    else if (result.markdown)
      sections.push({ heading: section.heading, markdown: result.markdown });
  });

  return { title, intro, sections, hiddenParagraphs };
}

/* ---------- Loaders ---------- */

function readContentFile(relativePath: string) {
  return fs.readFileSync(path.join(CONTENT_DIR, relativePath), "utf8");
}

function loadSite(warn: Collector): SiteContent {
  let now: string | undefined = siteJson.now;
  if (now && hasTodo(now)) {
    warn("now", snippet(now));
    now = undefined;
  }
  return {
    ...baseSite,
    now,
    photo: exists(siteJson.photo) ? siteJson.photo : undefined,
    ogImage: exists(siteJson.ogImage) ? siteJson.ogImage : undefined,
    resumeMaster: siteJson.resumeFiles.master,
  };
}

function cleanList(items: string[], where: string, warn: Collector) {
  return items.filter((item) => {
    if (!hasTodo(item)) return true;
    warn(where, snippet(item));
    return false;
  });
}

function loadBio(warn: Collector): Bio {
  const { sections } = parseMarkdown(readContentFile("bio.md"), warn);
  const find = (prefix: string) =>
    sections.find((section) => section.heading.toLowerCase().startsWith(prefix))?.markdown;
  return {
    oneLine: find("one line"),
    short: find("short"),
    medium: find("medium"),
    lookingFor: find("looking for"),
  };
}

/** Keeps complete picture entries whose file exists on disk. */
function asPictures(value: unknown): Picture[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is Picture =>
      typeof item?.src === "string" &&
      typeof item.alt === "string" &&
      typeof item.width === "number" &&
      typeof item.height === "number" &&
      exists(item.src),
  );
}

function loadJourney(warn: Collector): Journey {
  const { title, sections } = parseMarkdown(readContentFile("journey.md"), warn);
  const entries = sections.map((section) => {
    const split = section.heading.indexOf(": ");
    const title = split === -1 ? section.heading : section.heading.slice(split + 2);
    const photos = asPictures(journeyPhotosJson.filter((photo) => photo.entry === title));
    return split === -1
      ? { title, markdown: section.markdown, photos }
      : {
          period: section.heading.slice(0, split),
          title,
          markdown: section.markdown,
          photos,
        };
  });
  return { title, entries };
}

function loadMotivationLetter(warn: Collector): MotivationLetter {
  const parsed = parseMarkdown(readContentFile("motivation-letter.md"), warn);
  return {
    title: parsed.title,
    // Keep the line breaks of the greeting and signature lines.
    markdown: parsed.intro.replace(/([^\n])\n(?!\n)/g, "$1  \n"),
    complete: parsed.hiddenParagraphs === 0,
  };
}

const asString = (value: unknown) => (typeof value === "string" ? value : "");
const asStringList = (value: unknown) =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

function loadProject(fileName: string, warnings: TodoWarning[]): Project {
  const file = `projects/${fileName}`;
  const warn: Collector = (where, text) => warnings.push({ file, where, text });
  const { data, content } = matter(readContentFile(file));

  const text = (key: string) => {
    const value = asString(data[key]);
    if (!hasTodo(value)) return value;
    warn(`frontmatter: ${key}`, snippet(value));
    return "";
  };

  const links: Project["links"] = {};
  for (const key of ["live", "github"] as const) {
    const value = asString((data.links as Record<string, unknown> | undefined)?.[key]);
    if (!value) continue;
    if (hasTodo(value)) warn(`frontmatter: links.${key}`, snippet(value));
    else links[key] = value;
  }

  const categories = asStringList(data.category).filter((item): item is ProjectCategory =>
    (PROJECT_CATEGORIES as readonly string[]).includes(item),
  );

  return {
    slug: asString(data.slug) || fileName.replace(/\.md$/, ""),
    title: text("title"),
    summary: text("summary"),
    role: text("role"),
    status: text("status"),
    category: categories,
    stack: cleanList(asStringList(data.stack), "frontmatter: stack", warn),
    links,
    featured: data.featured === true,
    publish: data.publish !== false,
    cover: exists(asString(data.cover)) ? asString(data.cover) : undefined,
    screenshots: asPictures(data.screenshots),
    sections: parseMarkdown(content, warn).sections,
  };
}

function loadContent(): Content {
  const warnings: TodoWarning[] = [];
  const collector =
    (file: string): Collector =>
    (where, text) =>
      warnings.push({ file, where, text });

  const site = loadSite(collector("site.json"));

  const skills = skillsJson.groups.map((group) => ({
    name: group.name,
    items: cleanList(group.items, group.name, collector("skills.json")),
  }));

  const experience: Experience[] = experienceJson.map((item) => ({
    ...item,
    bullets: cleanList(item.bullets, item.role, collector("experience.json")),
  }));

  const achievements: Achievements = {
    achievements: cleanList(
      achievementsJson.achievements,
      "achievements",
      collector("achievements.json"),
    ),
    certificates: achievementsJson.certificates,
    optional: achievementsJson.optional,
  };

  const order = site.featuredProjects;
  const rank = (project: Project) => {
    const index = order.indexOf(project.slug);
    return index === -1 ? order.length : index;
  };
  const allProjects = fs
    .readdirSync(path.join(CONTENT_DIR, "projects"))
    .filter((fileName) => fileName.endsWith(".md"))
    .sort()
    .map((fileName) => loadProject(fileName, warnings))
    .sort((a, b) => rank(a) - rank(b));

  return {
    site,
    skills,
    experience,
    education: educationJson,
    achievements,
    bio: loadBio(collector("bio.md")),
    journey: loadJourney(collector("journey.md")),
    motivationLetter: loadMotivationLetter(collector("motivation-letter.md")),
    allProjects,
    warnings,
  };
}

/* ---------- Public API ---------- */

let cached: Content | undefined;
// Kept on globalThis so the list prints once, not on every dev request or module reload.
const printState = globalThis as typeof globalThis & { __contentTodosPrinted?: string };

function printWarnings(warnings: TodoWarning[]) {
  const lines = warnings.map((item) => `  - ${item.file} [${item.where}] ${item.text}`);
  const output = lines.join("\n");
  if (output === printState.__contentTodosPrinted) return;
  printState.__contentTodosPrinted = output;
  if (lines.length > 0) {
    console.warn(`\nContent TODOs hidden from the site (${lines.length}):\n${output}\n`);
  }
}

/** All content, with TODO text removed. Re-read on every call in development. */
export function getContent(): Content {
  if (cached && process.env.NODE_ENV === "production") return cached;
  cached = loadContent();
  printWarnings(cached.warnings);
  return cached;
}

/** Published projects only, featured ones first. */
export function getProjects(): Project[] {
  return getContent().allProjects.filter((project) => project.publish);
}

export function getFeaturedProjects(): Project[] {
  const { site } = getContent();
  return getProjects().filter((project) => site.featuredProjects.includes(project.slug));
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}
