/**
 * Notifications Module
 * Handles push notifications permission, settings, and scheduling
 */

import { auth, db, isDemoMode, blockDemoWrite, checkWriteLimit, incrementWriteCount } from '../firebase-auth.js';
import { doc, getDoc, updateDoc } from '../firebase-init.js';
import { t, isInitialized } from '../i18n/i18n.js';
import { localDateKey } from '../utils/date.js';

// Helper for translation with fallback
function tr(key, fallback, params = {}) {
    if (isInitialized()) {
        const translated = t(key, params);
        if (translated !== key) return translated;
    }
    return fallback.replace(/\{(\w+)\}/g, (match, p) => params[p] !== undefined ? params[p] : match);
}

// Notification state
let notificationSettings = {
    enabled: false,
    milestones: false,
    dailyMotivation: false
};

/**
 * Initialize notification settings
 */
export async function initializeNotifications() {
    const user = auth.currentUser;
    if (!user) return;

    // Load settings from Firestore
    await loadNotificationSettings();

    // Setup event listeners
    setupNotificationToggles();

    // Check if notifications are already granted
    if (Notification.permission === 'granted') {
        document.getElementById('notificationsEnabled').checked = notificationSettings.enabled;
        enableNotificationOptions(notificationSettings.enabled);
    }
}

/**
 * Load notification settings from Firestore
 */
async function loadNotificationSettings() {
    const user = auth.currentUser;
    if (!user) return;

    // Demo mode: use disabled notifications (demo data)
    if (isDemoMode()) {
        notificationSettings = {
            enabled: false,
            milestones: false,
            dailyMotivation: false
        };
        // Update UI to reflect demo settings
        const enabledToggle = document.getElementById('notificationsEnabled');
        if (enabledToggle) enabledToggle.checked = false;
        console.log('[Notifications] Demo mode - notifications disabled');
        return;
    }

    try {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const userData = docSnap.data();
            notificationSettings = {
                enabled: userData.notifications_enabled || false,
                milestones: userData.milestones_enabled || false,
                dailyMotivation: userData.daily_motivation_enabled || false
            };

            // Update UI
            document.getElementById('notificationsEnabled').checked = notificationSettings.enabled;
            document.getElementById('milestonesEnabled').checked = notificationSettings.milestones;
            document.getElementById('dailyMotivationEnabled').checked = notificationSettings.dailyMotivation;

            if (notificationSettings.enabled && Notification.permission === 'granted') {
                enableNotificationOptions(true);
            }
        }
    } catch (error) {
        console.error('[Notifications] Error loading settings:', error);
    }
}

/**
 * Save notification settings to Firestore (with rate limiting)
 */
async function saveNotificationSettings() {
    const user = auth.currentUser;
    if (!user) return;

    // Block write in demo mode
    if (blockDemoWrite(tr('notifications.enableNotifications', 'Benachrichtigungen aktivieren'))) {
        return;
    }

    // Check write limit
    if (!checkWriteLimit('notifications')) {
        return;
    }

    try {
        const docRef = doc(db, 'users', user.uid);
        await updateDoc(docRef, {
            notifications_enabled: notificationSettings.enabled,
            milestones_enabled: notificationSettings.milestones,
            daily_motivation_enabled: notificationSettings.dailyMotivation
        });

        // Track write
        incrementWriteCount('notifications');

        console.log('[Notifications] Settings saved');
    } catch (error) {
        console.error('[Notifications] Error saving settings:', error);
    }
}

/**
 * Setup event listeners for notification toggles
 */
function setupNotificationToggles() {
    const enabledToggle = document.getElementById('notificationsEnabled');
    const milestonesToggle = document.getElementById('milestonesEnabled');
    const dailyToggle = document.getElementById('dailyMotivationEnabled');

    // Main toggle - request permission
    enabledToggle.addEventListener('change', async (e) => {
        if (e.target.checked) {
            const granted = await requestNotificationPermission();
            if (granted) {
                notificationSettings.enabled = true;
                enableNotificationOptions(true);
                await saveNotificationSettings();

                // Schedule notifications
                scheduleNotifications();
            } else {
                e.target.checked = false;
                notificationSettings.enabled = false;
            }
        } else {
            notificationSettings.enabled = false;
            enableNotificationOptions(false);
            await saveNotificationSettings();

            // Cancel scheduled notifications
            cancelScheduledNotifications();
        }
    });

    // Milestone toggle
    milestonesToggle.addEventListener('change', async (e) => {
        notificationSettings.milestones = e.target.checked;
        await saveNotificationSettings();
        if (e.target.checked) {
            scheduleMilestoneNotifications();
        }
    });

    // Daily motivation toggle
    dailyToggle.addEventListener('change', async (e) => {
        notificationSettings.dailyMotivation = e.target.checked;
        await saveNotificationSettings();
        if (e.target.checked) {
            scheduleDailyMotivation();
        } else {
            cancelDailyMotivation();
        }
    });
}

/**
 * Request notification permission from user
 */
async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        alert(tr('notifications.alerts.notSupported', 'Dein Browser unterstützt keine Push-Benachrichtigungen.'));
        return false;
    }

    if (Notification.permission === 'granted') {
        return true;
    }

    if (Notification.permission === 'denied') {
        alert(tr('notifications.alerts.blocked', 'Du hast Benachrichtigungen blockiert. Bitte aktiviere sie in deinen Browser-Einstellungen.'));
        return false;
    }

    const permission = await Notification.requestPermission();
    return permission === 'granted';
}

/**
 * Enable/disable notification option checkboxes
 */
function enableNotificationOptions(enabled) {
    document.getElementById('milestonesEnabled').disabled = !enabled;
    document.getElementById('dailyMotivationEnabled').disabled = !enabled;

    const milestoneOption = document.getElementById('milestoneNotificationOption');
    const dailyOption = document.getElementById('dailyMotivationOption');

    if (enabled) {
        milestoneOption.classList.remove('disabled');
        dailyOption.classList.remove('disabled');
    } else {
        milestoneOption.classList.add('disabled');
        dailyOption.classList.add('disabled');
    }
}

/**
 * Schedule all active notifications
 */
function scheduleNotifications() {
    if (notificationSettings.milestones) {
        scheduleMilestoneNotifications();
    }
    if (notificationSettings.dailyMotivation) {
        scheduleDailyMotivation();
    }
}

/**
 * Cancel all scheduled notifications
 */
function cancelScheduledNotifications() {
    cancelDailyMotivation();
    // Milestone notifications are checked dynamically, no need to cancel
}

/**
 * Schedule milestone notifications
 * These are checked every time the dashboard updates
 */
function scheduleMilestoneNotifications() {
    console.log('[Notifications] Milestone notifications activated');
    // Milestone checks happen in checkMilestoneNotifications() called from dashboard
}

/**
 * Check if user reached a new milestone and send notification
 */
export async function checkMilestoneNotifications(currentMilestone) {
    if (!notificationSettings.enabled || !notificationSettings.milestones) return;
    if (Notification.permission !== 'granted') return;

    const user = auth.currentUser;
    if (!user) return;

    // Skip in demo mode
    if (isDemoMode()) return;

    try {
        // Anzahl bereits gemeldeter Meilensteine (eigenes Feld, unabhängig von der alten Listenposition)
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        const notifiedCount = docSnap.data()?.health_milestones_notified;
        const reachedCount = currentMilestone ? currentMilestone.index + 1 : 0;

        // Erster Lauf nach der Umstellung: nur merken, keine Nachmeldung alter Meilensteine
        if (notifiedCount === undefined || notifiedCount === null) {
            await updateDoc(docRef, { health_milestones_notified: reachedCount });
            return;
        }

        if (currentMilestone && reachedCount > notifiedCount) {
            const milestoneTitle = tr('notifications.milestoneReached', 'Meilenstein erreicht!');
            const title = tr(`milestonesData.${currentMilestone.id}.title`, currentMilestone.title);
            const description = tr(`milestonesData.${currentMilestone.id}.description`, currentMilestone.description);
            new Notification(`🎉 ${milestoneTitle}`, {
                body: `${title}\n${description}`,
                icon: './icon.png',
                badge: './icon.png',
                tag: `milestone-${currentMilestone.id}`,
                requireInteraction: false
            });

            await updateDoc(docRef, { health_milestones_notified: reachedCount });

            console.log('[Notifications] Milestone notification sent:', currentMilestone.id);
        }
    } catch (error) {
        console.error('[Notifications] Error checking milestone:', error);
    }
}

/**
 * Schedule daily motivation notification (10:00 AM)
 */
function scheduleDailyMotivation() {
    console.log('[Notifications] Daily motivation activated');

    // Check every minute if it's time to send
    const intervalId = setInterval(() => {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();

        // Send at 10:00 AM
        if (hours === 10 && minutes === 0) {
            sendDailyMotivation();
        }
    }, 60000); // Check every minute

    // Store interval ID for cancellation
    window.dailyMotivationInterval = intervalId;

    // Also check immediately if we're past 10 AM today and haven't sent yet
    checkTodaysMotivation();
}

/**
 * Check if we already sent today's motivation
 */
async function checkTodaysMotivation() {
    const user = auth.currentUser;
    if (!user) return;

    // Skip in demo mode
    if (isDemoMode()) return;

    try {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        const lastSent = docSnap.data()?.last_daily_motivation;

        const today = localDateKey();
        const now = new Date();

        // If we haven't sent today and it's past 10 AM, send now
        if ((!lastSent || lastSent !== today) && now.getHours() >= 10) {
            sendDailyMotivation();
        }
    } catch (error) {
        console.error('[Notifications] Error checking daily motivation:', error);
    }
}

/**
 * Send daily motivation notification
 */
async function sendDailyMotivation() {
    if (!notificationSettings.enabled || !notificationSettings.dailyMotivation) return;
    if (Notification.permission !== 'granted') return;

    const user = auth.currentUser;
    if (!user) return;

    // Skip in demo mode
    if (isDemoMode()) return;

    const motivations = [
        tr('notifications.motivation.success', 'Jeder rauchfreie Tag ist ein Erfolg!'),
        tr('notifications.motivation.stronger', 'Du bist stärker als dein Verlangen!'),
        tr('notifications.motivation.health', 'Deine Gesundheit dankt es dir!'),
        tr('notifications.motivation.easier', 'Bleib dran - es wird jeden Tag leichter!'),
        tr('notifications.motivation.future', 'Du investierst in deine Zukunft!'),
        tr('notifications.motivation.proud', 'Stolz auf dich - weiter so!'),
        tr('notifications.motivation.lungs', 'Deine Lunge regeneriert sich jeden Tag mehr!'),
        tr('notifications.motivation.roleModel', 'Du bist ein Vorbild für andere!'),
        tr('notifications.motivation.freedom', 'Freiheit statt Abhängigkeit - du schaffst das!')
    ];

    const randomMotivation = motivations[Math.floor(Math.random() * motivations.length)];
    const dailyTitle = tr('notifications.dailyMotivation', 'Tägliche Motivation');

    new Notification(`💪 ${dailyTitle}`, {
        body: randomMotivation,
        icon: './icon.png',
        badge: './icon.png',
        tag: 'daily-motivation',
        requireInteraction: false
    });

    // Update last sent date
    try {
        const today = localDateKey();
        const docRef = doc(db, 'users', user.uid);
        await updateDoc(docRef, {
            last_daily_motivation: today
        });
        console.log('[Notifications] Daily motivation sent');
    } catch (error) {
        console.error('[Notifications] Error updating daily motivation date:', error);
    }
}

/**
 * Cancel daily motivation notifications
 */
function cancelDailyMotivation() {
    if (window.dailyMotivationInterval) {
        clearInterval(window.dailyMotivationInterval);
        window.dailyMotivationInterval = null;
        console.log('[Notifications] Daily motivation cancelled');
    }
}

/**
 * Send test notification
 */
export function sendTestNotification() {
    if (Notification.permission !== 'granted') {
        console.warn('[Notifications] Permission not granted');
        return;
    }

    const testBody = tr('notifications.testSuccess', 'Benachrichtigungen funktionieren!');
    new Notification('🎉 ByeByeSmoke', {
        body: testBody,
        icon: './icon.png',
        badge: './icon.png',
        tag: 'test-notification'
    });
}
