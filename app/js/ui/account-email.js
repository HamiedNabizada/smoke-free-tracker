import { getAccountEmail, requestEmailChange } from '../firebase-auth.js';
import { t } from '../i18n/i18n.js';

// Needs the signed-in user, so call it after checkAuth()
export function initializeAccountEmail() {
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
