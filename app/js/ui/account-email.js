import { getAccountEmail, getCurrentUser, isDemoMode, requestEmailChange } from '../firebase-auth.js';
import { t } from '../i18n/i18n.js';

const HINT_KEY = 'email_hint_dismissed';
const HINT_AFTER_MS = 3 * 24 * 60 * 60 * 1000;

// One-time hint on the overview for accounts without an email address
function initializeEmailHint() {
    const card = document.getElementById('emailHintCard');
    if (!card || isDemoMode() || getAccountEmail() || localStorage.getItem(HINT_KEY)) return;

    // Not right after signing up
    const created = Date.parse(getCurrentUser()?.metadata?.creationTime);
    if (Date.now() - created < HINT_AFTER_MS) return;

    const dismiss = () => {
        localStorage.setItem(HINT_KEY, '1');
        card.classList.add('phase-hidden');
    };
    document.getElementById('emailHintDismiss').addEventListener('click', dismiss);
    document.getElementById('emailHintAdd').addEventListener('click', () => {
        dismiss();
        document.getElementById('accountEmailDetails').open = true;
        document.getElementById('settingsBtn').click();
    });
    card.classList.remove('phase-hidden');
}

// Needs the signed-in user, so call it after checkAuth()
export function initializeAccountEmail() {
    initializeEmailHint();

    const form = document.getElementById('changeEmailForm');
    if (!form) return;

    const email = document.getElementById('newEmail');
    const password = document.getElementById('emailPassword');
    const message = document.getElementById('changeEmailMessage');
    const button = form.querySelector('button[type="submit"]');

    const stored = getAccountEmail();
    document.getElementById('accountEmailStatus').textContent = stored
        ? t('settings.accountEmail.current', { email: stored })
        : t('settings.accountEmail.none');

    const show = (key, isError) => {
        message.textContent = t(`settings.accountEmail.${key}`);
        message.classList.toggle('error', isError);
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        message.textContent = '';

        email.value = email.value.trim();
        if (!email.value || !email.checkValidity()) return show('invalid', true);

        button.disabled = true;
        const result = await requestEmailChange(password.value, email.value);
        button.disabled = false;

        if (result.success) {
            form.reset();
            show('sent', false);
        } else if (result.error) {
            show(result.error, true);
        }
    });
}
