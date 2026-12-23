/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const fb = vi.hoisted(() => ({ auth: { currentUser: null }, signOut: vi.fn(async () => {}), user: null }));
vi.mock('../app/js/firebase-init.js', () => ({
    auth: fb.auth,
    db: {},
    signOut: fb.signOut,
    onAuthStateChanged: (auth, cb) => { setTimeout(() => cb(fb.user)); return () => {}; },
    getDoc: vi.fn(() => { throw new Error('kein Netzwerk in der Demo'); }),
    doc: vi.fn()
}));

const { startDemo, isDemoMode, checkAuth, getUserData, getCurrentUserId, registerUser } = await import('../app/js/firebase-auth.js');

beforeEach(() => {
    sessionStorage.clear();
    fb.auth.currentUser = null;
    fb.user = null;
    fb.signOut.mockClear();
});

describe('Demo ohne Konto', () => {
    it('läuft mit Beispieldaten und ohne Firebase-Zugriff', async () => {
        startDemo();
        expect(isDemoMode()).toBe(true);
        expect((await checkAuth()).uid).toBe('demo');
        expect((await getUserData()).cigarettes_per_day).toBe(15);
    });

    it('verdeckt in diesem Tab ein angemeldetes Konto', () => {
        fb.auth.currentUser = { uid: 'echt', email: 'x@byebyesmoke.app' };
        expect(getCurrentUserId()).toBe('echt');
        startDemo();
        expect(getCurrentUserId()).toBe('demo');
    });

    it('führt alte Sitzungen des geteilten Demo-Kontos in die lokale Demo', async () => {
        fb.user = { uid: 'alt', email: 'demo@byebyesmoke.app' };
        expect((await checkAuth()).uid).toBe('demo');
        expect(fb.signOut).toHaveBeenCalled();
        expect(isDemoMode()).toBe(true);
    });

    it('gibt den Namen "demo" nicht frei', async () => {
        await expect(registerUser('Demo', 'geheim123', {})).rejects.toThrow('vergeben');
    });
});
