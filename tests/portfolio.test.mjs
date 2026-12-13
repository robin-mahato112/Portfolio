import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { featuredProjects, projects } from '../src/data/projects.js';
import { portfolio } from '../src/data/portfolioContent.js';
import { education, experience } from '../src/data/resumeData.js';
import { links } from '../src/data/links.js';
import { siteDescription, siteTitle, siteUrl } from '../src/lib/seo.js';

const unfinishedTerms = [
  ['to', 'do'],
  ['place', 'holder'],
  ['add ', 'exact'],
  ['edit from ', 'resume'],
  ['coming ', 'soon'],
].map((parts) => parts.join(''));
const unfinishedPattern = new RegExp(unfinishedTerms.join('|'), 'i');

test('public portfolio data contains no unfinished language', () => {
  const publicData = JSON.stringify({ projects, education, experience, siteDescription, siteTitle });
  assert.equal(unfinishedPattern.test(publicData), false);
});

test('primary portfolio links and canonical URL are valid', () => {
  assert.equal(siteUrl, 'https://robinm.online');
  assert.match(links.github, /^https:\/\/github\.com\//);
  assert.match(links.linkedin, /^https:\/\/www\.linkedin\.com\//);
  assert.match(links.resume, /^\/[a-zA-Z0-9/_-]+\.pdf$/i);
  assert.ok(projects.every((project) => project.links.every((link) => /^https:\/\//.test(link.href))));
});

test('resume remains part of the static public assets', async () => {
  const resumeAsset = links.resume.replace(/^\/+/, '');
  await access(new URL(`../public/${resumeAsset}`, import.meta.url));
});

test('rendered page source has stable section targets', async () => {
  const source = await readFile(new URL('../src/app/page.jsx', import.meta.url), 'utf8');
  for (const section of ['Hero', 'Experience', 'Projects', 'Skills', 'Education', 'Contact']) {
    assert.match(source, new RegExp(`<${section} \/>|<${section}\/>`));
  }
});

test('selected work and experience reflect the current portfolio', () => {
  const titles = projects.map(({ title }) => title);
  for (const title of ['Student Records on AWS', 'Entertainment Guild', 'Wine Quality Classification']) {
    assert.ok(titles.includes(title), 'missing project: ' + title);
  }
  assert.equal(new Set(titles).size, titles.length);
  assert.ok(titles.every((title) => !/directsend/i.test(title)));
  assert.match(experience[0].company, /Port Waratah Coal Services/);
});

test('homepage highlights one placement and five contributions with distinct evidence', () => {
  assert.deepEqual(featuredProjects.map(({ title }) => title), ['FleetOps', 'Student Records on AWS', 'Wine Quality Classification', 'BudgetBrain', 'Entertainment Guild']);
  assert.ok(experience[0].details.length > 1);
  const publicLinks = featuredProjects.filter(project => !project.anchor);
  assert.equal(new Set(publicLinks.map(project => project.linkUrl)).size, 3);
  for (const project of featuredProjects) {
    assert.ok(project.built.endsWith('?'));
    assert.ok(project.scope.some(point => point.startsWith('I ') || point.includes(' I ')));
    assert.equal(project.links.length, project.anchor ? 0 : 1);
  }
  assert.match(featuredProjects[0].badge, /HealthWISE challenge winner/);
  assert.match(featuredProjects[0].status, /Team/);
  assert.ok(portfolio.certifications.some(item => item.title === 'Professional Ethical Hacking Training'));
});

test('cloud and ML results specify what was measured', () => {
  const cloud = featuredProjects.find(project => project.anchor === 'aws');
  const ml = featuredProjects.find(project => project.anchor === 'machine-learning');
  assert.match(cloud.status, /599,998 requests to the homepage/);
  assert.match(cloud.status, /zero errors/);
  assert.ok(ml.status.includes((379 / 433 * 100).toFixed(2) + '%'));
  assert.ok(ml.status.includes((367 / 433 * 100).toFixed(2) + '%'));
  assert.ok(ml.scope[0].includes((379 - 367) + ' fewer errors'));
});

test('the legacy resume and both portfolio links serve the same PDF', async () => {
  const original = await readFile(new URL('../public/resume.pdf', import.meta.url));
  const current = await readFile(new URL(`../public${links.resume}`, import.meta.url));
  assert.equal(current.subarray(0, 5).toString(), '%PDF-');
  assert.deepEqual(original, current);
});
