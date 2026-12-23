/**
 * Mini-Games for Craving Distraction (list; the games run in craving-timer.js)
 */

import { t, isInitialized } from '../i18n/i18n.js';

// Helper for translation with fallback
function tr(key, fallback, params = {}) {
    if (isInitialized()) {
        const translated = t(key, params);
        if (translated !== key) return translated;
    }
    return fallback.replace(/\{(\w+)\}/g, (match, p) => params[p] !== undefined ? params[p] : match);
}

// Texts are looked up on call, so they follow the chosen language
export function getLocalizedGames() {
    return [
        { id: 'tap', name: tr('miniGames.tap.name', 'Punkte tippen'), icon: '👆', description: tr('miniGames.tap.description', 'Tippe auf die Ziele!') },
        { id: 'memory', name: 'Memory', icon: '🧠', description: tr('miniGames.memory.description', 'Finde die Paare!') }
    ];
}
