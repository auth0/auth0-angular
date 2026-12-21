/**
 * Agent skills (projects/auth0-angular/skills/<feature>/SKILL.md).
 *
 * A release records the SDK version in every skill through `.shiprc`. That
 * only bumps the files it lists, and only when the stamp equals the last
 * release. A skill that is unlisted or stamped with another version would keep
 * a stale version without any error, so these tests fail instead. Files are
 * read as TEXT (never imported).
 */
import { readdirSync, readFileSync, statSync } from 'fs';
import { resolve } from 'path';
import { describe, expect, it } from 'vitest';

const root = resolve(__dirname, '../../..');
const read = (file: string): string =>
  readFileSync(resolve(root, file), 'utf8');

// `.version` holds the last release (v2.18.0, or v2.19.0-beta.0). The .shiprc
// pattern only writes MAJOR.MINOR.PATCH, so compare without the prerelease.
const release = read('.version').trim().replace(/^v/, '').split('-')[0];

const SKILLS_PATH = 'projects/auth0-angular/skills';
const SHIPRC_PATTERN = 'library_version: {MAJOR}.{MINOR}.{PATCH}';
const FRONTMATTER = /^---\n([\s\S]*?)\n---\n/;

const skillsDir = resolve(root, SKILLS_PATH);
const skills = readdirSync(skillsDir).filter((name) =>
  statSync(resolve(skillsDir, name)).isDirectory()
);

const frontmatter = (skill: string): string =>
  read(`${SKILLS_PATH}/${skill}/SKILL.md`).match(FRONTMATTER)?.[1] ?? '';

describe('agent skills', () => {
  it.each(skills)('%s: valid frontmatter, current version', (skill) => {
    const fm = frontmatter(skill);
    expect(fm.match(/^name: (\S+)$/m)?.[1]).toBe(skill);
    expect(fm).toMatch(/^description: \S/m);
    expect(fm.match(/^ {2}library_version: (\S+)$/m)?.[1]).toBe(release);
  });

  it('.shiprc bumps exactly the skills on disk', () => {
    const files: Record<string, string[]> = JSON.parse(read('.shiprc')).files;
    const listed = Object.keys(files)
      .filter((file) => file.startsWith(`${SKILLS_PATH}/`))
      .sort();
    const onDisk = skills
      .map((skill) => `${SKILLS_PATH}/${skill}/SKILL.md`)
      .sort();

    expect(listed).toEqual(onDisk);

    // A bare [] entry would rewrite every occurrence of the version in a skill.
    const wrongPattern = listed.filter(
      (file) => JSON.stringify(files[file]) !== JSON.stringify([SHIPRC_PATTERN])
    );
    expect(wrongPattern).toEqual([]);
  });

  it('is copied into the published package by the build', () => {
    // The package is published from dist/auth0-angular, which ng-packagr
    // writes, so files outside it only get there through the postbuild copy.
    expect(JSON.parse(read('package.json')).scripts.postbuild).toContain(
      SKILLS_PATH
    );
  });
});
