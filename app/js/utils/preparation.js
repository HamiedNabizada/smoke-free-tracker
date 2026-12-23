// Vorbereitung: Das Rauchstopp-Datum liegt noch in der Zukunft.

const MINUTE_MS = 60 * 1000;

export function isPreparing(quitDate, now = new Date()) {
    return Boolean(quitDate) && new Date(quitDate).getTime() > now.getTime();
}

// Restzeit bis zum Rauchstopp, angefangene Minuten zählen mit
export function getCountdown(quitDate, now = new Date()) {
    const total = Math.max(0, Math.ceil((new Date(quitDate).getTime() - now.getTime()) / MINUTE_MS));
    return {
        days: Math.floor(total / 1440),
        hours: Math.floor((total % 1440) / 60),
        minutes: total % 60
    };
}
