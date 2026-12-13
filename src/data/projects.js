import { portfolio } from './portfolioContent.js';

export const projects = portfolio.projects.map((project) => ({
  ...project,
  links: project.linkUrl ? [{ label: project.linkLabel || 'View', href: project.linkUrl }] : [],
}));

// The first three CMS projects follow the lead placement on the homepage.
export const featuredProjects = projects.slice(0, 3);
