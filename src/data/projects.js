import { portfolio } from './portfolioContent.js';

const projectAnchors = new Map([
  ['Student Records on AWS', 'aws'],
  ['Wine Quality Classification', 'machine-learning'],
]);

export const projects = portfolio.projects.map((project) => ({
  ...project,
  anchor: projectAnchors.get(project.title),
  links: project.linkUrl ? [{ label: project.linkLabel || 'View', href: project.linkUrl }] : [],
}));

// The first five CMS projects follow the lead placement on the homepage.
export const featuredProjects = projects.slice(0, 5);
