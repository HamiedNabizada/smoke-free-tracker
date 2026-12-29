// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import de from '../app/js/i18n/locales/de.js';
import en from '../app/js/i18n/locales/en.js';
import { healthMilestones } from '../app/js/data/milestones.js';
import { plannedQuitFromQuery } from '../app/js/utils/preparation.js';

const root = `${process.cwd()}/`;
const read = (path) => readFileSync(root + path, 'utf8');

async function openLanding(path, now) {
    vi.useFakeTimers({ now: new Date(now) });
    vi.resetModules();
    document.documentElement.innerHTML = read(path).replace(/^[\s\S]*?<html[^>]*>/, '').replace('</html>', '');
    await import('../landing.js');
    return document.getElementById('newYear');
}

afterEach(() => vi.useRealTimers());

describe('Neujahrs-Hinweis', () => {
    it('führt im Dezember mit dem 1. Januar zur Registrierung', async () => {
        const link = await openLanding('index.html', '2026-12-29T12:00');
        expect(link.hidden).toBe(false);
        expect(link.textContent).toContain('Am 1. Januar 2027 aufhören');
        expect(link.href).toMatch(/app\/register\.html\?quit=2027-01-01$/);
    });

    it('behält auf der englischen Seite die Sprache', async () => {
        const link = await openLanding('en/index.html', '2026-12-29T12:00');
        expect(link.href).toMatch(/lang=en&quit=2027-01-01$/);
    });

    it('ist sonst nicht zu sehen', async () => {
        expect((await openLanding('index.html', '2027-01-01T00:01')).hidden).toBe(true);
    });
});

describe('plannedQuitFromQuery', () => {
    const now = new Date('2026-12-29T12:00');

    it('übernimmt einen künftigen Tag', () => {
        expect(plannedQuitFromQuery('?quit=2027-01-01', now)).toBe('2027-01-01T08:00');
    });

    it.each(['', '?quit=', '?quit=2026-12-01', '?quit=2027-13-45', '?quit=<b>'])('ignoriert %s', (search) => {
        expect(plannedQuitFromQuery(search, now)).toBeNull();
    });
});

describe('Zeitleisten-Seiten', () => {
    it.each([['rauchstopp-zeitleiste.html', de], ['en/quit-smoking-timeline.html', en]])('%s zeigt dieselben Texte wie die App', (path, locale) => {
        document.documentElement.innerHTML = read(path).replace(/^[\s\S]*?<html[^>]*>/, '').replace('</html>', '');
        const items = [...document.querySelectorAll('.timeline li')];
        expect(items).toHaveLength(healthMilestones.length);
        healthMilestones.forEach((milestone, i) => {
            const text = locale.milestonesData[milestone.id];
            expect(items[i].querySelector('h2').textContent).toBe(`${text.title} ${text.description}`);
            expect(items[i].querySelector('p').textContent).toBe(text.detailedInfo);
        });
    });

    it('Sitemap nennt nur Seiten, die es gibt', () => {
        for (const [, path] of read('sitemap.xml').matchAll(/<loc>https:\/\/byebyesmoke\.de\/([^<]*)<\/loc>/g)) {
            expect(existsSync(root + (path === '' || path.endsWith('/') ? `${path}index.html` : path)), path).toBe(true);
        }
    });
});

describe('Ratgeber-Seiten', () => {
    const base = 'https://byebyesmoke.de/';
    const guides = [...read('sitemap.xml').matchAll(/<loc>https:\/\/byebyesmoke\.de\/((?:en\/)?[\w-]+\.html)<\/loc>/g)].map((m) => m[1]);
    const parse = (path) => new DOMParser().parseFromString(read(path), 'text/html');
    const external = (doc) => [...doc.querySelectorAll('.article-sources a')].map((a) => a.getAttribute('href'));

    it('stehen vollständig in der Sitemap', () => {
        const files = [...readdirSync(root), ...readdirSync(`${root}en`).map((f) => `en/${f}`)];
        expect([...guides].sort()).toEqual(files.filter((f) => f.endsWith('.html') && !f.endsWith('index.html')).sort());
    });

    it.each(guides)('%s: Verweise und Sprachfassungen passen', (path) => {
        const doc = parse(path);
        expect(doc.querySelector('link[rel=canonical]').getAttribute('href')).toBe(base + path);
        const other = doc.querySelector(`link[hreflang=${doc.documentElement.lang === 'de' ? 'en' : 'de'}]`).getAttribute('href').replace(base, '');
        const otherDoc = parse(other);
        expect(otherDoc.querySelector(`link[hreflang=${doc.documentElement.lang}]`).getAttribute('href')).toBe(base + path);
        expect(external(otherDoc)).toEqual(external(doc));
        expect(otherDoc.querySelectorAll('h2').length).toBe(doc.querySelectorAll('h2').length);
        for (const a of doc.querySelectorAll('a[href], link[rel=stylesheet], img')) {
            const url = new URL(a.getAttribute('href') ?? a.getAttribute('src'), base + path);
            if (url.origin + '/' !== base) continue;
            const file = url.pathname.slice(1);
            const target = file === '' || file.endsWith('/') ? `${file}index.html` : file;
            expect(existsSync(root + target), `${path} -> ${target}`).toBe(true);
            if (url.hash) expect(parse(target).getElementById(url.hash.slice(1)), url.href).not.toBeNull();
        }
    });
});
