import siteJson from "@/content/site.json";

export type NavItem = { label: string; href: string };

/** Labels shared by every page. */
export type CommonLabels = {
  skip: string;
  menu: string;
  close: string;
  mainNav: string;
  mobileNav: string;
  footerNav: string;
  notFound: { title: string; text: string; home: string; projects: string };
};

/** Labels for the Home page, kept in content/site.json so text never lives in components. */
export type HomeLabels = {
  description: string;
  buttons: { projects: string; resume: string; contact: string };
  featured: { title: string; all: string; cardLink: string };
  about: { title: string; more: string };
  facts: { label: string; location: string; education: string; availability: string };
  experience: { title: string; resume: string };
  education: { title: string; cgpa: string; achievements: string };
  /** Word between two dates, as in "2024 to 2026". */
  periodJoiner: string;
  skills: { title: string };
  contact: { title: string; email: string; linkedin: string; github: string };
  photoAlt: string;
};

/** Labels for /projects and the case study pages. */
export type ProjectLabels = {
  title: string;
  description: string;
  filterLabel: string;
  all: string;
  empty: string;
  role: string;
  status: string;
  stack: string;
  live: string;
  github: string;
  screenshots: string;
  screenshotAlt: string;
  back: string;
  previous: string;
  next: string;
  pagination: string;
};

/** Labels for /journey. */
export type JourneyLabels = {
  description: string;
  timelineLabel: string;
  letterTitle: string;
  print: string;
};

/** Labels for /resume. */
export type ResumeLabels = {
  title: string;
  description: string;
  download: string;
  open: string;
  viewerTitle: string;
  fallback: string;
};

/** Labels for /contact and its mailto form. */
export type ContactLabels = {
  title: string;
  description: string;
  linksLabel: string;
  email: string;
  linkedin: string;
  github: string;
  formTitle: string;
  formNote: string;
  name: string;
  subject: string;
  message: string;
  submit: string;
};

export type Site = {
  name: string;
  headline: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  links: { linkedin: string; github: string; iitjOne: string };
  nav: NavItem[];
  featuredProjects: string[];
  common: CommonLabels;
  home: HomeLabels;
  projects: ProjectLabels;
  journey: JourneyLabels;
  resume: ResumeLabels;
  contact: ContactLabels;
};

const {
  name,
  headline,
  tagline,
  location,
  availability,
  email,
  links,
  nav,
  featuredProjects,
  common,
  home,
  projects,
  journey,
  resume,
  contact,
} = siteJson;

export const site: Site = {
  name,
  headline,
  tagline,
  location,
  availability,
  email,
  links,
  nav,
  featuredProjects,
  common,
  home,
  projects,
  journey,
  resume,
  contact,
};
