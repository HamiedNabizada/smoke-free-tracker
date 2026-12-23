import { userData } from '../config.js';

import { healthMilestones } from '../data/milestones.js';
import { computeTimeline } from './smoking-phases.js';

/**
 * Quellen (Details in app/quellen.html):
 *   - Lebenszeit: Jackson, Jarvis & West (2025), Addiction 120(5):810-812
 *   - Umwelt: Zafeiridou et al. (2018), Environ Sci Technol 52(15):8087-8094; WHO (2022)
 *   - Teer/Nikotin: EU-Tabakproduktrichtlinie 2014/40/EU, Art. 3 (Höchstwerte, maschinell gemessen)
 *
 * Bewusst KEINE prozentualen "Erholungs"-Werte: Dafür gibt es keine Messgröße.
 * Der Gesundheitsverlauf wird über belegte Meilensteine (data/milestones.js) abgebildet.
 */

// ============================================
// LEBENSZEIT GEWONNEN
// Quelle: Jackson (2025) - Addiction Journal
// Männer: 17 Min/Zigarette, Frauen: 22 Min/Zigarette
// Durchschnitt: 20 Min (wenn Geschlecht unbekannt)
// ============================================

function calculateLifeGained(cigarettesNotSmoked, gender = 'unknown') {
    let minutesPerCigarette;

    switch (gender) {
        case 'male':
            minutesPerCigarette = 17;
            break;
        case 'female':
            minutesPerCigarette = 22;
            break;
        default:
            minutesPerCigarette = 20; // Durchschnitt
    }

    const minutesGained = cigarettesNotSmoked * minutesPerCigarette;
    const hoursGained = Math.floor(minutesGained / 60);
    const daysGained = Math.floor(hoursGained / 24);

    return {
        days: daysGained,
        hours: hoursGained % 24,
        totalHours: hoursGained,
        totalMinutes: minutesGained,
        minutesPerCigarette: minutesPerCigarette,
        source: 'Jackson (2025), Addiction Journal'
    };
}

// ============================================
// TEER UND NIKOTIN (rechnerisch)
// EU-Höchstwerte je Zigarette (2014/40/EU): 10 mg Teer, 1 mg Nikotin.
// Maschinell gemessen, nicht die tatsächlich eingeatmete Menge.
// ============================================

function calculateToxinsAvoided(cigarettesNotSmoked) {
    const nicotinePerCigarette = 1;  // mg
    const tarPerCigarette = 10;      // mg

    return {
        nicotine: cigarettesNotSmoked * nicotinePerCigarette,      // mg
        tar: cigarettesNotSmoked * tarPerCigarette,                // mg
        totalGrams: (cigarettesNotSmoked * (nicotinePerCigarette + tarPerCigarette)) / 1000
    };
}

// ============================================
// ZEIT GESPART
// Annahme: rund 5 Minuten pro Zigarette (gemessen wurden ~5,4 Min. reine Rauchdauer)
// ============================================

function calculateTimeSaved(cigarettesNotSmoked) {
    const minutesPerCigarette = 5;
    const totalMinutes = cigarettesNotSmoked * minutesPerCigarette;
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    return {
        days: totalDays,
        hours: totalHours % 24,
        totalHours: totalHours,
        totalMinutes: totalMinutes
    };
}

// ============================================
// UMWELT-STATISTIKEN
// Quellen: Zafeiridou et al. (2018), WHO (2022)
//
// CO2: ~14 g CO2-Äquivalent pro Zigarette (gesamte Lieferkette)
// Wasser: ~3,7 L pro Zigarette (gesamte Lieferkette)
// Bäume: 1 Baum pro ~300 Zigaretten (WHO-Schätzung, rechnerisch)
// ============================================

function calculateEnvironmentalImpact(cigarettesNotSmoked) {
    return {
        co2Avoided: (cigarettesNotSmoked * 14) / 1000,     // kg
        waterSaved: cigarettesNotSmoked * 3.7,              // Liter
        treesSaved: cigarettesNotSmoked / 300               // Bäume
    };
}

// ============================================
// HAUPT-FUNKTION: calculateStats()
// ============================================

// Ein Meilenstein gilt als erreicht, wenn seine typische Zeitspanne vorbei ist (m.days)
export function countReachedMilestones(days) {
    return healthMilestones.filter(m => days >= m.days).length;
}

export function calculateStats() {
    // Netto-rauchfreie Zeit: seit quit_date ohne Raucherphasen (ohne Phasen = Zeit seit quit_date)
    const timeline = computeTimeline(userData.quitDate, userData.smokingPhases);
    const totalMinutes = timeline.netMs / (1000 * 60);
    const totalHours = timeline.netMs / (1000 * 60 * 60);
    const totalDays = timeline.netMs / (1000 * 60 * 60 * 24);

    // Vermiedene Zigaretten
    const cigarettesNotSmoked = Math.floor(totalDays * userData.cigarettesPerDay);

    // Geld gespart
    const pricePerCigarette = userData.pricePerPack / userData.cigarettesPerPack;
    const moneySaved = cigarettesNotSmoked * pricePerCigarette;

    // Lebenszeit gewonnen (mit optionalem Geschlecht)
    const gender = userData.gender || 'unknown';
    const lifeGained = calculateLifeGained(cigarettesNotSmoked, gender);

    // Belegte Gesundheits-Meilensteine (aus den Meilenstein-Konten)
    const milestonesReached = healthMilestones.filter(m => timeline.accounts[m.id] >= m.days).length;

    // Schadstoffe
    const toxins = calculateToxinsAvoided(cigarettesNotSmoked);

    // Zeit gespart
    const timeSaved = calculateTimeSaved(cigarettesNotSmoked);

    // Umwelt
    const environment = calculateEnvironmentalImpact(cigarettesNotSmoked);

    return {
        // Zeit rauchfrei
        totalDays: totalDays,
        days: Math.floor(totalDays),
        hours: Math.floor(totalHours % 24),
        minutes: Math.floor(totalMinutes % 60),

        // Raucherphasen
        hasSmokingPhases: timeline.hasPhases,
        continuousDays: timeline.continuousMs / (1000 * 60 * 60 * 24),
        openSmokingPhase: timeline.openPhase,

        // Basis-Statistiken
        cigarettes: cigarettesNotSmoked,
        money: moneySaved,

        // Lebenszeit (statistischer Mittelwert, Jackson 2025)
        lifeGained: lifeGained,

        // Gesundheits-Meilensteine (Anzahl, keine Prozent)
        milestonesReached: milestonesReached,
        milestonesTotal: healthMilestones.length,
        // Höchste je erreichte Anzahl (für Erfolge, die nicht wieder verschwinden sollen)
        milestonesReachedBest: timeline.bestReached,
        milestoneAccounts: timeline.accounts,
        milestonesEverReached: timeline.everReached,

        // Schadstoffe vermieden
        toxins: toxins.totalGrams,
        toxinsDetailed: toxins,

        // Zeit gespart
        timeSaved: timeSaved,

        // Umwelt
        co2Avoided: environment.co2Avoided,
        waterSaved: environment.waterSaved,
        treesSaved: environment.treesSaved,

        // Packungen nicht gekauft
        packs: cigarettesNotSmoked / userData.cigarettesPerPack,

        // User data for display
        cigarettesPerDay: userData.cigarettesPerDay,
        pricePerCigarette: pricePerCigarette
    };
}

// ============================================
// HILFSFUNKTION: Zeit formatieren
// ============================================

export function calculateTimeRemaining(days) {
    if (days < 1) {
        const hours = Math.ceil(days * 24);
        return `${hours} Std.`;
    } else if (days < 7) {
        return `${Math.ceil(days)} Tag${Math.ceil(days) === 1 ? '' : 'en'}`;
    } else if (days < 30) {
        const weeks = Math.ceil(days / 7);
        return `${weeks} Woche${weeks === 1 ? '' : 'n'}`;
    } else if (days < 365) {
        const months = Math.ceil(days / 30);
        return `${months} Monat${months === 1 ? '' : 'en'}`;
    } else {
        const years = Math.floor(days / 365);
        return `${years} Jahr${years === 1 ? '' : 'en'}`;
    }
}
