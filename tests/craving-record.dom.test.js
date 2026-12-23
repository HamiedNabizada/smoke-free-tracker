/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const fb = vi.hoisted(() => ({
    auth: { currentUser: { uid: 'u1', email: 'u1@byebyesmoke.app' } },
    setDoc: vi.fn()
}));

vi.mock('../app/js/firebase-init.js', () => ({
    auth: fb.auth,
    db: {},
    doc: (db, col, id) => `${col}/${id}`,
    setDoc: fb.setDoc,
    increment: (n) => ({ increment: n }),
    serverTimestamp: () => 'now',
    onAuthStateChanged: vi.fn(),
    signInWithEmailAndPassword: vi.fn(),
    createUserWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
    updateProfile: vi.fn(),
    getDoc: vi.fn(),
    updateDoc: vi.fn(),
    deleteDoc: vi.fn(),
    collection: vi.fn(),
    query: vi.fn(),
    where: vi.fn(),
    orderBy: vi.fn(),
    getDocs: vi.fn(),
    writeBatch: vi.fn()
}));

const { recordCraving, setCache, getCached } = await import('../app/js/firebase-auth.js');

beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 4, 3, 0, 30));
});

describe('recordCraving', () => {
    it('resolves while the write is still pending (offline)', async () => {
        fb.setDoc.mockReturnValue(new Promise(() => {}));

        await expect(recordCraving()).resolves.toBe(true);

        const [ref, data, options] = fb.setDoc.mock.calls.at(-1);
        expect(ref).toBe('craving_events/u1_2026-05-03');
        expect(data.date).toBe('2026-05-03');
        expect(data.count).toEqual({ increment: 1 });
        expect(data.hours).toEqual({ 0: { increment: 1 } });
        expect(options).toEqual({ merge: true });
    });
});
