import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import de from '../app/js/i18n/locales/de.js';
import en from '../app/js/i18n/locales/en.js';

const staticPages = { 'info.html': 'en/info.html', 'quellen.html': 'en/sources.html', 'datenschutz.html': 'en/privacy.html' };

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

function flatten(value, prefix = '') {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) return [prefix];
    return Object.keys(value).flatMap((key) => flatten(value[key], prefix ? `${prefix}.${key}` : key));
}

// A key that appears twice in the same object silently overwrites the first one
function duplicateKeys(source) {
    const stack = [new Set()];
    const path = [];
    const duplicates = [];
    for (const line of source.split(/\r?\n/)) {
        const key = line.match(/^\s*(?:'([^']+)'|"([^"]+)"|(\w+)):\s*(.*)$/);
        if (key) {
            const name = key[1] ?? key[2] ?? key[3];
            const current = stack[stack.length - 1];
            if (current.has(name)) duplicates.push([...path, name].join('.'));
            current.add(name);
            if (/^\{\s*$/.test(key[4])) {
                stack.push(new Set());
                path.push(name);
            }
        } else if (/^\s*\{\s*$/.test(line)) {
            stack.push(new Set());
            path.push('[]');
        } else if (/^\s*\},?\s*$/.test(line) && stack.length > 1) {
            stack.pop();
            path.pop();
        }
    }
    return duplicates;
}

const keysOf = { de: new Set(flatten(de)), en: new Set(flatten(en)) };

describe('Übersetzungen', () => {
    it('haben in beiden Sprachen dieselben Schlüssel', () => {
        expect([...keysOf.de].filter((key) => !keysOf.en.has(key))).toEqual([]);
        expect([...keysOf.en].filter((key) => !keysOf.de.has(key))).toEqual([]);
    });

    it.each(['de', 'en'])('enthalten keine doppelten Schlüssel (%s)', (locale) => {
        expect(duplicateKeys(read(`app/js/i18n/locales/${locale}.js`))).toEqual([]);
    });

    it('kennen jeden Schlüssel aus den HTML-Seiten', () => {
        const missing = [];
        for (const file of readdirSync(new URL('../app/', import.meta.url)).filter((f) => f.endsWith('.html'))) {
            for (const [, key] of read(`app/${file}`).matchAll(/data-i18n(?:-[a-z]+)?="([^"]+)"/g)) {
                if (!keysOf.de.has(key)) missing.push(`${file}: ${key}`);
            }
        }
        expect(missing).toEqual([]);
    });

    it('kennen jeden fest geschriebenen Schlüssel aus dem Code', () => {
        const missing = [];
        const files = readdirSync(new URL('../app/js/', import.meta.url), { recursive: true })
            .map((f) => f.replace(/\\/g, '/'))
            .filter((f) => f.endsWith('.js') && !f.startsWith('i18n/'));
        const known = [...keysOf.de];
        for (const file of files) {
            for (const [, key] of read(`app/js/${file}`).matchAll(/\btr?\(\s*'([\w.-]+\.[\w.-]+)'/g)) {
                if (!keysOf.de.has(key) && !known.some((k) => k.startsWith(`${key}.`))) missing.push(`${file}: ${key}`);
            }
        }
        expect(missing).toEqual([]);
    });

    it.each(Object.entries(staticPages))('haben zu %s eine englische Seite mit denselben Belegen und Ankern', (german, english) => {
        const facts = (path) => [...read(`app/${path}`).matchAll(/href="(https?:[^"]+)"|\sid="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
        expect(facts(english)).toEqual(facts(german));
    });
});
