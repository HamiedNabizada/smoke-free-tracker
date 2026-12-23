/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const fb = vi.hoisted(() => ({
    auth: { currentUser: null },
    log: [],
    cravings: 0,
    reauth: vi.fn(),
    setDoc: vi.fn(async () => {})
}));

vi.mock('../app/js/firebase-init.js', () => ({
    auth: fb.auth,
    db: {},
    doc: (db, col, id) => `${col}/${id}`,
    getDoc: async () => ({ exists: () => true, data: () => ({ username: 'u1' }) }),
    getDocs: async () => ({ docs: Array.from({ length: fb.cravings }, (_, i) => ({ ref: `craving_events/${i}` })) }),
    writeBatch: () => {
        const refs = [];
        return { delete: (ref) => refs.push(ref), commit: async () => fb.log.push(refs) };
    },
    reauthenticateWithCredential: fb.reauth,
    EmailAuthProvider: { credential: vi.fn() },
    setDoc: fb.setDoc,
    collection: vi.fn(),
    query: vi.fn(),
    where: vi.fn(),
    onAuthStateChanged: vi.fn(),
    signInWithEmailAndPassword: vi.fn(),
    createUserWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
    updateProfile: vi.fn(),
    updateDoc: vi.fn(),
    increment: vi.fn(),
    serverTimestamp: vi.fn()
}));

const { deleteAccount } = await import('../app/js/firebase-auth.js');

async function runDelete() {
    const result = deleteAccount();
    document.querySelector('#reauthPassword').value = 'secret';
    document.querySelector('#reauthForm').dispatchEvent(new Event('submit', { cancelable: true }));
    return result;
}

beforeEach(() => {
    fb.log.length = 0;
    fb.cravings = 0;
    fb.reauth.mockReset().mockResolvedValue();
    fb.setDoc.mockClear();
    fb.auth.currentUser = { uid: 'u1', email: 'u1@byebyesmoke.app', delete: vi.fn(async () => {}) };
    window.confirm = () => true;
    window.alert = vi.fn();
    vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('deleteAccount', () => {
    it('deletes nothing when reauthentication fails', async () => {
        fb.reauth.mockRejectedValue({ code: 'auth/invalid-credential' });

        await expect(runDelete()).resolves.toBe(false);

        expect(fb.log).toEqual([]);
        expect(fb.auth.currentUser.delete).not.toHaveBeenCalled();
    });

    it('splits large deletions into batches, user document last', async () => {
        fb.cravings = 1000;

        await expect(runDelete()).resolves.toBe(true);

        expect(fb.log.map(refs => refs.length)).toEqual([500, 500, 1]);
        expect(fb.log[2]).toEqual(['users/u1']);
        expect(fb.auth.currentUser.delete).toHaveBeenCalled();
    });

    it('restores the user document if the account cannot be deleted', async () => {
        fb.auth.currentUser.delete = vi.fn(async () => { throw new Error('network'); });

        await expect(runDelete()).resolves.toBe(false);

        expect(fb.setDoc).toHaveBeenCalledWith('users/u1', { username: 'u1' });
    });
});
