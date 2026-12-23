/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const fb = vi.hoisted(() => ({ auth: { currentUser: null }, reauth: vi.fn(), update: vi.fn() }));

vi.mock('../app/js/firebase-init.js', () => ({
    auth: fb.auth,
    db: {},
    reauthenticateWithCredential: fb.reauth,
    updatePassword: fb.update,
    EmailAuthProvider: { credential: (email, password) => ({ email, password }) },
    doc: vi.fn(), getDoc: vi.fn(), setDoc: vi.fn(), updateDoc: vi.fn(), collection: vi.fn(),
    query: vi.fn(), where: vi.fn(), getDocs: vi.fn(), writeBatch: vi.fn(), serverTimestamp: vi.fn(),
    increment: vi.fn(), onAuthStateChanged: vi.fn(), signInWithEmailAndPassword: vi.fn(),
    createUserWithEmailAndPassword: vi.fn(), signOut: vi.fn(), updateProfile: vi.fn()
}));

const { startDemo } = await import('../app/js/firebase-auth.js');
const { initializeChangePassword } = await import('../app/js/ui/change-password.js');
const { initializeI18n, t } = await import('../app/js/i18n/i18n.js');

const user = { uid: 'u1', email: 'u1@byebyesmoke.app' };
const message = () => document.getElementById('changePasswordMessage').textContent;

async function submit(current, next, repeat = next) {
    document.getElementById('currentPassword').value = current;
    document.getElementById('newPassword').value = next;
    document.getElementById('repeatPassword').value = repeat;
    document.getElementById('changePasswordForm').dispatchEvent(new Event('submit', { cancelable: true }));
    await new Promise((resolve) => setTimeout(resolve));
}

beforeEach(async () => {
    sessionStorage.clear();
    await initializeI18n();
    fb.auth.currentUser = user;
    fb.reauth.mockReset().mockResolvedValue();
    fb.update.mockReset().mockResolvedValue();
    window.alert = vi.fn();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    document.body.innerHTML = `
        <form id="changePasswordForm">
            <input id="currentPassword"><input id="newPassword"><input id="repeatPassword">
            <button type="submit"></button>
        </form>
        <p id="changePasswordMessage"></p>`;
    initializeChangePassword();
});

describe('Passwort ändern', () => {
    it('prüft das aktuelle Passwort und setzt dann das neue', async () => {
        await submit('altes1', 'neues1');

        expect(fb.reauth).toHaveBeenCalledWith(user, { email: user.email, password: 'altes1' });
        expect(fb.update).toHaveBeenCalledWith(user, 'neues1');
        expect(message()).toBe(t('settings.password.success'));
        expect(document.getElementById('newPassword').value).toBe('');
    });

    it('ändert nichts bei falschem aktuellem Passwort', async () => {
        fb.reauth.mockRejectedValue({ code: 'auth/invalid-credential' });
        await submit('falsch', 'neues1');

        expect(fb.update).not.toHaveBeenCalled();
        expect(message()).toBe(t('settings.password.wrongPassword'));
    });

    it('lehnt zu kurze und ungleiche Passwörter ab, ohne Firebase zu fragen', async () => {
        await submit('altes1', 'kurz');
        expect(message()).toBe(t('settings.password.tooShort'));
        await submit('altes1', 'neues1', 'neues2');
        expect(message()).toBe(t('settings.password.mismatch'));
        expect(fb.reauth).not.toHaveBeenCalled();
    });

    it('ist in der Demo gesperrt', async () => {
        startDemo();
        await submit('altes1', 'neues1');
        expect(window.alert).toHaveBeenCalled();
        expect(fb.reauth).not.toHaveBeenCalled();
    });
});
