// Firebase Authentication Helper Functions (Modular API)

import { t, isInitialized, getLocale } from './i18n/i18n.js';
import { localDateKey, parseDateKey } from './utils/date.js';

// Helper for translation with fallback
function tr(key, fallback, params = {}) {
    if (isInitialized()) {
        const translated = t(key, params);
        if (translated !== key) return translated;
    }
    return fallback.replace(/\{(\w+)\}/g, (match, p) => params[p] !== undefined ? params[p] : match);
}

import {
  auth,
  db,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  verifyBeforeUpdateEmail,
  sendPasswordResetEmail,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  writeBatch,
  serverTimestamp,
  increment
} from './firebase-init.js';

// ============================================
// Simple in-memory cache to reduce Firebase reads
// ============================================
const _cache = new Map();
const CACHE_TTL = {
    USER_DATA: 10 * 60 * 1000,      // 10 min
    CRAVING_TODAY: 30 * 1000,       // 30 sec
    CRAVING_HISTORY: 2 * 60 * 1000  // 2 min
};

function getCached(key) {
    const entry = _cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiry) {
        _cache.delete(key);
        return null;
    }
    return entry.value;
}

function setCache(key, value, ttl) {
    _cache.set(key, { value, expiry: Date.now() + ttl });
}

function invalidateCache(key) {
    _cache.delete(key);
}

function invalidateCachePrefix(prefix) {
    for (const key of _cache.keys()) {
        if (key.startsWith(prefix)) _cache.delete(key);
    }
}

function clearUserCache() {
    _cache.clear();
}

// ============================================
// Write rate limiting to reduce Firebase costs
// ============================================
const WRITE_LIMITS = {
    settings: 5,      // Max 5 settings changes per day
    goals: 5,         // Max 5 goal changes per day
    craving: 30,      // Max 30 cravings per day
    notifications: 5  // Max 5 notification toggles per day
};

function getWriteCountKey(type) {
    const today = localDateKey();
    return `write_count_${type}_${today}`;
}

function getWriteCount(type) {
    try {
        const key = getWriteCountKey(type);
        const stored = localStorage.getItem(key);
        return stored ? parseInt(stored, 10) : 0;
    } catch (e) {
        return 0;
    }
}

function incrementWriteCount(type) {
    try {
        const key = getWriteCountKey(type);
        const current = getWriteCount(type);
        localStorage.setItem(key, (current + 1).toString());
    } catch (e) {
        // Ignore localStorage errors
    }
}

function checkWriteLimit(type, useToast = false) {
    const current = getWriteCount(type);
    const limit = WRITE_LIMITS[type] || 10;

    // Limit reached
    if (current >= limit) {
        if (useToast) {
            showToast(tr('rateLimit.limitReachedToast', 'Tageslimit erreicht ({limit}x). Versuche es morgen wieder.', { limit }), 5000, 'warning');
        } else {
            alert(tr('rateLimit.limitReachedAlert', 'Du hast das Tageslimit für diese Aktion erreicht ({limit}x pro Tag).\n\nVersuche es morgen wieder.', { limit }));
        }
        return false;
    }

    // Warning at second-to-last attempt
    if (current === limit - 1) {
        if (useToast) {
            showToast(tr('rateLimit.lastChangeToast', 'Letzte Änderung für heute - App bleibt so kostenlos!'), 4000, 'info');
        } else {
            alert(tr('rateLimit.lastChangeAlert', 'Hinweis: Das ist deine letzte Änderung für heute.\n\nUm die App kostenlos zu halten, ist die Anzahl der Speichervorgänge pro Tag begrenzt ({limit}x).', { limit }));
        }
    }

    return true;
}

// Track if craving limit toast was shown this session
let _cravingLimitToastShown = false;

// Toast notification types and colors
const TOAST_TYPES = {
    info: { bg: 'rgba(0, 0, 0, 0.85)', icon: 'i' },
    success: { bg: 'rgba(34, 139, 34, 0.9)', icon: '✓' },
    warning: { bg: 'rgba(255, 165, 0, 0.9)', icon: '!' },
    error: { bg: 'rgba(220, 53, 69, 0.9)', icon: '✕' }
};

// Toast notification for non-blocking messages
function showToast(message, duration = 4000, type = 'info') {
    // Remove existing toast if any
    const existing = document.getElementById('appToast');
    if (existing) existing.remove();

    const config = TOAST_TYPES[type] || TOAST_TYPES.info;

    const toast = document.createElement('div');
    toast.id = 'appToast';
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: ${config.bg};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 10000;
        max-width: 90%;
        text-align: center;
        animation: fadeIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    toast.innerHTML = `<span style="font-size: 16px;">${config.icon}</span><span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Show error toast with retry option for network errors
function showErrorToast(message, isNetworkError = false) {
    if (isNetworkError && !navigator.onLine) {
        showToast(tr('network.noConnection', 'Keine Internetverbindung'), 5000, 'warning');
    } else {
        showToast(message, 4000, 'error');
    }
}

// Network error detection
function isNetworkError(error) {
    return error.code === 'unavailable' ||
           error.message?.includes('network') ||
           error.message?.includes('Failed to fetch') ||
           !navigator.onLine;
}

// Offline indicator
let offlineIndicator = null;

function updateOnlineStatus() {
    if (!navigator.onLine) {
        if (!offlineIndicator) {
            offlineIndicator = document.createElement('div');
            offlineIndicator.id = 'offlineIndicator';
            offlineIndicator.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                background: #ff6b6b;
                color: white;
                text-align: center;
                padding: 8px;
                font-size: 13px;
                z-index: 10001;
            `;
            offlineIndicator.textContent = tr('network.offlineWarning', 'Offline - Eingaben werden übertragen, sobald du wieder verbunden bist');
            document.body.prepend(offlineIndicator);
        }
    } else {
        if (offlineIndicator) {
            offlineIndicator.remove();
            offlineIndicator = null;
            showToast(tr('network.backOnline', 'Wieder online'), 2000, 'success');
        }
    }
}

// Listen for online/offline events
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
// Check initial state
document.addEventListener('DOMContentLoaded', updateOnlineStatus);

// Global error handler for unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled error:', event.reason);
    if (isNetworkError(event.reason)) {
        showErrorToast(tr('network.connectionProblem', 'Verbindungsproblem'), true);
    }
});

// ============================================
// Demo mode helpers
// ============================================
const DEMO_EMAIL = 'demo@byebyesmoke.app';

const DEMO_KEY = 'demoMode';
const DEMO_USER = { uid: 'demo', email: DEMO_EMAIL, displayName: 'Demo' };

// The demo runs without an account: a flag for this tab and the sample data below
function isDemoMode() {
  try {
    return sessionStorage.getItem(DEMO_KEY) === '1';
  } catch (e) {
    return false;
  }
}

function startDemo() {
  clearUserCache();
  sessionStorage.setItem(DEMO_KEY, '1');
}

function endDemo() {
  clearUserCache();
  try {
    sessionStorage.removeItem(DEMO_KEY);
  } catch (e) {
    // Ignore sessionStorage errors
  }
}

// Demo user or signed-in Firebase user
function getCurrentUser() {
  return isDemoMode() ? DEMO_USER : auth.currentUser;
}

// index.html?demo=1 opens the demo directly (link on the landing page)
const pageUrl = new URL(window.location.href);
if (pageUrl.searchParams.get('demo') === '1') {
  startDemo();
  pageUrl.searchParams.delete('demo');
  window.history.replaceState(null, '', pageUrl);
}

function blockDemoWrite(operation = 'Diese Aktion') {
  if (isDemoMode()) {
    alert(tr('demo.actionBlocked', '{operation} ist im Test-Modus nicht möglich.\n\nRegistriere dich kostenlos, um alle Funktionen zu nutzen!', { operation }));
    return true;
  }
  return false;
}

function getDemoQuitDate() {
  const date = new Date();
  date.setDate(date.getDate() - 30);
  return date.toISOString();
}

const DEMO_USER_DATA = {
  quit_date: getDemoQuitDate(),
  cigarettes_per_day: 15,
  price_per_pack: 8,
  cigarettes_per_pack: 20,
  notifications_enabled: false,
  milestones_enabled: false,
  daily_motivation_enabled: false
};

function getDemoCravingEvents() {
  function getDateDaysAgo(days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return localDateKey(date);
  }

  return [
    { date: getDateDaysAgo(1), count: 3 },
    { date: getDateDaysAgo(2), count: 5 },
    { date: getDateDaysAgo(3), count: 2 },
    { date: getDateDaysAgo(5), count: 4 },
    { date: getDateDaysAgo(7), count: 6 },
    { date: getDateDaysAgo(10), count: 3 },
    { date: getDateDaysAgo(14), count: 2 },
    { date: getDateDaysAgo(21), count: 1 }
  ];
}

// ============================================
// Auth functions
// ============================================

// Firebase needs an email per account. Without a real one it is built from the username.
const PLACEHOLDER_DOMAIN = '@byebyesmoke.app';

function toLoginEmail(usernameOrEmail) {
  return usernameOrEmail.includes('@') ? usernameOrEmail : usernameOrEmail + PLACEHOLDER_DOMAIN;
}

// Check if user is authenticated
async function checkAuth() {
  if (isDemoMode()) return DEMO_USER;

  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email === DEMO_EMAIL) {
        // Session of the former shared demo account: continue in the local demo
        unsubscribe();
        startDemo();
        signOut(auth);
        resolve(DEMO_USER);
        return;
      }
      if (!user) {
        // Not logged in - redirect to login page
        if (!window.location.pathname.includes('login.html') &&
            !window.location.pathname.includes('register.html')) {
          window.location.href = 'login.html';
        }
        resolve(null);
      } else {
        resolve(user);
      }
    });
  });
}

// Register new user
async function registerUser(username, password, userData) {
  // Reserved: this address belonged to the former demo account
  if (username.toLowerCase() === 'demo') {
    throw new Error(tr('auth.usernameTaken', 'Benutzername bereits vergeben'));
  }

  try {
    // Create user with email-like username (Firebase requires email format)
    const email = toLoginEmail(username);
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    endDemo();

    // Update display name
    await updateProfile(user, {
      displayName: username
    });

    // Save user data to Firestore
    await setDoc(doc(db, 'users', user.uid), {
      username: username,
      quit_date: userData.quit_date,
      cigarettes_per_day: userData.cigarettes_per_day,
      price_per_pack: userData.price_per_pack,
      cigarettes_per_pack: userData.cigarettes_per_pack,
      created_at: serverTimestamp()
    });

    return { success: true, user: user };
  } catch (error) {
    console.error('Registration error:', error);
    let message = tr('auth.registerFailed', 'Registrierung fehlgeschlagen');

    if (error.code === 'auth/email-already-in-use') {
      message = tr('auth.usernameTaken', 'Benutzername bereits vergeben');
    } else if (error.code === 'auth/weak-password') {
      message = tr('auth.passwordWeak', 'Passwort zu schwach (mindestens 6 Zeichen)');
    }

    throw new Error(message);
  }
}

// Login user
async function loginUser(username, password) {
  try {
    const email = toLoginEmail(username);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    endDemo();
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error('Login error:', error);
    let message = tr('auth.loginFailed', 'Login fehlgeschlagen');

    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      message = tr('auth.invalidCredentials', 'Benutzername, E-Mail-Adresse oder Passwort ist falsch.');
      if (!username.includes('@')) {
        message += ' ' + tr('auth.useEmailHint', 'Falls du eine E-Mail-Adresse hinterlegt hast, melde dich mit ihr an.');
      }
    } else if (error.code === 'auth/invalid-email') {
      message = tr('auth.invalidUsername', 'Ungültiger Benutzername');
    }

    throw new Error(message);
  }
}

// Logout user
async function logoutUser() {
  try {
    // Leaving the demo must not sign out a real account
    if (isDemoMode()) {
      endDemo();
      window.location.href = 'login.html';
      return;
    }

    // Clear cache on logout
    clearUserCache();
    await signOut(auth);
    window.location.href = 'login.html';
  } catch (error) {
    console.error('Logout error:', error);
    throw new Error(tr('auth.logoutFailed', 'Logout fehlgeschlagen'));
  }
}

// Get current user data from Firestore (with caching)
async function getUserData(forceRefresh = false) {
  try {
    const user = getCurrentUser();
    if (!user) {
      throw new Error(tr('auth.notLoggedIn', 'Nicht angemeldet'));
    }

    // Return demo data if in demo mode
    if (isDemoMode()) {
      return DEMO_USER_DATA;
    }

    // Check cache first
    const cacheKey = 'user_data_' + user.uid;
    if (!forceRefresh) {
      const cached = getCached(cacheKey);
      if (cached) {
        console.log('[Cache] User data from cache');
        return cached;
      }
    }

    const docSnap = await getDoc(doc(db, 'users', user.uid));

    if (!docSnap.exists()) {
      throw new Error(tr('auth.userDataNotFound', 'Benutzerdaten nicht gefunden'));
    }

    const data = docSnap.data();
    setCache(cacheKey, data, CACHE_TTL.USER_DATA);
    console.log('[Firebase] User data loaded');
    return data;
  } catch (error) {
    console.error('Get user data error:', error);
    throw error;
  }
}

// Update user data in Firestore (with rate limiting)
// options.countsTowardLimit = false: z. B. Beenden einer offenen Raucherphase, darf am Tageslimit nicht scheitern
async function updateUserData(updates, options = {}) {
  const countsTowardLimit = options.countsTowardLimit !== false;
  try {
    const user = getCurrentUser();
    if (!user) {
      throw new Error(tr('auth.notLoggedIn', 'Nicht angemeldet'));
    }

    // Block write in demo mode
    if (blockDemoWrite(tr('auth.saveDataAction', 'Daten speichern'))) {
      return { success: false };
    }

    // Check write limit
    if (countsTowardLimit && !checkWriteLimit('settings')) {
      return { success: false };
    }

    // Offline, Firestore keeps the change and sends it later, but the promise only
    // resolves then. Waiting for it would freeze the form.
    const write = updateDoc(doc(db, 'users', user.uid), updates);
    if (navigator.onLine) {
      await write;
    } else {
      write.catch((error) => console.error('Offline update rejected:', error));
    }

    // Track write
    if (countsTowardLimit) incrementWriteCount('settings');

    // Invalidate cache after update
    invalidateCache('user_data_' + user.uid);

    return { success: true };
  } catch (error) {
    console.error('Update user data error:', error);
    throw error;
  }
}

// Ask for the password in a modal (window.prompt would show it in plain text).
// Resolves with null if the user cancels.
function askPassword() {
  return new Promise((resolve) => {
    const modal = document.createElement('div');
    modal.className = 'settings-modal';
    modal.innerHTML = `
      <form class="settings-modal-content" id="reauthForm">
        <div class="form-group">
          <label for="reauthPassword">${tr('auth.deletePasswordPrompt', 'Gib zur Bestätigung dein Passwort ein. Dein Account und alle Daten werden gelöscht.')}</label>
          <input type="password" id="reauthPassword" autocomplete="current-password" required>
        </div>
        <button type="submit" class="delete-account-btn">${tr('auth.deleteAccountAction', 'Account löschen')}</button>
        <button type="button" class="save-settings-btn" id="reauthCancel">${tr('auth.deleteCancel', 'Abbrechen')}</button>
      </form>
    `;
    document.body.appendChild(modal);

    const input = modal.querySelector('#reauthPassword');
    const close = (value) => {
      modal.remove();
      resolve(value);
    };
    modal.querySelector('#reauthForm').addEventListener('submit', (e) => {
      e.preventDefault();
      close(input.value);
    });
    modal.querySelector('#reauthCancel').addEventListener('click', () => close(null));
    input.focus();
  });
}

const BATCH_LIMIT = 500; // Firestore maximum per writeBatch

// Delete all data and then the auth user. Needs a fresh login.
async function deleteUserDataAndAccount(user) {
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);
  const cravingsSnapshot = await getDocs(query(
    collection(db, 'craving_events'),
    where('user_id', '==', user.uid)
  ));

  // User document last: if a batch fails, the account stays usable
  const refs = [...cravingsSnapshot.docs.map((docSnap) => docSnap.ref), userRef];
  for (let i = 0; i < refs.length; i += BATCH_LIMIT) {
    const batch = writeBatch(db);
    refs.slice(i, i + BATCH_LIMIT).forEach((ref) => batch.delete(ref));
    await batch.commit();
  }

  try {
    await user.delete();
  } catch (error) {
    // Without the user document the app cannot start, so put it back
    if (userSnap.exists()) {
      await setDoc(userRef, userSnap.data());
    }
    throw error;
  }
}

// Change the password. Returns { success, error } with error = key below settings.password
async function changePassword(currentPassword, newPassword) {
  if (blockDemoWrite(tr('settings.password.title', 'Passwort ändern'))) {
    return { success: false };
  }

  const user = getCurrentUser();
  if (!user) return { success: false, error: 'failed' };

  try {
    // Firebase only allows this shortly after a login
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, currentPassword));
    await updatePassword(user, newPassword);
    return { success: true };
  } catch (error) {
    console.error('Change password error:', error);
    const errors = {
      'auth/wrong-password': 'wrongPassword',
      'auth/invalid-credential': 'wrongPassword',
      'auth/weak-password': 'tooShort',
      'auth/too-many-requests': 'tooManyRequests',
      'auth/network-request-failed': 'offline'
    };
    return { success: false, error: errors[error.code] || 'failed' };
  }
}

// The confirmed email address of the account, or null if there is none
function getAccountEmail() {
  const email = getCurrentUser()?.email;
  return email && !email.endsWith(PLACEHOLDER_DOMAIN) ? email : null;
}

// Send a confirmation link to a new email address. The address (and with it the
// login name) only changes once the link is opened.
// Returns { success, error } with error = key below settings.accountEmail
async function requestEmailChange(password, email) {
  if (blockDemoWrite(tr('settings.accountEmail.title', 'E-Mail-Adresse hinterlegen'))) {
    return { success: false };
  }

  const user = getCurrentUser();
  if (!user) return { success: false, error: 'failed' };

  try {
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
    auth.languageCode = getLocale();
    await verifyBeforeUpdateEmail(user, email);
    return { success: true };
  } catch (error) {
    console.error('Change email error:', error);
    const errors = {
      'auth/wrong-password': 'wrongPassword',
      'auth/invalid-credential': 'wrongPassword',
      'auth/invalid-email': 'invalid',
      'auth/invalid-new-email': 'invalid',
      'auth/email-already-in-use': 'inUse',
      'auth/too-many-requests': 'tooManyRequests',
      'auth/network-request-failed': 'offline'
    };
    return { success: false, error: errors[error.code] || 'failed' };
  }
}

// Send a password reset link. Does not reveal whether the address belongs to an account.
// Returns { success, error } with error = key below login.reset
async function requestPasswordReset(email) {
  try {
    auth.languageCode = getLocale();
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (error) {
    if (error.code === 'auth/user-not-found') return { success: true };
    console.error('Password reset error:', error);
    const errors = {
      'auth/invalid-email': 'invalid',
      'auth/too-many-requests': 'tooManyRequests',
      'auth/network-request-failed': 'offline'
    };
    return { success: false, error: errors[error.code] || 'failed' };
  }
}

let _deletionInProgress = false;

// Delete user account
async function deleteAccount() {
  // Block delete in demo mode
  if (blockDemoWrite(tr('auth.deleteAccountAction', 'Account löschen'))) {
    return false;
  }

  if (_deletionInProgress) return false;

  if (!confirm(tr('auth.deleteConfirm', 'Bist du sicher, dass du deinen Account löschen möchtest? Diese Aktion kann nicht rückgängig gemacht werden!'))) {
    return false;
  }

  _deletionInProgress = true;
  try {
    const user = getCurrentUser();
    if (!user) {
      throw new Error(tr('auth.notLoggedIn', 'Nicht angemeldet'));
    }

    if (!navigator.onLine) {
      alert(tr('network.noConnection', 'Keine Internetverbindung'));
      return false;
    }

    // Reauthenticate BEFORE deleting anything, otherwise user.delete() can
    // fail with auth/requires-recent-login after the data is already gone
    const password = await askPassword();
    if (!password) return false;
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));

    await deleteUserDataAndAccount(user);
    clearUserCache();

    alert(tr('auth.deleteSuccess', 'Account erfolgreich gelöscht'));
    window.location.href = 'login.html';
    return true;
  } catch (error) {
    console.error('Delete account error:', error);

    if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      alert(tr('auth.deleteWrongPassword', 'Falsches Passwort. Es wurde nichts gelöscht.'));
    } else {
      alert(tr('auth.deleteError', 'Fehler beim Löschen des Accounts: {message}', { message: error.message }));
    }
    return false;
  } finally {
    _deletionInProgress = false;
  }
}

// Record craving event (with rate limiting)
async function recordCraving() {
  try {
    const user = getCurrentUser();
    if (!user) {
      throw new Error(tr('auth.notLoggedIn', 'Nicht angemeldet'));
    }

    // Block write in demo mode (silently - craving timer still works)
    if (isDemoMode()) {
      console.log('[Demo] Craving event not recorded (demo mode)');
      return true;
    }

    // Check write limit (show toast once, timer still works)
    if (getWriteCount('craving') >= WRITE_LIMITS.craving) {
      console.log('[RateLimit] Craving limit reached, not recording');
      if (!_cravingLimitToastShown) {
        showToast(tr('rateLimit.cravingLimitReached', 'Tageslimit erreicht - Timer funktioniert, wird aber nicht mehr gezählt'), 5000);
        _cravingLimitToastShown = true;
      }
      return true;
    }

    const now = new Date();
    const today = localDateKey(now);
    const currentHour = now.getHours();
    const dayOfWeek = now.getDay(); // 0 = Sunday, 6 = Saturday
    const docRef = doc(db, 'craving_events', `${user.uid}_${today}`);

    // No transaction: it fails offline. increment() is atomic as well and the
    // persistent cache syncs it later. The promise only settles once the server
    // has confirmed, so it must not be awaited.
    setDoc(docRef, {
      user_id: user.uid,
      date: today,
      day_of_week: dayOfWeek,
      count: increment(1),
      hours: { [currentHour]: increment(1) },
      timestamp: serverTimestamp()
    }, { merge: true }).catch((error) => {
      console.error('Record craving error:', error);
      showToast(tr('cravingTimer.countFailed', 'Das Verlangen konnte nicht gezählt werden.'), 5000, 'error');
    });

    // Track write
    incrementWriteCount('craving');

    // Invalidate craving cache after recording
    invalidateCache('craving_today_' + user.uid);
    invalidateCachePrefix('craving_history_' + user.uid); // one key per range
    invalidateCache('craving_heatmap_' + user.uid);

    return true;
  } catch (error) {
    console.error('Record craving error:', error);
    throw error;
  }
}

// Get craving count for today (with caching)
async function getCravingCount() {
  try {
    const user = getCurrentUser();
    if (!user) {
      return { count: 0, date: localDateKey() };
    }

    const today = localDateKey();

    // Return demo data in demo mode
    if (isDemoMode()) {
      const demoEvents = getDemoCravingEvents();
      const todayEvent = demoEvents.find(e => e.date === today);
      return {
        count: todayEvent ? todayEvent.count : 3,
        date: today
      };
    }

    // Check cache first
    const cacheKey = 'craving_today_' + user.uid;
    const cached = getCached(cacheKey);
    if (cached && cached.date === today) {
      console.log('[Cache] Craving count from cache');
      return cached;
    }

    const docRef = doc(db, 'craving_events', `${user.uid}_${today}`);
    const docSnap = await getDoc(docRef);

    let result;
    if (!docSnap.exists()) {
      result = { count: 0, date: today };
    } else {
      result = { count: docSnap.data().count || 0, date: today };
    }

    setCache(cacheKey, result, CACHE_TTL.CRAVING_TODAY);
    console.log('[Firebase] Craving count loaded');
    return result;
  } catch (error) {
    console.error('Get craving count error:', error);
    return { count: 0, date: localDateKey() };
  }
}

// Get current username
function getCurrentUsername() {
  const user = getCurrentUser();
  return user ? user.displayName : null;
}

// Get current user ID
function getCurrentUserId() {
  const user = getCurrentUser();
  return user ? user.uid : null;
}

// Get craving heatmap data (last 30 days)
async function getCravingHeatmapData() {
  try {
    const user = getCurrentUser();
    if (!user) {
      return { heatmap: createEmptyHeatmap(), totalCravings: 0 };
    }

    // Check cache
    const cacheKey = 'craving_heatmap_' + user.uid;
    const cached = getCached(cacheKey);
    if (cached) {
      console.log('[Cache] Craving heatmap from cache');
      return cached;
    }

    // Demo mode data
    if (isDemoMode()) {
      const demoData = generateDemoHeatmapData();
      return demoData;
    }

    // Get last 30 days of craving events
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const startDate = localDateKey(thirtyDaysAgo);

    const cravingsQuery = query(
      collection(db, 'craving_events'),
      where('user_id', '==', user.uid),
      where('date', '>=', startDate)
    );
    const snapshot = await getDocs(cravingsQuery);

    // Create heatmap: 7 days x 24 hours
    const heatmap = createEmptyHeatmap();
    let totalCravings = 0;

    snapshot.docs.forEach(docSnap => {
      const data = docSnap.data();
      const dayOfWeek = data.day_of_week !== undefined ? data.day_of_week : parseDateKey(data.date).getDay();
      const hours = data.hours || {};

      Object.keys(hours).forEach(hour => {
        const hourNum = parseInt(hour);
        heatmap[dayOfWeek][hourNum] += hours[hour];
        totalCravings += hours[hour];
      });

      // For old data without hours, distribute the count across typical waking hours
      if (!data.hours && data.count) {
        const typicalHours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
        const countPerHour = Math.ceil(data.count / typicalHours.length);
        typicalHours.forEach(h => {
          heatmap[dayOfWeek][h] += countPerHour;
        });
        totalCravings += data.count;
      }
    });

    const result = { heatmap, totalCravings };
    setCache(cacheKey, result, CACHE_TTL.CRAVING_TODAY);
    console.log('[Firebase] Craving heatmap loaded');
    return result;
  } catch (error) {
    console.error('Get craving heatmap error:', error);
    return { heatmap: createEmptyHeatmap(), totalCravings: 0 };
  }
}

// Create empty heatmap structure (7 days x 24 hours)
function createEmptyHeatmap() {
  const heatmap = [];
  for (let day = 0; day < 7; day++) {
    heatmap[day] = [];
    for (let hour = 0; hour < 24; hour++) {
      heatmap[day][hour] = 0;
    }
  }
  return heatmap;
}

// Generate demo heatmap data
function generateDemoHeatmapData() {
  const heatmap = createEmptyHeatmap();
  let totalCravings = 0;

  // Simulate realistic craving patterns:
  // - More cravings in the morning (after waking), after meals, and evening
  // - Fewer on weekends
  const patterns = {
    weekday: { 7: 2, 8: 3, 9: 2, 12: 3, 13: 2, 17: 2, 18: 3, 19: 2, 20: 2, 21: 1 },
    weekend: { 9: 1, 10: 2, 12: 2, 14: 1, 18: 2, 20: 2, 21: 1 }
  };

  for (let day = 0; day < 7; day++) {
    const isWeekend = day === 0 || day === 6;
    const pattern = isWeekend ? patterns.weekend : patterns.weekday;

    Object.keys(pattern).forEach(hour => {
      const count = pattern[hour];
      heatmap[day][parseInt(hour)] = count;
      totalCravings += count;
    });
  }

  return { heatmap, totalCravings };
}

// ============================================
// Exports
// ============================================

export {
  auth,
  db,
  getCurrentUser,
  startDemo,
  checkAuth,
  registerUser,
  loginUser,
  logoutUser,
  getUserData,
  updateUserData,
  changePassword,
  requestEmailChange,
  requestPasswordReset,
  getAccountEmail,
  deleteAccount,
  recordCraving,
  getCravingCount,
  getCurrentUsername,
  getCurrentUserId,
  getCravingHeatmapData,
  isDemoMode,
  blockDemoWrite,
  showToast,
  showErrorToast,
  checkWriteLimit,
  incrementWriteCount,
  getWriteCount,
  WRITE_LIMITS,
  // Cache utilities
  getCached,
  setCache,
  invalidateCache,
  CACHE_TTL,
  // Demo data
  getDemoCravingEvents
};

// Also expose globally for compatibility
window.checkAuth = checkAuth;
window.registerUser = registerUser;
window.loginUser = loginUser;
window.logoutUser = logoutUser;
window.getUserData = getUserData;
window.updateUserData = updateUserData;
window.deleteAccount = deleteAccount;
window.recordCraving = recordCraving;
window.getCravingCount = getCravingCount;
window.getCurrentUsername = getCurrentUsername;
window.getCurrentUserId = getCurrentUserId;
window.getCravingHeatmapData = getCravingHeatmapData;
window.isDemoMode = isDemoMode;
window.blockDemoWrite = blockDemoWrite;
window.showToast = showToast;
