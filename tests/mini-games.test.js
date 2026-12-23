import { describe, it, expect, vi } from 'vitest';

vi.mock('../app/js/i18n/i18n.js', async () => {
    const { default: en } = await import('../app/js/i18n/locales/en.js').then(m => ({ default: m.default || Object.values(m)[0] }));
    return {
        isInitialized: () => true,
        t: key => key.split('.').reduce((o, k) => o?.[k], en) ?? key
    };
});

import { getLocalizedGames } from '../app/js/ui/mini-games.js';

describe('getLocalizedGames', () => {
    it('nimmt Namen und Beschreibung aus der gewählten Sprache', () => {
        const tap = getLocalizedGames().find(g => g.id === 'tap');
        expect(tap.name).toBe('Tap Challenge');
        expect(tap.description).toBe('Tap the targets!');
    });
});
