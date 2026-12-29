// Mein Nikotinersatz: Produkt und Termin der nächsten Stufe, nur auf diesem Gerät gespeichert.
// Keine eigenen Stufenpläne: Sie unterscheiden sich je nach Marke, es gilt die Packungsbeilage.
import { getCurrentUser } from '../firebase-auth.js';
import { localDateKey } from '../utils/date.js';
import { t, getLocale } from '../i18n/i18n.js';

const storageKey = () => `nicotine_plan_${getCurrentUser()?.uid ?? 'demo'}`;

export function readPlan() {
    try {
        const plan = JSON.parse(localStorage.getItem(storageKey()));
        return plan && plan.product && /^\d{4}-\d{2}-\d{2}$/.test(plan.next) ? plan : null;
    } catch {
        return null;
    }
}

/** Ganze Tage bis zum Termin, 0 = heute, negativ = vorbei */
export function daysUntil(day, now = new Date()) {
    const utc = (key) => Date.parse(`${key}T00:00Z`);
    return Math.round((utc(day) - utc(localDateKey(now))) / 86400000);
}

export function updateNicotinePlan(now = new Date()) {
    const status = document.getElementById('nicotinePlanStatus');
    if (!status) return;

    const plan = readPlan();
    const days = plan ? daysUntil(plan.next, now) : null;
    const due = plan !== null && days <= 0;

    status.classList.toggle('phase-hidden', !plan);
    document.getElementById('nicotinePlanDelete').classList.toggle('phase-hidden', !plan);
    if (plan) {
        const date = new Date(`${plan.next}T12:00`).toLocaleDateString(getLocale(), { dateStyle: 'long' });
        const key = due ? 'due' : days === 1 ? 'tomorrow' : 'upcoming';
        status.textContent = t(`nicotinePlan.${key}`, { product: plan.product, date, days });
    }

    const reminder = document.getElementById('nicotineDueCard');
    reminder.classList.toggle('phase-hidden', !due);
    if (due) document.getElementById('nicotineDueText').textContent = t('nicotinePlan.dueText', { product: plan.product });
}

export function initializeNicotinePlan() {
    const form = document.getElementById('nicotinePlanForm');
    if (!form) return;

    const product = document.getElementById('nicotineProduct');
    const next = document.getElementById('nicotineNext');
    const message = document.getElementById('nicotinePlanMessage');

    const plan = readPlan();
    if (plan) {
        product.value = plan.product;
        next.value = plan.next;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        product.value = product.value.trim();
        if (!product.value || !next.value || daysUntil(next.value) < 1) {
            message.textContent = t('nicotinePlan.invalid');
            return;
        }
        localStorage.setItem(storageKey(), JSON.stringify({ product: product.value, next: next.value }));
        message.textContent = t('nicotinePlan.saved');
        updateNicotinePlan();
    });

    document.getElementById('nicotinePlanDelete').addEventListener('click', () => {
        localStorage.removeItem(storageKey());
        form.reset();
        message.textContent = t('nicotinePlan.deleted');
        updateNicotinePlan();
    });

    document.getElementById('nicotineDueBtn').addEventListener('click', () => {
        document.getElementById('tab-help').click();
        document.getElementById('nicotinePlanCard').scrollIntoView();
        next.focus({ preventScroll: true });
    });

    updateNicotinePlan();
}
