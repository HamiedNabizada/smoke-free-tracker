import { changePassword } from '../firebase-auth.js';
import { t } from '../i18n/i18n.js';

export function initializeChangePassword() {
    const form = document.getElementById('changePasswordForm');
    if (!form) return;

    const current = document.getElementById('currentPassword');
    const next = document.getElementById('newPassword');
    const repeat = document.getElementById('repeatPassword');
    const message = document.getElementById('changePasswordMessage');
    const button = form.querySelector('button[type="submit"]');

    const show = (key, isError) => {
        message.textContent = t(`settings.password.${key}`);
        message.classList.toggle('error', isError);
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        message.textContent = '';

        if (next.value.length < 6) return show('tooShort', true);
        if (next.value !== repeat.value) return show('mismatch', true);

        button.disabled = true;
        const result = await changePassword(current.value, next.value);
        button.disabled = false;

        if (result.success) {
            form.reset();
            show('success', false);
        } else if (result.error) {
            show(result.error, true);
        }
    });
}
