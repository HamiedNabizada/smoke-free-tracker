import { userData, chart, setChart } from '../config.js';
import { t, isInitialized, getLocale } from '../i18n/i18n.js';
import { formatCurrency, formatDecimal } from '../i18n/formatters.js';
import { netSmokeFreeMsAt } from '../utils/smoking-phases.js';

// Helper for translation with fallback
function tr(key, fallback, params = {}) {
    if (isInitialized()) {
        const translated = t(key, params);
        if (translated !== key) return translated;
    }
    return fallback.replace(/\{(\w+)\}/g, (match, p) => params[p] !== undefined ? params[p] : match);
}

// Text and grid colors for the current theme, redraws charts that already exist
export function applyChartColors() {
    if (typeof Chart === 'undefined') return;
    const dark = document.body.classList.contains('dark-mode');
    Chart.defaults.color = dark ? '#cbd5e0' : '#555';
    Chart.defaults.borderColor = dark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)';
    Object.values(Chart.instances).forEach((instance) => {
        // Chart.js copies the axis colors when a chart is created
        Object.values(instance.config.options.scales).forEach((scale) => {
            scale.ticks.color = Chart.defaults.color;
            scale.grid.color = Chart.defaults.borderColor;
        });
        instance.update('none');
    });
}

export function updateChart(stats) {
    const ctx = document.getElementById('progressChart');

    if (!ctx) return;

    // Generate data for the last 30 days
    const labels = [];
    const moneyData = [];
    const cigaretteData = [];

    const quitDate = new Date(userData.quitDate);
    const calendarDays = Math.floor((Date.now() - quitDate) / (1000 * 60 * 60 * 24));
    const daysToShow = Math.min(calendarDays + 1, 30);

    for (let i = daysToShow - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);

        if (date < quitDate) continue;

        // Netto-Tage: Raucherphasen zählen nicht mit (Linie bleibt flach)
        const daysDiff = Math.floor(netSmokeFreeMsAt(userData.quitDate, userData.smokingPhases, date.getTime()) / (1000 * 60 * 60 * 24));
        const cigarettes = daysDiff * userData.cigarettesPerDay;
        const pricePerCigarette = userData.pricePerPack / userData.cigarettesPerPack;
        const money = cigarettes * pricePerCigarette;

        const locale = isInitialized() ? getLocale() : 'de';
        labels.push(date.toLocaleDateString(locale === 'en' ? 'en-US' : 'de-DE', { day: '2-digit', month: '2-digit' }));
        moneyData.push(money);
        cigaretteData.push(Math.floor(cigarettes));
    }

    if (chart) {
        chart.destroy();
    }

    const small = window.innerWidth < 768;
    const fontSize = small ? 11 : 12;

    // One line only: cigarettes grow in step with the money, a second line would
    // lie exactly on top of it. The tooltip shows both.
    applyChartColors();
    const newChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: tr('charts.moneySaved', 'Geld gespart (€)'),
                    data: moneyData,
                    borderColor: '#11998e',
                    backgroundColor: 'rgba(17, 153, 142, 0.15)',
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    fill: true
                }
            ]
        },
        options: {
            locale: getLocale(),
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    displayColors: false,
                    callbacks: {
                        label: (item) => [
                            `${tr('charts.moneySaved', 'Geld gespart (€)')}: ${formatCurrency(item.parsed.y)}`,
                            `${tr('charts.cigarettesNotSmoked', 'Zigaretten nicht geraucht')}: ${formatDecimal(cigaretteData[item.dataIndex])}`
                        ]
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: { size: fontSize }, maxRotation: 0, autoSkipPadding: 16 }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        font: { size: fontSize },
                        maxTicksLimit: 6,
                        callback: (value) => formatCurrency(value, Number.isInteger(value) ? 0 : 2)
                    }
                }
            }
        }
    });

    setChart(newChart);
}
