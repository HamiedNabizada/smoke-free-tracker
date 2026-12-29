// Karte für die ersten 14 Tage. Texte: i18n firstWeeks.day1 ... day14
// Belege stehen in quellen.html#erste-zwei-wochen. Die Verteilung auf die Tage ist redaktionell.
export const firstWeekSources = [
    'McCarthy et al. 2006',
    'Jaehne et al. 2015; Swanson et al. 1997',
    'Singh et al. 2026',
    'Hatsukami et al. 1993',
    'Hughes 2007',
    'Kahler et al. 2010',
    'Shiffman et al. 1996',
    'Hughes et al. 2004',
    'Shiffman et al. 1996',
    'Taylor et al. 2021 (Cochrane)',
    'McRobbie et al. 2004',
    'Hajek et al. 2003',
    'Shiffman et al. 1997',
    'Kenford et al. 1994'
];

/** Tag 1 bis 14 seit der letzten Zigarette, sonst null */
export function getFirstWeeksDay(continuousMs) {
    if (!(continuousMs > 0)) return null;
    const day = Math.floor(continuousMs / 86400000) + 1;
    return day <= firstWeekSources.length ? day : null;
}
