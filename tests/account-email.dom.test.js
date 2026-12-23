/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const fb = vi.hoisted(() => ({
    auth: { currentUser: null }, reauth: vi.fn(), verify: vi.fn(), reset: vi.fn(), signIn: vi.fn()
}));

vi.mock('../app/js/firebase-init.js', () => ({
    auth: fb.auth,
    db: {},
    reauthenticateWithCredential: fb.reauth,
    verifyBeforeUpdateEmail: fb.verify,
    sendPasswordResetEmail: fb.reset,
    signInWithEmailAndPassword: fb.signIn,
    EmailAuthProvider: { credential: (email, password) => ({ email, password }) },
    updatePassword: vi.fn(),
    doc: vi.fn(), getDoc: vi.fn(), setDoc: vi.fn(), updateDoc: vi.fn(), collection: vi.fn(),
    query: vi.fn(), where: vi.fn(), getDocs: vi.fn(), writeBatch: vi.fn(), serverTimestamp: vi.fn(),
    increment: vi.fn(), onAuthStateChanged: vi.fn(),
    createUserWithEmailAndPassword: vi.fn(), signOut: vi.fn(), updateProfile: vi.fn()
}));

const { startDemo, loginUser, requestPasswordReset } = await import('../app/js/firebase-auth.js');
const { initializeAccountEmail } = await import('../app/js/ui/account-email.js');
const { initializeI18n, t } = await import('../app/js/i18n/i18n.js');

const user = { uid: 'u1', email: 'anna@byebyesmoke.app' };
const message = () => document.getElementById('changeEmailMessage').textContent;
const status = () => document.getElementById('accountEmailStatus').textContent;

async function submit(email, password = 'geheim') {
    document.getElementById('newEmail').value = email;
    document.getElementById('emailPassword').value = password;
    document.getElementById('changeEmailForm').dispatchEvent(new Event('submit', { cancelable: true }));
    await new Promise((resolve) => setTimeout(resolve));
}

beforeEach(async () => {
    sessionStorage.clear();
    await initializeI18n();
    fb.auth.currentUser = user;
    [fb.reauth, fb.verify, fb.reset].forEach((fn) => fn.mockReset().mockResolvedValue());
    fb.signIn.mockReset().mockResolvedValue({ user });
    window.alert = vi.fn();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    document.body.innerHTML = `
        <p id="accountEmailStatus"></p>
        <form id="changeEmailForm">
            <input type="email" id="newEmail"><input id="emailPassword"><button type="submit"></button>
        </form>
        <p id="changeEmailMessage"></p>`;
    initializeAccountEmail();
});

describe('E-Mail-Adresse hinterlegen', () => {
    it('zeigt die technische Adresse nicht als hinterlegte an', () => {
        expect(status()).toBe(t('settings.accountEmail.none'));
        fb.auth.currentUser = { uid: 'u1', email: 'anna@example.org' };
        initializeAccountEmail();
        expect(status()).toContain('anna@example.org');
    });

    it('prüft das Passwort und schickt dann den Bestätigungslink', async () => {
        await submit(' anna@example.org ');
        expect(fb.reauth).toHaveBeenCalledWith(user, { email: user.email, password: 'geheim' });
        expect(fb.verify).toHaveBeenCalledWith(user, 'anna@example.org');
        expect(message()).toBe(t('settings.accountEmail.sent'));
    });

    it('schickt nichts bei falschem Passwort oder ungültiger Adresse', async () => {
        await submit('keine-adresse');
        expect(message()).toBe(t('settings.accountEmail.invalid'));
        expect(fb.reauth).not.toHaveBeenCalled();

        fb.reauth.mockRejectedValue({ code: 'auth/invalid-credential' });
        await submit('anna@example.org', 'falsch');
        expect(message()).toBe(t('settings.accountEmail.wrongPassword'));
        expect(fb.verify).not.toHaveBeenCalled();
    });

    it('ist in der Demo gesperrt', async () => {
        startDemo();
        await submit('anna@example.org');
        expect(window.alert).toHaveBeenCalled();
        expect(fb.verify).not.toHaveBeenCalled();
    });
});

describe('Hinweis auf der Übersicht', () => {
    const setup = () => {
        document.body.innerHTML = `
            <div id="emailHintCard" class="phase-hidden"><button id="emailHintAdd"></button><button id="emailHintDismiss"></button></div>
            <button id="settingsBtn"></button><details id="accountEmailDetails"></details>`;
        initializeAccountEmail();
        return document.getElementById('emailHintCard');
    };
    beforeEach(() => localStorage.removeItem('email_hint_dismissed'));

    it('erscheint ohne Adresse und bleibt nach dem Wegklicken weg', () => {
        const card = setup();
        expect(card.classList.contains('phase-hidden')).toBe(false);
        document.getElementById('emailHintDismiss').click();
        expect(card.classList.contains('phase-hidden')).toBe(true);
        expect(setup().classList.contains('phase-hidden')).toBe(true);
    });

    it('kommt nicht direkt nach der Registrierung', () => {
        fb.auth.currentUser = { ...user, metadata: { creationTime: new Date().toUTCString() } };
        expect(setup().classList.contains('phase-hidden')).toBe(true);
        fb.auth.currentUser = { ...user, metadata: { creationTime: new Date(Date.now() - 4 * 86400000).toUTCString() } };
        expect(setup().classList.contains('phase-hidden')).toBe(false);
    });

    it('erscheint nicht mit hinterlegter Adresse und nicht in der Demo', () => {
        fb.auth.currentUser = { uid: 'u1', email: 'anna@example.org' };
        expect(setup().classList.contains('phase-hidden')).toBe(true);
        fb.auth.currentUser = user;
        startDemo();
        expect(setup().classList.contains('phase-hidden')).toBe(true);
    });
});

describe('Anmelden und Zurücksetzen', () => {
    it('nimmt Benutzername und E-Mail-Adresse an', async () => {
        await loginUser('anna', 'x');
        await loginUser('anna@example.org', 'x');
        expect(fb.signIn.mock.calls.map((call) => call[1])).toEqual(['anna@konto.byebyesmoke.de', 'anna@example.org']);
    });

    it('findet auch ältere Konten, probiert bei anderen Fehlern aber nicht weiter', async () => {
        fb.signIn.mockRejectedValueOnce({ code: 'auth/invalid-credential' });
        await loginUser('anna', 'x');
        expect(fb.signIn.mock.calls.map((call) => call[1])).toEqual(['anna@konto.byebyesmoke.de', 'anna@byebyesmoke.app']);

        fb.signIn.mockReset().mockRejectedValue({ code: 'auth/network-request-failed' });
        await expect(loginUser('anna', 'x')).rejects.toThrow();
        expect(fb.signIn).toHaveBeenCalledTimes(1);
    });

    it('weist nur beim Benutzernamen auf die hinterlegte Adresse hin', async () => {
        fb.signIn.mockRejectedValue({ code: 'auth/invalid-credential' });
        await expect(loginUser('anna', 'x')).rejects.toThrow(t('auth.useEmailHint'));
        await expect(loginUser('anna@example.org', 'x')).rejects.toThrow(new Error(t('auth.invalidCredentials')));
    });

    it('verrät beim Zurücksetzen nicht, ob es das Konto gibt', async () => {
        fb.reset.mockRejectedValue({ code: 'auth/user-not-found' });
        expect(await requestPasswordReset('fremd@example.org')).toEqual({ success: true });
        fb.reset.mockRejectedValue({ code: 'auth/network-request-failed' });
        expect(await requestPasswordReset('fremd@example.org')).toEqual({ success: false, error: 'offline' });
    });
});
