/**
 * Login Page Script
 */

import { checkRateLimit, recordFailedAttempt, recordSuccessfulAttempt, formatRemainingTime } from './utils/rate-limiter.js';
import { loginUser, requestPasswordReset, startDemo } from './firebase-auth.js';
import { t, isInitialized, initializeI18n } from './i18n/i18n.js';

initializeI18n();

// Helper for translation with fallback
function tr(key, fallback, params = {}) {
    if (isInitialized()) {
        const translated = t(key, params);
        if (translated !== key) return translated;
    }
    return fallback.replace(/\{(\w+)\}/g, (match, p) => params[p] !== undefined ? params[p] : match);
}

const form = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');
const loginBtn = document.getElementById('loginBtn');
const demoBtn = document.getElementById('demoBtn');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Rate Limiting prüfen
    const rateLimitCheck = checkRateLimit('login');
    if (!rateLimitCheck.allowed) {
        const timeRemaining = formatRemainingTime(rateLimitCheck.remainingMinutes);
        errorMessage.textContent = tr('login.tooManyAttempts', 'Zu viele Login-Versuche. Bitte warte {time}.', { time: timeRemaining });
        errorMessage.style.display = 'block';
        return;
    }

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    errorMessage.style.display = 'none';
    loginBtn.disabled = true;
    loginBtn.textContent = tr('login.loggingIn', 'Anmelden...');

    try {
        await loginUser(username, password);
        recordSuccessfulAttempt('login');
        window.location.href = 'index.html';
    } catch (error) {
        recordFailedAttempt('login');

        // Prüfe erneut ob jetzt locked out
        const newCheck = checkRateLimit('login');
        if (!newCheck.allowed) {
            const timeRemaining = formatRemainingTime(newCheck.remainingMinutes);
            errorMessage.textContent = tr('login.tooManyFailed', 'Zu viele fehlgeschlagene Versuche. Bitte warte {time}.', { time: timeRemaining });
        } else {
            errorMessage.textContent = error.message + ` (${tr('login.attemptsRemaining', '{count} Versuche übrig', { count: newCheck.remainingAttempts })})`;
        }

        errorMessage.style.display = 'block';
        loginBtn.disabled = false;
        loginBtn.textContent = tr('login.button', 'Anmelden');
    }
});

const resetForm = document.getElementById('resetForm');
const resetMessage = document.getElementById('resetMessage');

resetForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('resetEmail');
    const button = resetForm.querySelector('button');
    const show = (key, isError) => {
        resetMessage.textContent = t(`login.reset.${key}`);
        resetMessage.classList.toggle('error', isError);
    };

    input.value = input.value.trim();
    if (!input.value || !input.checkValidity()) return show('invalid', true);

    button.disabled = true;
    const result = await requestPasswordReset(input.value);
    button.disabled = false;
    show(result.success ? 'sent' : result.error, !result.success);
});

// Demo läuft ohne Konto, nur mit Beispieldaten
demoBtn.addEventListener('click', () => {
    startDemo();
    window.location.href = 'index.html';
});
