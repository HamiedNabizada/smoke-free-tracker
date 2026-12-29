// Main application entry point
import { initializeI18n, t } from './i18n/i18n.js';
import { initializeLanguageToggle } from './ui/language-toggle.js';
import { initializeDarkMode } from './ui/dark-mode.js';
import { initializeTabs } from './ui/tabs.js';
import { updateDashboard } from './ui/dashboard.js';
import { initializeCravingTimer } from './ui/craving-timer.js';
import { initializeDailyMission } from './ui/daily-mission.js';
import { initializeGoalCalculator } from './ui/goal-calculator.js';
import { initializeNotifications } from './ui/notifications.js';
import { initializeTutorial } from './ui/tutorial.js';
import { initializeDataExport } from './ui/data-export.js';
import { initializeProgressGoals } from './ui/progress-goals.js';
import { initializeStreak } from './ui/streak.js';
import { initializeWeeklySummary } from './ui/weekly-summary.js';
import { initializeLotusPreview } from './ui/lotus.js';
import { initializePerformanceMonitoring } from './utils/performance.js';
import { initializeSmokingPhases, setSmokingPhaseData } from './ui/smoking-phases.js';
import { validateQuitDate } from './utils/smoking-phases.js';
import { initializePreparation } from './ui/preparation.js';
import { initializeNicotinePlan } from './ui/nicotine-plan.js';
import { isPreparing } from './utils/preparation.js';
import { setUserData, userData as currentUser } from './config.js';
import { initializeChangePassword } from './ui/change-password.js';
import { initializeAccountEmail } from './ui/account-email.js';
import { checkAuth, getUserData, updateUserData, logoutUser, isDemoMode, deleteAccount } from './firebase-auth.js';

// Register Service Worker for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then(registration => {
                console.log('[PWA] Service Worker registriert:', registration.scope);
            })
            .catch(error => {
                console.error('[PWA] Service Worker Registrierung fehlgeschlagen:', error);
            });
    });
}

// Initialize app
document.addEventListener('DOMContentLoaded', async () => {
    // Initialize i18n first (before any UI)
    await initializeI18n();

    // Check authentication (redirects to login if not authenticated)
    const user = await checkAuth();
    if (!user) return;

    // Load user data from Firestore. Ohne gültiges Rauchstopp-Datum nicht rechnen (sonst ab 1970)
    let userData;
    try {
        userData = await getUserData();
    } catch (error) {
        console.error('Error loading user data:', error);
    }
    if (!userData || isNaN(new Date(userData.quit_date).getTime())) {
        showLoadError();
        return;
    }
    setUserData(userData);

    // Show demo banner if in demo mode
    if (isDemoMode()) {
        const banner = document.createElement('div');
        banner.className = 'demo-banner';
        banner.innerHTML = `
            <div class="demo-banner-content">
                <span class="demo-banner-icon">👀</span>
                <span class="demo-banner-text">${t('demo.banner')} <a href="register.html" class="demo-banner-link">${t('demo.registerLink')}</a></span>
            </div>
        `;
        document.body.prepend(banner);
    }

    // Initialize app components
    initializeDarkMode();
    initializeLanguageToggle();
    initializeTabs();
    initializeCravingTimer();
    initializeDailyMission();
    initializeGoalCalculator();
    initializeNotifications();
    initializeTutorial();
    initializeDataExport();
    initializeStreak();
    await initializeProgressGoals();
    updateDashboard();
    if (!isPreparing(currentUser.quitDate)) initializeWeeklySummary();
    initializeLotusPreview();
    initializeSmokingPhases({ getUserData, updateUserData });
    initializePreparation({ updateUserData });
    initializeNicotinePlan();
    initializePerformanceMonitoring();

    // Make updateDashboard globally accessible for goal edits
    window.updateDashboard = updateDashboard;

    // Update dashboard every minute
    setInterval(() => {
        updateDashboard();
    }, 60000);

    initializeLogoutButton();

    initializeChangePassword();
    initializeAccountEmail();

    // Add settings button handler
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const settingsCloseBtn = document.getElementById('settingsCloseBtn');
    const deleteAccountBtn = document.getElementById('deleteAccountBtn');
    const usernameDisplay = document.getElementById('usernameDisplay');

    if (settingsBtn && settingsModal) {
        // Show settings modal
        settingsBtn.addEventListener('click', async () => {
            if (usernameDisplay && user.displayName) {
                usernameDisplay.textContent = user.displayName;
            }

            // Load current user data and populate form
            try {
                const currentUserData = await getUserData();
                document.getElementById('settingsQuitDate').value = currentUserData.quit_date;
                document.getElementById('settingsCigarettesPerDay').value = currentUserData.cigarettes_per_day;
                document.getElementById('settingsPricePerPack').value = currentUserData.price_per_pack;
                document.getElementById('settingsCigarettesPerPack').value = currentUserData.cigarettes_per_pack;
                setSmokingPhaseData(currentUserData);
            } catch (error) {
                console.error('Error loading user data:', error);
                alert(t('app.loadError'));
                return;
            }

            settingsModal.classList.remove('hidden');
        });

        // Close settings modal
        if (settingsCloseBtn) {
            settingsCloseBtn.addEventListener('click', () => {
                settingsModal.classList.add('hidden');
            });
        }

        // Close modal when clicking outside
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                settingsModal.classList.add('hidden');
            }
        });

        // Settings form submit handler
        const settingsDataForm = document.getElementById('settingsDataForm');
        if (settingsDataForm) {
            settingsDataForm.addEventListener('submit', async (e) => {
                e.preventDefault();

                const updates = {
                    quit_date: document.getElementById('settingsQuitDate').value,
                    cigarettes_per_day: parseInt(document.getElementById('settingsCigarettesPerDay').value),
                    price_per_pack: parseFloat(document.getElementById('settingsPricePerPack').value),
                    cigarettes_per_pack: parseInt(document.getElementById('settingsCigarettesPerPack').value)
                };

                // Rauchstopp-Datum: höchstens ein Jahr voraus, nicht nach dem Beginn einer Raucherphase
                const quitDateError = validateQuitDate(updates.quit_date, currentUser.smokingPhases);
                if (quitDateError) {
                    alert(t(`settings.validation.${quitDateError}`));
                    return;
                }

                // Aus einem laufenden Rauchstopp zurück in die Planung nur mit Rückfrage
                if (isPreparing(updates.quit_date) && !isPreparing(currentUser.quitDate)
                    && !confirm(t('settings.validation.quitDateFutureConfirm'))) {
                    return;
                }

                const submitBtn = settingsDataForm.querySelector('.save-settings-btn');
                submitBtn.disabled = true;
                submitBtn.textContent = t('settings.saving');

                const resetButton = () => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = t('settings.save');
                };

                try {
                    const result = await updateUserData(updates);

                    // Demo-Modus oder Tageslimit: Hinweis kam schon, nicht neu laden
                    if (!result || !result.success) {
                        resetButton();
                        return;
                    }

                    // Reload page to update all statistics
                    alert(t('settings.saveSuccess'));
                    window.location.reload();
                } catch (error) {
                    console.error('Error updating user data:', error);
                    alert(t('settings.saveError', { message: error.message }));
                    resetButton();
                }
            });
        }

        // Delete account button
        if (deleteAccountBtn) {
            deleteAccountBtn.addEventListener('click', async () => {
                const result = await deleteAccount();
                if (result) {
                    settingsModal.classList.add('hidden');
                }
            });
        }
    }
});

function initializeLogoutButton() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (!logoutBtn) return;
    logoutBtn.addEventListener('click', async () => {
        try {
            await logoutUser();
            window.location.href = 'login.html';
        } catch (error) {
            console.error('Logout error:', error);
            alert(t('settings.logoutError'));
        }
    });
}

// Daten nicht ladbar: Hinweis statt Zahlen, die ab 1970 gerechnet wären
function showLoadError() {
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        dashboard.innerHTML = '';
        const card = document.createElement('div');
        card.className = 'card load-error-card';
        const text = document.createElement('p');
        text.textContent = t('app.loadError');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'save-settings-btn';
        button.textContent = t('app.reload');
        button.addEventListener('click', () => window.location.reload());
        card.append(text, button);
        dashboard.appendChild(card);
    }
    document.getElementById('tab-navigation')?.classList.add('phase-hidden');
    initializeDarkMode();
    initializeLogoutButton();
}
