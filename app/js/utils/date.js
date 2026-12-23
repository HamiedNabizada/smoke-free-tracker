// Day keys (YYYY-MM-DD) in local time. toISOString() would give the UTC day,
// which is off by one between midnight and 1/2 a.m. in Germany.

export function localDateKey(date = new Date()) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}

// new Date('YYYY-MM-DD') is UTC midnight; this gives local midnight
export function parseDateKey(key) {
    const [year, month, day] = key.split('-').map(Number);
    return new Date(year, month - 1, day);
}
