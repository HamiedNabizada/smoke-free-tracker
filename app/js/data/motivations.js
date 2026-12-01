// Motivational quotes and health facts (texts from i18n with fallback)
import { t, isInitialized } from '../i18n/i18n.js';

// Static motivations for fallback and tests
const staticMotivations = [
    "Jeder Tag ohne Zigarette ist ein Sieg für deine Gesundheit!",
    "Dein Körper dankt dir für jeden rauchfreien Tag. Du schaffst das!",
    "Die ersten Tage sind die härtesten - und du meisterst sie!",
    "Mit jedem Tag wirst du stärker und gesünder. Weiter so!",
    "Deine Lungen reinigen sich jeden Tag ein bisschen mehr.",
    "Du investierst in dein Leben und deine Zukunft. Fantastisch!",
    "Jede nicht gerauchte Zigarette ist Zeit, die du deinem Leben hinzufügst.",
    "Du bist stärker als die Sucht. Beweise es dir selbst!",
    "Dein Geruchs- und Geschmackssinn kehren zurück. Genieße es!",
    "Stolz auf dich! Du gehst deinen Weg konsequent weiter.",
    "Dein Herz schlägt gesünder mit jedem rauchfreien Tag.",
    "Die Freiheit von der Sucht ist unbezahlbar. Du erreichst sie!",
    "Denk daran: Das Verlangen vergeht, aber dein Stolz bleibt!",
    "Du bist ein Vorbild für andere! Bleib stark!",
    "Jeder rauchfreie Atemzug ist ein Geschenk an dich selbst."
];

// Export static arrays for backwards compatibility
export const motivations = staticMotivations;

// Get motivations array (uses i18n if initialized, otherwise fallback)
export function getMotivations() {
    if (isInitialized()) {
        const translated = t('motivations');
        if (Array.isArray(translated) && translated.length > 0) {
            return translated;
        }
    }
    return staticMotivations;
}

// Get daily motivation (changes each day)
export function getDailyMotivation() {
    const motivationsList = getMotivations();
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    return motivationsList[dayOfYear % motivationsList.length];
}
