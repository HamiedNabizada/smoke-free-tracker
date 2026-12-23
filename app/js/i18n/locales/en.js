/**
 * English Locale
 */

export default {
    // App-wide
    app: {
        name: 'ByeByeSmoke',
        tagline: 'Your path to a smoke-free life',
        loadError: 'Your data could not be loaded. Please check your internet connection and reload the page.',
        reload: 'Reload'
    },

    // Smoking phases
    smokingPhases: {
        continuous: 'In a row: {time}',
        netInfo: 'Smoking phases not counted',
        card: {
            sinceToday: 'You started smoking again today.',
            sinceOneDay: 'You have been smoking again for one day.',
            sinceDays: 'You have been smoking again for {count} days.',
            progressKept: 'Your progress is saved: {time} smoke-free.',
            end: 'I am smoke-free again'
        },
        settings: {
            title: 'Smoking phases',
            description: 'Did you smoke again for a while? Add that time here, your progress so far is kept.',
            empty: 'No smoking phases added.',
            add: '+ Add a phase',
            from: 'From',
            to: 'Until',
            stillSmoking: 'I am still smoking',
            save: 'Save phase',
            cancel: 'Cancel',
            end: 'End',
            delete: 'Delete',
            confirmDelete: 'Delete this smoking phase?',
            howCalculated: 'How smoking phases are calculated',
            saved: 'Saved. The page will reload.'
        },
        list: {
            closed: '{start} – {end}',
            open: 'since {start}, ongoing',
            lessThanOneDay: 'less than 1 day'
        },
        errors: {
            invalidDate: 'Please enter a valid date.',
            missingEnd: 'Please enter when the phase ended, or choose "I am still smoking".',
            startBeforeQuit: 'A smoking phase cannot start before your quit date.',
            startInFuture: 'The start cannot be in the future.',
            endBeforeStart: 'The end must be after the start.',
            endInFuture: 'The end cannot be in the future.',
            openNotLast: 'There can only be one ongoing phase, and it has to be the last one.',
            overlap: 'This phase overlaps with another one.'
        }
    },

    // Common
    // Daily Mission
    mission: {
        badge: 'Daily Mission',
        complete: 'Done!',
        done: 'Completed!',
        streak: '{count}x completed',
        tasks: {
            // Hydration
            water8: 'Drink 8 glasses of water today',
            herbalTea: 'Enjoy a cup of herbal tea',
            fruitWater: 'Make water with lemon or fruits',
            // Movement
            walk15: 'Take a 15-minute walk',
            stairs: 'Take the stairs instead of the elevator today',
            stretch10: 'Stretch for 10 minutes',
            danceBreak: 'Dance for 5 minutes to your favorite song',
            outdoor: 'Spend 20 minutes outside in nature',
            // Mindfulness
            breathe5: 'Do 5 minutes of conscious breathing exercises',
            gratitude3: 'Write down 3 things you are grateful for',
            journal: 'Write briefly about how you feel today',
            reasons3: 'Remember 3 reasons why you quit',
            visualize: 'Visualize your healthier life as a non-smoker for 5 min',
            // Environment
            cleanAshtray: 'Remove all ashtrays and smoking paraphernalia',
            freshAir: 'Air out all rooms thoroughly',
            avoidTrigger: 'Consciously avoid a place where you used to smoke',
            newRoute: 'Take a different route to work or shopping',
            // Social
            tellSomeone: 'Tell someone about your quit-smoking success',
            thankSupporter: 'Thank someone who supports you',
            helpOther: 'Encourage someone else who wants to quit',
            callFriend: 'Call a friend or family member',
            // Health
            healthySnack: 'Eat only healthy snacks today (fruits, vegetables, nuts)',
            noAlcohol: 'Avoid alcohol today',
            sleepEarly: 'Go to bed an hour earlier today',
            vitaminC: 'Eat something rich in Vitamin C (orange, bell pepper, kiwi)',
            brushTeeth: 'Brush your teeth after every meal',
            // Rewards
            treatYourself: 'Treat yourself to something nice with the money saved',
            relaxBath: 'Take a relaxing bath or a long shower',
            favoriteMusic: 'Listen to your favorite music for an hour',
            // Progress
            checkProgress: 'Check your progress in the app',
            celebrateWin: 'Celebrate your success so far - you are doing great!',
            // Bonus (Day 31+)
            walkInPlace: 'Walk in place for 5 minutes',
            jogging: 'Jog for 10 minutes - indoors or outdoors',
            officeWalk: 'Get up and walk around the room for 5 minutes',
            calfRaises: 'Do 20 calf raises',
            neckRolls: 'Roll your head slowly - loosen your neck',
            shoulderRolls: 'Roll your shoulders backward 10 times',
            shakeItOff: 'Shake your whole body for 30 seconds'
        }
    },

    // Accessibility
    accessibility: {
        skipToContent: 'Skip to main content',
        skipToNav: 'Skip to navigation'
    },

    // Navigation tabs
    nav: {
        overview: 'Overview',
        milestones: 'Milestones',
        achievements: 'Achievements',
        statistics: 'Statistics',
        help: 'Help',
        mainNavigation: 'Main navigation'
    },

    // Header
    header: {
        skipToContent: 'Skip to content',
        language: 'Change language',
        share: 'Share',
        darkMode: 'Toggle dark mode',
        tutorial: 'Help & Guide',
        settings: 'Settings',
        logout: 'Log out'
    },

    // Demo mode
    demo: {
        banner: 'Demo mode active',
        hint: 'All data is sample data.',
        register: 'Register now',
        registerLink: 'Sign up for free',
        login: 'Log in',
        actionBlocked: '{operation} is not available in test mode.\n\nRegister for free to use all features!'
    },

    // Authentication
    // Rate limiting
    rateLimit: {
        limitReachedToast: 'Daily limit reached ({limit}x). Try again tomorrow.',
        limitReachedAlert: 'You have reached the daily limit for this action ({limit}x per day).\n\nPlease try again tomorrow.',
        lastChangeToast: 'Last change for today - keeps the app free!',
        lastChangeAlert: 'Note: This is your last change for today.\n\nTo keep the app free, the number of saves per day is limited ({limit}x).',
        cravingLimitReached: 'Daily limit reached - Timer works, but no longer counted'
    },

    // Network status
    network: {
        noConnection: 'No internet connection',
        offlineWarning: 'Offline - your entries will be sent once you are back online',
        backOnline: 'Back online',
        connectionProblem: 'Connection problem'
    },

    // Login
    login: {
        title: 'Log in',
        username: 'Username',
        usernameOrEmail: 'Username or email address',
        password: 'Password',
        noAccount: 'No account yet?',
        registerLink: 'Sign up now',
        or: 'or',
        button: 'Log in',
        loggingIn: 'Logging in...',
        tooManyAttempts: 'Too many login attempts. Please wait {time}.',
        tooManyFailed: 'Too many failed attempts. Please wait {time}.',
        attemptsRemaining: '{count} attempts remaining',
        tryDemo: 'Try it first',
        reset: {
            title: 'Forgot your password?',
            description: 'This only works if you added and confirmed an email address in the settings. You will then get a link to set a new password.',
            send: 'Send link',
            sent: 'If an account belongs to this address, the link is on its way. Check your spam folder too.',
            invalid: 'Please enter a valid email address.',
            tooManyRequests: 'Too many attempts. Please wait a few minutes.',
            offline: 'No internet connection.',
            failed: 'The link could not be sent. Please try again later.'
        }
    },

    // Register
    register: {
        title: 'Sign up',
        usernameHint: '3-50 characters. You do not need an email address, but you can add one later in the settings.',
        passwordHint: 'At least 6 characters',
        quitDate: 'Quit date and time',
        quitDateHint: 'Still planning? Pick a day in the future.',
        cigarettesPerDay: 'Cigarettes per day (before)',
        pricePerPack: 'Price per pack (€)',
        cigarettesPerPack: 'Cigarettes per pack',
        consent: 'I agree to my data being stored',
        privacy: 'privacy policy, in German',
        haveAccount: 'Already signed up?',
        loginLink: 'Log in now',
        button: 'Register',
        registering: 'Registering...',
        tooManyAttempts: 'Too many registration attempts. Please wait {time}.',
        tooManyFailed: 'Too many failed attempts. Please wait {time}.',
        attemptsRemaining: '{count} attempts remaining',
        validation: {
            usernameLength: 'Username must be between 3 and 50 characters',
            usernameChars: 'Username may only contain letters, numbers, _ and -',
            cigarettesPerDay: 'Cigarettes per day must be between 1 and 200',
            pricePerPack: 'Price per pack must be at least 0',
            cigarettesPerPack: 'Cigarettes per pack must be between 1 and 100',
            passwordLength: 'Password must be at least 6 characters'
        }
    },

    // Dashboard / Overview
    dashboard: {
        motivation: {
            title: 'Daily Motivation'
        },
        bodyRecovery: {
            title: 'Your body is recovering',
            subtitle: 'Watch your body heal in real-time!'
        },
        healthAvatar: {
            title: '🫁 What is changing in your body',
            titleDuringPhase: 'Where your recovery stands',
            subtitle: 'Which documented changes have already happened',
            lungs: 'Lungs',
            heart: 'Heart',
            blood: 'Circulation',
            mind: 'Mind & senses'
        },
        progress: {
            title: 'Your Progress',
            days: 'Days',
            money: 'Money',
            cigarettes: 'Cigarettes',
            goalDays: 'Goal: {count} days',
            goalMoney: 'Goal: {amount}',
            goalCigarettes: 'Goal: {count}',
            daysSmokeFree: 'Days smoke-free',
            moneySaved: 'Money saved',
            cigarettesAvoided: 'Cigarettes avoided'
        },
        stats: {
            daysSmokeFree: 'Time smoke-free',
            daysSmokeFreeInfo: 'Since you quit',
            sinceStopped: 'Since you quit',
            moneySaved: 'Money saved',
            basedOn: 'Based on {cigs} cigs/day at {price}',
            cigarettesNotSmoked: 'Not smoked',
            cigarettesAvoided: '{count} cigarettes per day avoided',
            lifeGained: 'Life gained',
            lifeGainedInfo: 'Statistically ~20 min per cigarette (Jackson 2025)',
            toxinsAvoided: 'Tar & nicotine avoided',
            toxinsAvoidedInfo: 'Calculated from EU limits per cigarette',
            toxinsInfo: 'Calculated from EU limits per cigarette',
            timeSaved: 'Time saved',
            timeSavedInfo: 'Estimated ~5 min per cigarette',
            co2Avoided: 'CO₂ avoided',
            co2Info: '~14 g CO₂ per cigarette (Zafeiridou 2018)',
            milestonesReached: 'Health milestones',
            milestonesReachedInfo: 'Documented changes that have happened',
            packsNotBought: 'Packs not bought',
            packsNotBoughtInfo: 'Based on your pack size'
        },
        environment: {
            title: '🌱 Your environmental impact',
            water: 'Liters of water saved',
            waterInfo: 'Cigarette production uses ~3.7L per cigarette',
            trees: 'Trees protected',
            treesInfo: '~1 tree is needed for drying per 300 cigarettes',
            co2: 'CO₂ avoided',
            co2Info: '~14g CO₂ per cigarette (production + transport)',
            waterSaved: 'Liters of water saved',
            treesProtected: 'Trees protected',
            co2Avoided: 'CO₂ avoided'
        },
        streak: {
            title: 'App streak',
            days: 'Days in a row',
            text: 'You have been using the app for {count} days in a row. Keep it up!'
        },
        nextMilestone: {
            title: 'Next Goal',
            allComplete: 'All milestones reached!',
            allCompleteDesc: 'You have mastered all health milestones!'
        },
        comparison: {
            week1: {
                title: 'The first week is the hardest',
                text: 'Most relapses happen in the first few days (Hughes et al. 2004). Withdrawal is strongest in the first week. Every hour you hold on now counts.'
            },
            month1: {
                title: 'The first week is behind you',
                text: 'Withdrawal symptoms such as irritability, restlessness or poor sleep usually fade after 2 to 4 weeks (Hughes 2007). Cravings become rarer and weaker, but can still show up in familiar situations.'
            },
            year1: {
                title: 'You have come a long way',
                text: 'Without help, only about 3 to 5% stay smoke-free for six to twelve months (Hughes et al. 2004). Cravings can still come after months. That is normal, and it passes.'
            },
            longTerm: {
                title: 'More than a year smoke-free',
                text: 'The risk of relapse falls clearly with every year, but never disappears completely (García-Rodríguez et al. 2013). A slip is no reason to give up: what matters is stopping again right away.'
            }
        }
    },

    // Health Avatar
    avatar: {
        heart: 'Heart',
        lungs: 'Lungs',
        blood: 'Blood vessels',
        brain: 'Brain',
        skin: 'Skin'
    },

    // Health Avatar Status & Tooltips
    healthAvatar: {
        status: '{reached} of {total} changes happened',
        tooltipLatest: 'Latest: {text}',
        tooltipNext: 'Next: {text}'
    },

    // Milestones (HTML data-i18n keys)
    milestones: {
        happeningNow: {
            title: '⏰ What is happening NOW in your body?'
        },
        healthMilestones: {
            title: 'Health Milestones'
        }
    },

    // Milestones Section
    milestonesSection: {
        title: 'Health Milestones',
        subtitle: 'What is documented after quitting, with typical time spans',
        happeningNow: 'What is happening NOW in your body',
        reached: 'Reached',
        inProgress: 'In progress',
        upcoming: 'Upcoming',
        timeRemaining: '{time} remaining',
        running: 'In progress',
        returningInDays: 'Back in {count} days',
        returningInOneDay: 'Back in 1 day',
        returningSoon: 'Back in less than a day',
        returningAfterPhase: 'Comes back once you are smoke-free again',
        pausedDuringPhase: 'Continues once you are smoke-free again',
        source: 'Source'
    },

    // Happening Now
    happeningNow: {
        justReached: 'reached',
        activePhase: 'in progress',
        nextPhase: 'Next phase ({title}) in {time}',
        allAchieved: 'All health milestones achieved!',
        lessThanOneDay: 'less than 1 day',
        yearsAndMonths: '{years} and {months}',
        typicallyDone: 'Typically complete in {time}'
    },

    // Achievements (HTML data-i18n key)
    // Achievements Section
    achievementsSection: {
        title: 'Your Achievements',
        subtitle: 'Celebrate your milestones',
        unlocked: 'Unlocked',
        locked: 'Not yet reached',
        progress: '{current} of {total}',
        categories: {
            time: 'Time',
            money: 'Money',
            cigarettes: 'Cigarettes',
            life: 'Life time',
            lung: 'Lung health',
            water: 'Water',
            co2: 'CO₂',
            timeSaved: 'Time saved'
        }
    },

    // Statistics
    statistics: {
        title: 'Your Statistics',
        healthScore: {
            viewSources: 'View sources'
        },
        lotus: {
            title: '🪷 Your Lotus',
            subtitle: '– grows with your milestones',
            outOf: 'milestones',
            preview: 'Watch growth',
            previewPlaying: 'Playing...',
            stageFormat: '{name} (Stage {current}/{total})',
            nextStageAt: 'Next stage: {stage}',
            fullBloomReached: 'Your lotus has reached its full beauty',
            stages: {
                seed: 'Seed',
                seedDesc: 'A seed rests in the soil',
                sprout: 'Seedling',
                sproutDesc: 'The seed begins to germinate',
                youngSprout: 'Young sprout',
                youngSproutDesc: 'A tender sprout grows upward',
                sproutLeaves: 'Sprout with leaves',
                sproutLeavesDesc: 'Small leaves unfold',
                floatingLeaf: 'Floating leaf',
                floatingLeafDesc: 'The first leaf floats on the water',
                largeLeaf: 'Large lotus leaf',
                largeLeafDesc: 'A magnificent lotus leaf spreads out',
                smallBud: 'Small bud',
                smallBudDesc: 'A delicate bud forms',
                largeBud: 'Large bud',
                largeBudDesc: 'The bud is ready to open',
                openingFlower: 'Opening flower',
                openingFlowerDesc: 'The flower begins to unfold',
                fullBloom: 'Full bloom',
                fullBloomDesc: 'Your lotus shines in full splendor!'
            },
            nextStage: 'Next stage: {stage}',
            explanation: 'The lotus grows with every documented change in your body that you have reached. It is a motivational aid, not a medical measurement.'
        },
        comparison: {
            title: 'Relapse: what research shows'
        },
        timeline: {
            title: 'Milestone Timeline',
            '1d': '1 day',
            '3d': '3 days',
            '1w': '1 week',
            '2w': '2 weeks',
            '1m': '1 month',
            '3m': '3 months',
            '6m': '6 months',
            '1y': '1 year',
            '2y': '2 years',
            '5y': '5 years',
            '10y': '10 years',
            still: 'Still',
            days: 'days'
        },
        projection: {
            title: 'Future Projection',
            in1m: 'In 1 month',
            in3m: 'In 3 months',
            in6m: 'In 6 months',
            in1y: 'In 1 year',
            saved: 'saved',
            avoided: 'avoided',
            lifeGained: 'life gained'
        },
        goalCalculator: {
            title: '🎯 Your personal goal',
            intro: 'Calculate how long it takes or what you will achieve!',
            byDays: 'By days',
            byMoney: 'By money',
            howManyDays: 'How many days?',
            howMuchMoney: 'How much money (€)?',
            daysPlaceholder: 'e.g. 100',
            moneyPlaceholder: 'e.g. 2000',
            daysLabel: 'In how many days?',
            moneyLabel: 'How much money to save?',
            calculate: 'Calculate',
            result: 'Result',
            inDays: 'In {days} days you will:',
            toSave: 'To save {amount}:',
            needDays: 'you need {days} days',
            willSave: 'have saved {amount}',
            willAvoid: 'have avoided {count} cigarettes',
            willGain: 'have gained {time} of life',
            alerts: {
                invalidDays: 'Please enter a valid number of days!',
                noPrice: 'Enter a pack price above 0 in the settings to calculate a money goal.',
                invalidMoney: 'Please enter a valid amount!'
            },
            achieved: '{percent}% achieved',
            days: 'days',
            yourGoal: 'Your goal',
            reachedOn: 'Reached on: {date}',
            moneySaved: 'Money saved',
            cigarettesAvoided: 'Cigarettes avoided',
            lifeGained: 'Life gained',
            savingsGoal: 'Your savings goal',
            timeNeeded: 'Time needed'
        },
        progressChart: {
            title: 'Progress'
        },
        cravingChart: {
            title: '📊 Your overcome cravings',
            subtitle: 'Last 30 days'
        },
        heatmap: {
            title: '🔥 When do cravings occur?',
            subtitle: 'Patterns of the last 30 days by weekday and time'
        }
    },

    // SOS / Help
    preparation: {
        title: 'Your quit day is planned',
        date: 'You start on {date}',
        quitNow: 'I am quitting right now',
        quitNowConfirm: 'Set your quit date to now and start counting?',
        sources: 'Sources for these tips (in German)',
        nrt: {
            title: 'Get nicotine replacement',
            text: 'Patches, gum or spray increase the success rate by 50 to 60%. A patch plus a fast-acting product works better than one alone. Ask your pharmacist or doctor for advice.'
        },
        phone: {
            title: 'Get counselling',
            text: 'Several counselling calls improve your chances. The German quitline is free of charge:'
        },
        medication: {
            title: 'Ask about your medication',
            text: 'Some medicines become stronger after quitting, for example clozapine and theophylline. If you take anything regularly, talk to your doctor beforehand.'
        },
        home: {
            title: 'Clear your supplies',
            text: 'The evening before, throw out cigarettes, lighters and ashtrays.'
        },
        plan: {
            title: 'Plan for difficult moments',
            text: 'Decide what you will do instead of smoking after meals, with coffee or under stress. You can already try the exercises in the help tab.'
        }
    },

    sos: {
        button: 'Acute craving',
        buttonHint: 'Click here for immediate support with a 5-minute timer',
        hint: 'Click here for immediate support',
        timer: {
            title: 'Craving Timer',
            remaining: 'remaining',
            breatheIn: 'Breathe in',
            breatheOut: 'Breathe out',
            hold: 'Hold',
            tip: 'Tip'
        },
        tabs: {
            tips: 'Tips',
            breathing: 'Breathing',
            games: 'Games'
        },
        tips: {
            title: '💡 Tips for acute cravings',
            nrt: {
                title: 'Fast-acting nicotine replacement',
                text: 'Mouth spray, lozenges or gum ease cravings. With the spray, half of the users had their craving cut in half after a little over 3 minutes (Hansson 2012). Ask your pharmacist for advice.'
            },
            fiveMinRule: {
                title: '5-minute rule',
                text: 'Put the cigarette off for 5 minutes. Cravings come in waves and ebb away again.'
            },
            water: {
                title: 'Drink water',
                text: 'Drinking a large glass of water is a distraction.'
            },
            walk: {
                title: 'Get moving',
                text: 'Walk briskly or climb stairs for 5 to 15 minutes. In studies, this reduced cravings right away and for up to 30 minutes afterwards (Singh 2026).'
            },
            breathe: {
                title: 'Deep breathing',
                text: 'Breathe in and out slowly and deeply. It can calm you down.'
            },
            call: {
                title: 'Call and talk',
                text: 'Call someone you trust. In Germany you can also call the free quitline (Mon–Thu 10 am–10 pm, Fri–Sun 10 am–6 pm).',
                button: 'Call the German quitline'
            },
            snack: {
                title: 'Healthy snack',
                text: 'Fruit, vegetables or gum distract the mouth.'
            }
        },
        goodToKnow: {
            title: 'Good to know',
            weight: {
                title: 'Will I gain weight?',
                text: 'On average people weigh 4 to 5 kg more after a year, most of it gained in the first three months. It varies a lot though: about one in six loses weight (Aubin 2012). Gaining a lot of weight raises the risk of diabetes for a while. Quitting is still worth it: even people who gained weight died less often from cardiovascular disease than people who kept smoking (Hu 2018).'
            },
            caffeine: {
                title: 'Coffee now hits harder',
                text: 'Without cigarettes your body breaks down caffeine more slowly. In one study caffeine levels three weeks after quitting were twice as high as before (Swanson 1997). If you feel restless or sleep badly, try less coffee, cola and energy drinks.'
            },
            medication: {
                title: 'Do you take medication?',
                text: 'Some medicines also become stronger after quitting, for example clozapine and theophylline (Faber 2004). Tell your doctor that you are quitting or have quit. Do not change the dose yourself.'
            },
            lapse: {
                title: 'Smoked one after all?',
                text: 'Stop again right away, one cigarette is not a relapse yet. If you use nicotine patches, there are good reasons to keep wearing them: in one study more people became smoke-free again after a lapse with them than with placebo patches (Ferguson 2012).'
            },
            rx: {
                title: 'Help on prescription',
                text: 'If you are severely dependent on tobacco, statutory health insurance in Germany can pay for medicines that help you quit, for example nicotine replacement. The condition is that you take part in a recognized cessation program. Ask your doctor (G-BA 2025).'
            },
            sources: 'Sources for these answers'
        },
        shockingFacts: {
            title: '⚠️ Why you quit',
            intro: 'These facts remind you why every cigarette would be a mistake:',
            fact1: {
                number: '131,000',
                label: 'Deaths per year in Germany',
                detail: 'One in 7 deaths is caused by smoking (DKFZ 2025)'
            },
            fact2: {
                number: '> 7 million',
                label: 'Deaths worldwide per year',
                detail: 'Including over 1.6 million from second-hand smoke (WHO 2026)'
            },
            fact3: {
                number: '-10 years',
                label: 'Life expectancy',
                detail: 'People who smoke die at least 10 years earlier on average (Jha 2013)'
            },
            fact4: {
                number: '86%',
                label: 'Lung cancer from smoking (DE)',
                detail: '15 to 30 times higher risk than non-smokers (CDC)'
            },
            fact5: {
                number: '2-4x',
                label: 'Heart attack risk',
                detail: 'Stroke risk is also 2 to 4 times higher (CDC)'
            },
            fact6: {
                number: '88,000',
                label: 'New cancer cases/year (DE)',
                detail: 'About one in 5 cancer cases is caused by smoking (DKFZ 2025)'
            },
            fact7: {
                number: 'COPD',
                label: 'Chronic lung disease',
                detail: 'Smoking is the main cause (DKFZ 2025)'
            },
            fact8: {
                number: '~20 min',
                label: 'Life time per cigarette',
                detail: 'Statistically per cigarette (Jackson et al. 2025)'
            },
            fact9: {
                number: 'Smoker\'s leg',
                label: 'Amputation risk',
                detail: 'Circulation problems in legs'
            },
            fact10: {
                number: 'Blindness',
                label: 'Retinal degeneration',
                detail: 'Smoking damages the eyes'
            },
            fact11: {
                number: 'Infertility',
                label: 'Erectile dysfunction',
                detail: 'Poor sperm quality'
            },
            fact12: {
                number: 'Tooth loss',
                label: 'Gum disease',
                detail: 'Smoking is a major risk factor for gum disease'
            },
            reminder: '<strong>Every craving passes.</strong> Remember why you quit.'
        },
        overlay: {
            close: 'Close',
            title: 'SOS Help',
            remaining: 'remaining',
            countAsCraving: 'Count as craving',
            tabs: {
                tips: '💡 Tips',
                breathing: '🧘 Breathing',
                games: '🎮 Games'
            }
        },
        exercise: {
            badge: 'Movement',
            source: 'In studies, 5 to 15 minutes of activity reduced cravings (Taylor et al. 2007)',
            nrt: 'Do you have nicotine spray, lozenges or gum at hand? Use them now as described in the package leaflet.'
        },
        breathing: {
            closeExercise: 'End exercise',
            '478': {
                name: '4-7-8 Technique',
                detail: '4-7-8 | ~1.5 min | Relaxation'
            },
            title: 'Breathing Exercises',
            exerciseTitle: 'Breathing Exercise',
            boxBreathing: 'Box Breathing',
            boxBreathingDesc: '4 seconds in, 4 hold, 4 out, 4 hold',
            technique478: '4-7-8 Technique',
            technique478Desc: '4 seconds in, 7 hold, 8 out',
            stop: 'Stop exercise',
            box: {
                name: 'Box Breathing',
                detail: '4-4-4-4 | ~1 min | Focus'
            },
            urgeSurfing: {
                name: 'Urge Surfing',
                detail: '~3 min | Mindfulness'
            },
            pmr: {
                name: 'Muscle Relaxation',
                detail: '~3.5 min | Relaxation'
            }
        },
        games: {
            title: 'Distraction Games',
            tapChallenge: 'Tap Challenge',
            tapChallengeDesc: 'Tap as fast as you can',
            memory: 'Memory',
            memoryDesc: 'Find the pairs',
            breathTrainer: 'Breath Trainer',
            breathTrainerDesc: 'Follow the breathing rhythm'
        },
        success: {
            title: 'You did it!',
            message: 'You overcame the craving!',
            timeHeld: 'You held on for {time}.',
            cravingCount: 'That was your {count}. craving overcome today!',
            notCounted: 'Not counted as craving.'
        },
        countAsCraving: 'Count as craving',
        dontCount: 'Don\'t count',
        stop: 'Stop',
        cravingStats: {
            title: '💪 Your victories over cravings',
            today: 'Overcome today',
            weekAvg: 'Avg per day (7 days)',
            monthTotal: 'Total (30 days)',
            trendDecreasing: 'Trend: Decreasing',
            trendIncreasing: 'Trend: Increasing',
            trendStable: 'Trend: Stable'
        },
        heatmap: {
            title: 'Craving Heatmap',
            loading: 'Loading heatmap...',
            noData: 'No craving data yet.',
            hint: 'Use the craving timer to track your cravings.',
            insights: 'Insights',
            peakDay: 'Most cravings on {day}',
            peakTime: 'Critical time: {time}',
            noCravingDay: 'No cravings on {day} - well done!',
            notEnoughData: 'Not enough data for insights yet',
            total: 'Total: {count} cravings in the last 30 days',
            less: 'Less',
            more: 'More'
        }
    },

    // Craving Timer (inline game/breathing translations)
    cravingTimer: {
        countFailed: 'The craving could not be counted.',
        tips: {
            breathe: 'Breathe in deeply and exhale slowly. Count to 4.',
            strong: 'You are stronger than any craving. You can do this!',
            fewMinutes: 'Just a few more minutes. The craving is getting weaker!',
            wave: 'Let the craving wash over you like a wave.',
            goal: 'Think of your goal: A healthier, free life!',
            water: 'Drink a large glass of water.',
            move: 'Move! Take a few steps or stretch.',
            focus: 'Focus on your breath. In... Out... In... Out...',
            healing: 'Your body is healing right now. Every second counts!',
            achieved: 'You have already achieved so much. Don\'t give up now!',
            stronger: 'Every craving you overcome makes you stronger!',
            roleModel: 'You are a role model for others. Stay strong!'
        },
        exercise: {
            squats: 'Do 10 squats now!',
            pushups: '5 push-ups - against the wall works too!',
            lunges: '10 lunges - 5 per leg!',
            jumpingJacks: '15 jumping jacks - let\'s go!',
            calfRaises: '20 calf raises - up on your toes!',
            walkInPlace: 'Walk in place for 2 minutes!',
            jogging: 'Jog in place for 1 minute!',
            stairs: 'Walk up and down a staircase!',
            walkAround: 'Walk around the block - fresh air helps!',
            officeWalk: 'Get up and walk around the room for 2 minutes!',
            stretchArms: 'Reach your arms up and hold for 30 sec!',
            neckRolls: 'Roll your head slowly - loosen your neck!',
            shoulderRolls: 'Roll your shoulders backward 10 times!',
            tipToes: 'Stand on your tiptoes for 20 seconds!',
            touchToes: 'Try to touch your toes - 30 seconds!',
            chairSquats: 'Stand up, sit down - 10 times without hands!',
            legLifts: 'Sitting: Lift and extend your legs 10 times!',
            deskPushups: '5 push-ups against your desk edge!',
            wallSit: '30 seconds wall sit - can you hold it?',
            dance: 'Dance for 1 minute to your favorite song!',
            jumpToMusic: 'Jump around to music for 30 seconds - any way!',
            shakeItOff: 'Shake your whole body for 30 seconds!'
        },
        breathing: {
            inhale: 'Breathe in',
            exhale: 'Breathe out',
            hold: 'Hold',
            cycle: 'Cycle {current} of {total}',
            done: 'Done!',
            completed: 'Exercise completed'
        },
        urgeSurfing: {
            notice: 'Notice the craving',
            noticeDesc: 'Close your eyes. Acknowledge that you have a craving.',
            bodyAwareness: 'Where do you feel it?',
            bodyDesc: 'Scan your body. Chest? Hands? Mouth? Stomach?',
            observe: 'Observe the sensation',
            observeDesc: 'How does it feel? Tingling? Pressure? Warmth? Cold?',
            breathe: 'Breathe through the wave',
            breatheDesc: 'Breathe in slowly... and out. The wave is rising...',
            peak: 'The wave reaches its peak',
            peakDesc: 'Hold on. Every wave breaks. Keep breathing.',
            subside: 'The wave subsides',
            subsideDesc: 'Feel the craving fading. You made it.',
            reflect: 'Reflection',
            reflectDesc: 'You survived the craving without smoking.',
            done: 'Wave conquered!',
            source: 'Technique based on Bowen & Marlatt (2009): participants smoked less afterwards, the craving itself did not drop.'
        },
        pmr: {
            intro: 'Progressive Muscle Relaxation',
            introDesc: 'Sit comfortably. We will tense and relax muscle groups one by one.',
            hands: 'Hands',
            handsDesc: 'Make fists as tight as you can.',
            handsRelax: 'Open your hands. Feel the tension flowing away.',
            arms: 'Arms',
            armsDesc: 'Bend your elbows and flex your biceps.',
            armsRelax: 'Let your arms fall loose. Feel the relaxation.',
            shoulders: 'Shoulders',
            shouldersDesc: 'Raise your shoulders up to your ears.',
            shouldersRelax: 'Let your shoulders drop. Feel your neck soften.',
            forehead: 'Forehead',
            foreheadDesc: 'Raise your eyebrows, wrinkle your forehead.',
            foreheadRelax: 'Let your forehead smooth out. Feel the calm in your face.',
            jaw: 'Jaw',
            jawDesc: 'Clench your teeth, tense your jaw.',
            jawRelax: 'Open your mouth slightly. Let your jaw hang loose.',
            stomach: 'Stomach',
            stomachDesc: 'Tense your abdominal muscles, pull your navel in.',
            stomachRelax: 'Release your stomach. Breathe deeply into your belly.',
            legs: 'Legs',
            legsDesc: 'Stretch your legs, pull your toes toward your body.',
            legsRelax: 'Let your legs feel heavy. Feel the ground.',
            feet: 'Feet',
            feetDesc: 'Curl your toes together, tense your feet.',
            feetRelax: 'Release your feet. Your whole body is relaxed.',
            fullBody: 'Full body',
            fullBodyDesc: 'Feel your relaxed body. From head to toe.',
            relax: 'Relax',
            done: 'Deeply relaxed!',
            source: 'Progressive muscle relaxation after Jacobson. There is only one small pilot study on smoking cravings.'
        },
        games: {
            points: 'Points',
            time: 'Time',
            back: 'Back',
            playAgain: 'Play again',
            super: 'Super!',
            good: 'Good!',
            keepPracticing: 'Keep practicing!',
            breatheIn: 'Breathe in...',
            breatheOut: 'Breathe out...',
            breaths: 'breaths',
            breatheResult: '5 deep breaths - well done!',
            moves: 'Moves',
            found: 'Found',
            perfect: 'Perfect!',
            veryGood: 'Very good!',
            wellDone: 'Well done!'
        },
        success: {
            minute: 'minute',
            minutes: 'minutes',
            seconds: 'seconds',
            and: 'and',
            cravingCount: 'That was your {count}. craving overcome today!',
            heldOn: 'You held on for <strong>{time}</strong>.',
            notCounted: 'Not counted as craving.',
            totalDays: 'Total smoke-free: <strong>{days} days</strong>',
            saved: 'Saved: <strong>{amount}</strong>'
        }
    },

    // Craving tips
    cravingTips: [
        'Breathe in deeply and exhale slowly. Count to 4.',
        'Drink a large glass of cold water.',
        'Go outside for some fresh air.',
        'Chew some gum or suck on a candy.',
        'Distract yourself with a quick game.',
        'Remember your reasons for quitting.',
        'The craving will pass in a few minutes!',
        'You are stronger than any craving. You can do this!',
        'Think about the money you\'re saving.',
        'Imagine how good it feels to breathe freely.',
        'Call a friend or send a message.',
        'Do 10 squats or push-ups.'
    ],

    // Shocking facts
    shockingFacts: {
        title: 'Did you know?',
        facts: ['Cigarette smoke contains over 7,000 substances, about 250 of them harmful and over 90 carcinogenic or possibly carcinogenic (DKFZ 2025).', 'People who smoke lose at least 10 years of life on average (Jha et al. 2013).', 'Tobacco kills more than 7 million people worldwide every year (WHO 2026).', 'Second-hand smoke kills over 1.6 million non-smokers every year (WHO 2026).', 'About 4.5 trillion cigarette butts end up in the environment every year (WHO 2022).', 'People who smoke are 15 to 30 times more likely to get lung cancer than non-smokers (CDC).', 'Statistically, one pack costs about 7 hours of life (Jackson et al. 2025).', 'Tobacco farming uses about 22 billion tonnes of water worldwide per year (WHO 2022).', 'In Germany, about 86% of lung cancer cases are caused by smoking (DKFZ 2025).', 'People who quit at 25 to 34 gain back about 10 years of life on average (Jha et al. 2013).', 'After about 2 weeks without smoking, blood platelets clump together less (Morita et al. 2005).', '1 to 2 years after quitting, the risk of a heart attack drops clearly (US Surgeon General 2020).']
    },

    // Settings
    settings: {
        title: '⚙️ Settings',
        close: 'Close settings',
        // Language section (HTML data-i18n keys)
        language: {
            title: '🌐 Language'
        },
        // Account section (HTML data-i18n keys)
        account: {
            title: 'Account',
            loggedInAs: 'Logged in as:'
        },
        password: {
            title: 'Change password',
            current: 'Current password',
            new: 'New password (at least 6 characters)',
            repeat: 'Repeat new password',
            save: 'Save password',
            success: 'Your password has been changed.',
            mismatch: 'The two new passwords do not match.',
            tooShort: 'The new password must be at least 6 characters long.',
            wrongPassword: 'The current password is wrong.',
            tooManyRequests: 'Too many attempts. Please wait a few minutes.',
            offline: 'No internet connection.',
            failed: 'The password could not be changed. Please try again later.'
        },
        accountEmail: {
            title: 'Add an email address',
            description: 'Optional: it lets you reset your password if you forget it. Once confirmed, you log in with this address instead of your username.',
            none: 'No address is stored at the moment.',
            current: 'Stored: {email}',
            address: 'Email address',
            save: 'Send confirmation link',
            sent: 'We have sent you a link. The new address only applies once you open it. After that, log in again with the address. Check your spam folder too.',
            invalid: 'Please enter a valid email address.',
            inUse: 'This address cannot be used.',
            wrongPassword: 'The current password is wrong.',
            tooManyRequests: 'Too many attempts. Please wait a few minutes.',
            offline: 'No internet connection.',
            failed: 'The link could not be sent. Please try again later.'
        },
        // Data section (HTML data-i18n keys)
        data: {
            title: '📊 Edit my data',
            quitDate: 'Quit date & time',
            cigarettesPerDay: 'Cigarettes per day (before)',
            pricePerPack: 'Price per pack (€)',
            cigarettesPerPack: 'Cigarettes per pack',
            save: 'Save'
        },
        // Notifications section (HTML data-i18n keys)
        notifications: {
            title: '🔔 Notifications',
            description: 'Receive notifications while the app is open.',
            push: {
                label: 'Enable notifications',
                description: 'Allow the app to send you notifications'
            },
            milestones: {
                label: 'Milestone notifications',
                description: 'When reaching a health milestone'
            },
            daily: {
                label: 'Daily motivation',
                description: 'Once daily at 10:00 AM (when app is open)'
            }
        },
        // Export section (HTML data-i18n keys)
        export: {
            title: '📦 Your data',
            description: 'Export your data or share your success.',
            exportData: {
                title: 'Export data',
                description: 'Download all your data as a JSON file'
            },
            shareSuccess: {
                title: 'Share success',
                description: 'Share your smoke-free time with others'
            },
            badge: {
                title: 'Create success badge',
                description: 'Create a badge with your statistics'
            },
            shareImage: {
                title: 'Share as image',
                description: 'Create an image for Instagram, WhatsApp & more'
            },
            pdf: {
                title: 'Create PDF report',
                description: 'Export your statistics as a PDF document'
            }
        },
        // Danger zone (HTML data-i18n keys)
        danger: {
            title: '⚠️ Danger zone',
            warning: 'This action cannot be undone!',
            deleteAccount: 'Delete account'
        },
        // Legacy keys
        accountInfo: 'Account Info',
        username: 'Username',
        email: 'Email',
        memberSince: 'Member since',
        quitSettings: 'Quit Settings',
        quitDate: 'Quit date',
        cigarettesPerDay: 'Cigarettes per day',
        pricePerPack: 'Price per pack (€)',
        cigarettesPerPack: 'Cigarettes per pack',
        save: 'Save',
        saving: 'Saving...',
        saveSuccess: 'Data saved successfully! The page will reload.',
        saveError: 'Error saving data: {message}',
        logoutError: 'Logout failed. Please try again.',
        cancel: 'Cancel',
        dataManagement: 'Data Management',
        exportData: 'Export data',
        exportDataDesc: 'Download all your data as a JSON file',
        shareSuccess: 'Share success',
        shareSuccessDesc: 'Share your progress with others',
        shareImage: 'Share as image',
        shareImageDesc: 'Create an image of your progress',
        deleteAccount: 'Delete account',
        deleteAccountDesc: 'Delete your account and all data',
        deleteConfirm: 'Are you sure? This action cannot be undone.',
        validation: {
            quitDateInvalid: 'Please enter a valid quit date.',
            quitDateTooFar: 'The quit date can be at most one year in the future.',
            quitDateFutureConfirm: 'This date is in the future. The app will only show the countdown and start counting again from that day. Change it anyway?',
            quitDateAfterPhase: 'The quit date cannot be after the start of a smoking phase. Please adjust your smoking phases first.'
        }
    },

    // Data Export
    dataExport: {
        notLoggedIn: 'You must be logged in to export data.',
        exportSuccess: 'Your data has been downloaded successfully!',
        exportError: 'Error exporting data: {message}'
    },

    // Share
    share: {
        title: '📤 Share Success',
        close: 'Close',
        successText: '🎉 I have been smoke-free for {days} days!\n\n💰 Saved: {money}\n🚭 Cigarettes avoided: {cigarettes}\n❤️ Life gained: {hours} hours\n\n#smokefree #byebyesmoke',
        copiedToClipboard: '📋 Text copied to clipboard!\n\nYou can now paste it in WhatsApp, Facebook, or wherever you like.',
        modalTitle: 'Share your success',
        creatingImage: 'Creating image...',
        imageText: '🎉 Check out my progress! #smokefree #byebyesmoke',
        imageError: 'Error creating image: {message}',
        imageDownloaded: '📸 Your success image has been downloaded!\n\nYou can now share it on Instagram, WhatsApp, Facebook, or wherever you like.',
        // Share modal buttons
        shareSuccess: {
            title: 'Share success',
            description: 'Share your smoke-free time with others'
        },
        badge: {
            title: 'Create success badge',
            description: 'Create a badge with your statistics'
        },
        shareImage: {
            title: 'Share as image',
            description: 'Create an image for Instagram, WhatsApp & more'
        },
        pdf: {
            title: 'Create PDF report',
            description: 'Export your statistics as a PDF document'
        }
    },

    // Badge
    badge: {
        smokeFree: 'Smoke-free!',
        anonymousHero: 'Anonymous Hero',
        days: 'Days',
        smokeFreeSub: 'smoke-free',
        daysSmokeFree: 'Days smoke-free',
        saved: 'saved',
        cigarettesAvoided: 'Cigarettes avoided',
        lifeGained: 'Life gained',
        createdWith: 'Created with ByeByeSmoke',
        downloadSuccess: '🏆 Your success badge has been downloaded!\n\nYou can now use it as a profile picture, wallpaper, or for sharing.',
        createTitle: 'Create success badge',
        createDesc: 'Create a badge with your statistics',
        healthMilestones: 'Health milestones'
    },

    // PDF Report
    pdf: {
        user: 'User',
        libraryLoading: 'PDF library is loading, please try again.',
        subtitle: 'Your Smoke-Free Report',
        createdFor: 'Created for',
        date: 'Date',
        daysSmokeFree: 'Days smoke-free',
        moneySaved: 'Money saved',
        cigarettesAvoided: 'Cigarettes avoided',
        lifeGained: 'Life gained',
        timeSaved: 'Time saved',
        co2Avoided: 'CO2 avoided',
        environmentImpact: 'Environmental Impact',
        waterSaved: 'Water saved',
        liters: 'liters',
        treesSaved: 'Trees saved',
        footer: 'Created with ByeByeSmoke - byebyesmoke.de',
        downloadSuccess: '📄 Your PDF report has been created and downloaded!',
        healthMilestones: 'Milestones'
    },

    // Heatmap
    heatmap: {
        loading: 'Loading heatmap...',
        dataUnavailable: 'Heatmap data not available',
        noData: 'No craving data yet.',
        hint: 'Use the craving timer to track your cravings.',
        loadError: 'Error loading heatmap',
        cravings: 'cravings',
        less: 'Less',
        more: 'More',
        insights: 'Insights',
        total: 'Total',
        cravingsLast30Days: 'cravings in the last 30 days',
        peakDay: 'Highest cravings on <strong>{day}</strong>',
        peakTime: 'Critical time: <strong>{time}</strong>',
        noCravings: 'No cravings on <strong>{day}</strong> - well done!',
        notEnoughData: 'Not enough data for insights yet'
    },

    // Tutorial
    tutorial: {
        title: 'Welcome to ByeByeSmoke!',
        close: 'Close tutorial',
        srTitle: 'Tutorial',
        skip: 'Skip',
        next: 'Next',
        prev: 'Back',
        finish: 'Finish',
        // Navigation (HTML data-i18n keys)
        nav: {
            next: 'Next',
            prev: 'Back'
        },
        // Slide 1: Welcome
        slide1: {
            title: 'Welcome to ByeByeSmoke!',
            text: 'Let us show you the most important features and how to install the app as a PWA.',
            feature1: '📊 Track your progress',
            feature2: '🏥 Health milestones',
            feature3: '🆘 Help with cravings',
            feature4: '🔔 Push notifications',
            feature5: '📱 Install as app'
        },
        // Slide 2: Features
        slide2: {
            title: 'The 4 main areas',
            stats: {
                title: '📊 Dashboard',
                text: 'Your statistics at a glance'
            },
            milestones: {
                title: '🏥 Milestones',
                text: 'Track your health progress'
            },
            craving: {
                title: '🆘 SOS Help',
                text: '5-minute timer for cravings'
            },
            notifications: {
                title: '🔔 Notifications',
                text: 'Motivational push messages'
            }
        },
        // Slide 3: Install app
        slide3: {
            title: 'Install as App',
            step1: {
                title: 'iOS (Safari)',
                text: 'Tap "Share" → "Add to Home Screen"'
            },
            step2: {
                title: 'Android (Chrome)',
                text: 'Tap ⋮ → "Install app"'
            },
            step3: {
                title: 'Desktop',
                text: 'Click the install icon in the address bar'
            },
            note: 'After installation, the app behaves like a native app!'
        },
        // Slide 4: Tips
        slide4: {
            title: 'Tips for your success',
            warning: '💡 These tips help you through difficult moments:',
            step1: {
                title: '5-minute rule',
                text: 'Wait 5 minutes - the craving will pass!'
            },
            step2: {
                title: 'Drink water',
                text: 'A large glass of water helps immediately.'
            },
            step3: {
                title: 'Movement',
                text: 'Short walk or stretching.'
            },
            step4: {
                title: 'Breathing exercises',
                text: 'Use the integrated breathing exercises.'
            }
        },
        // Slide 5: Let's go
        slide5: {
            title: 'You are ready!',
            text: 'Every day without a cigarette is a success. We believe in you!',
            tipsTitle: 'Remember:',
            tip1: '💪 You are stronger than any craving',
            tip2: '📊 Use the app daily for motivation',
            tip3: '🆘 When craving: press the SOS button',
            tip4: '🎉 Celebrate every milestone!',
            finalMessage: 'Let\'s go - you can do this!'
        },
        // Legacy slides array
        slides: [
            {
                title: 'Your Companion',
                content: 'This app accompanies you on your path to a smoke-free life. Track your progress and stay motivated!'
            },
            {
                title: 'Dashboard',
                content: 'The dashboard shows all important statistics at a glance: saved time, money, and your health progress.'
            },
            {
                title: 'Milestones',
                content: 'Celebrate every success! Your body recovers continuously - here you can see exactly what\'s happening.'
            },
            {
                title: 'SOS Help',
                content: 'For acute cravings, the craving timer helps with breathing exercises and distraction games.'
            },
            {
                title: 'Let\'s go!',
                content: 'You\'re ready! Every day without a cigarette is a success. We believe in you!'
            }
        ]
    },

    // Weekly summary
    // Footer
    footer: {
        madeWith: 'Made with heart for your health',
        about: 'About ByeByeSmoke',
        privacy: 'Privacy',
        imprint: 'Imprint',
        sources: 'Sources',
        disclaimer: 'Not a substitute for medical advice.'
    },

    // Time units
    time: {
        second: 'second',
        seconds: 'seconds',
        minute: 'minute',
        minutes: 'minutes',
        hour: 'hour',
        hours: 'hours',
        hoursShort: '{count} hrs',
        day: 'day',
        days: '{count} days',
        week: 'week',
        weeks: '{count} weeks',
        month: 'month',
        months: '{count} months',
        year: 'year',
        years: '{count} years',
        remaining: '{time} remaining',
        ago: '{time} ago',
        in: 'in {time}',
        dayNamesShort: {
            sunday: 'Sun',
            monday: 'Mon',
            tuesday: 'Tue',
            wednesday: 'Wed',
            thursday: 'Thu',
            friday: 'Fri',
            saturday: 'Sat'
        }
    },

    // Common
    common: {
        loading: 'Loading...',
        close: 'Close',
        yes: 'Yes',
        no: 'No',
        ok: 'OK',
        cancel: 'Cancel',
        save: 'Save',
        error: 'Error',
        success: 'Success',
        confirm: 'Confirm',
        back: 'Back',
        next: 'Next',
        of: 'of'
    },

    // Auth
    auth: {
        deletePasswordPrompt: 'Enter your password to confirm. Your account and all data will be deleted.',
        deleteWrongPassword: 'Wrong password. Nothing was deleted.',
        deleteCancel: 'Cancel',
        notLoggedIn: 'Not logged in',
        registerFailed: 'Registration failed',
        usernameTaken: 'Username already taken',
        passwordWeak: 'Password too weak (at least 6 characters)',
        loginFailed: 'Login failed',
        invalidCredentials: 'Username, email address or password is wrong.',
        useEmailHint: 'If you added an email address, log in with it.',
        invalidUsername: 'Invalid username',
        logoutFailed: 'Logout failed',
        userDataNotFound: 'User data not found',
        saveDataAction: 'Save data',
        deleteAccountAction: 'Delete account',
        deleteConfirm: 'Are you sure you want to delete your account? This action cannot be undone!',
        deleteSuccess: 'Account successfully deleted',
        deleteReloginRequired: 'Please log in again to delete your account.',
        deleteError: 'Error deleting account: {message}',
        login: 'Log in',
        register: 'Register',
        logout: 'Log out',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm password',
        forgotPassword: 'Forgot password?',
        noAccount: 'No account yet?',
        hasAccount: 'Already registered?',
        loginError: 'Login failed',
        registerError: 'Registration failed',
        tryDemo: 'Try demo'
    },

    // Milestones data (translations for milestone items)
    milestonesData: {
        '20min': {
            title: '20 to 30 minutes',
            description: 'The acute effect of the last cigarette on pulse and blood pressure fades',
            detailedInfo: 'Every cigarette briefly pushes up pulse and blood pressure and stiffens the blood vessels. This acute effect fades within about half an hour. It was measured in smokers right after a cigarette, not over a longer period after quitting.'
        },
        '12hours': {
            title: '8 to 24 hours',
            description: 'Carbon monoxide in the blood falls to non-smoker levels',
            detailedInfo: 'Carbon monoxide from smoke blocks oxygen transport in the blood. While awake, the level halves about every 4 to 5 hours, more slowly during sleep. After 8 to 24 hours it is in the range of non-smokers.'
        },
        '3days': {
            title: '1 to 3 days',
            description: 'Nicotine has left the blood',
            detailedInfo: 'Nicotine has a half-life of about 2 hours, its breakdown product cotinine about 16 hours. After 1 to 3 days both have largely left the blood; cotinine can still be found in urine for a few more days. This only applies without nicotine replacement.'
        },
        '1week': {
            title: '1 week',
            description: 'The hardest phase of withdrawal is behind you',
            detailedInfo: 'Withdrawal symptoms such as irritability, restlessness, poor concentration and bad sleep are strongest in the first week. Most relapses also happen during this time. After that it usually gets easier.'
        },
        withdrawal: {
            title: '2 to 4 weeks',
            description: 'Withdrawal symptoms usually fade',
            detailedInfo: 'For most people, withdrawal symptoms are largely over after 2 to 4 weeks. This varies a lot from person to person. The urge to smoke becomes rarer and weaker, but can still show up in familiar situations for a long time.'
        },
        mood: {
            title: 'About 6 weeks',
            description: 'Anxiety and stress are usually lower than while smoking',
            detailedInfo: 'Many people believe smoking relaxes them. Studies show the opposite: a few weeks after quitting, anxiety, stress and low mood are on average somewhat lower than in people who keep smoking. The effect is small to moderate.'
        },
        taste: {
            title: '2 weeks to 2 months',
            description: 'The sense of taste recovers step by step',
            detailedInfo: 'In a small study, taste was measurably better after 2 weeks. Different areas of the tongue recovered over about 2 months. There is hardly any data on the sense of smell.'
        },
        circulation: {
            title: '2 to 12 weeks',
            description: 'Circulation and lung function improve',
            detailedInfo: 'After about 2 weeks, blood platelets clump together less and oxidative stress in the blood drops. According to the WHO, circulation and lung function improve in the first 2 to 12 weeks. If you start smoking again, these effects are lost quickly.'
        },
        receptors: {
            title: '6 to 12 weeks',
            description: 'Nicotine receptors in the brain are back to non-smoker levels',
            detailedInfo: 'Smoking increases certain nicotine binding sites in the brain. In a small imaging study they were still raised after one week to one month and back to non-smoker levels after 6 to 12 weeks.'
        },
        cough: {
            title: '1 to 9 months',
            description: 'Coughing and shortness of breath decrease',
            detailedInfo: 'Cough, phlegm and shortness of breath decrease for most people. In the first weeks the cough can also get worse, because the airways are clearing mucus. In over 80% of people with a chronic cough, it was gone after one year.'
        },
        '1year': {
            title: '1 year',
            description: 'Lung function is a little better and declines only half as fast',
            detailedInfo: 'In the first year, lung function (FEV1) rises by about 2% on average. After that it declines only about half as fast as in people who keep smoking, roughly like in non-smokers. Damage that is already there does not reverse.'
        },
        '1yearVessels': {
            title: '1 year',
            description: 'The inner lining of the blood vessels works measurably better',
            detailedInfo: 'In a large study, the inner lining of the blood vessels worked measurably better one year after quitting, even in people who had gained weight. This is an early sign of a falling risk of cardiovascular disease.'
        },
        '2years': {
            title: '1 to 2 years',
            description: 'The risk of a heart attack drops clearly',
            detailedInfo: 'One to two years after quitting, the risk of a heart attack is clearly lower than in people who keep smoking. The WHO speaks of a halved risk of coronary heart disease after one year; newer analyses are more cautious.'
        },
        '5years': {
            title: '3 to 6 years',
            description: 'The extra risk of coronary heart disease has halved',
            detailedInfo: 'After 3 to 6 years, the extra risk of coronary heart disease caused by smoking is about half that of people who keep smoking. Compared with people who never smoked, it is still higher.'
        },
        '10years': {
            title: '10 years',
            description: 'Lung cancer risk is about half that of people who keep smoking',
            detailedInfo: 'After 10 years, the risk of lung cancer is about half that of people who keep smoking. Compared with people who never smoked, it remains clearly higher, especially after heavy smoking.'
        },
        stroke: {
            title: '5 to 15 years',
            description: 'Stroke risk approaches that of non-smokers',
            detailedInfo: 'The risk of stroke falls steadily after quitting. Depending on the study and how much someone smoked, after 5 to 15 years it is roughly at the level of people who never smoked.'
        },
        '15years': {
            title: '10 to 15 years',
            description: 'Cardiovascular risk approaches that of non-smokers',
            detailedInfo: 'People who smoked little reach roughly the cardiovascular risk of never-smokers after about 10 to 15 years. After heavy smoking it can stay slightly higher for 25 years or more.'
        },
        '20years': {
            title: '20 years',
            description: 'Only about a fifth of the extra lung cancer risk is left',
            detailedInfo: 'After 20 years, only about a fifth of the extra lung cancer risk is left. It never disappears completely: after heavy smoking, the risk is still several times higher than in never-smokers even after 25 years.'
        }
    },

    // Achievements data
    achievements: {
        title: 'Achievements',
        first_hour: {
            title: 'First Hour',
            description: '60 minutes strong!'
        },
        first_day: {
            title: 'First Day',
            description: '24 hours smoke-free'
        },
        two_days: {
            title: 'Two Days',
            description: '48 hours done'
        },
        three_days: {
            title: 'Breakthrough',
            description: '3 days done'
        },
        five_days: {
            title: 'Five Days',
            description: 'Almost a week!'
        },
        one_week: {
            title: 'One Week',
            description: '7 days strong'
        },
        ten_days: {
            title: 'Ten Days',
            description: 'Double digits!'
        },
        two_weeks: {
            title: 'Two Weeks',
            description: '14 days free'
        },
        three_weeks: {
            title: 'Three Weeks',
            description: '21 days of power'
        },
        one_month: {
            title: 'One Month',
            description: '30 days of success'
        },
        forty_days: {
            title: 'Forty Days',
            description: 'Fantastic!'
        },
        fifty_days: {
            title: 'Champion',
            description: '50 days through'
        },
        two_months: {
            title: 'Two Months',
            description: '60 days strong'
        },
        seventy_days: {
            title: 'Seventy Days',
            description: 'Unstoppable!'
        },
        three_months: {
            title: 'Three Months',
            description: '90 days of freedom'
        },
        hundred_days: {
            title: 'Hundred Days',
            description: '100 days of freedom'
        },
        four_months: {
            title: 'Four Months',
            description: '120 days strong'
        },
        five_months: {
            title: 'Five Months',
            description: '150 days through'
        },
        six_months: {
            title: 'Half Year',
            description: '6 months strong'
        },
        seven_months: {
            title: 'Seven Months',
            description: '210 days of success'
        },
        nine_months: {
            title: 'Nine Months',
            description: '270 days free'
        },
        ten_months: {
            title: 'Ten Months',
            description: '300 days of power'
        },
        one_year: {
            title: 'One Year',
            description: '365 days of success'
        },
        five_hundred: {
            title: 'Five Hundred',
            description: '500 days legend'
        },
        two_years: {
            title: 'Two Years',
            description: '730 days free'
        },
        thousand: {
            title: 'Thousand Days',
            description: 'Absolute legend!'
        },
        three_years: {
            title: 'Three Years',
            description: '1095 days strong'
        },
        five_years: {
            title: 'Five Years',
            description: '1825 days master'
        },
        ten_years: {
            title: 'Ten Years',
            description: 'Absolute icon!'
        },
        save_50: {
            title: 'First €50',
            description: '€50 saved'
        },
        save_100: {
            title: 'Hundred Euros',
            description: '€100 saved'
        },
        save_250: {
            title: 'Small cushion',
            description: '€250 saved'
        },
        save_500: {
            title: 'Saver',
            description: '€500 saved'
        },
        save_750: {
            title: 'Three Quarters',
            description: '€750 saved'
        },
        save_1000: {
            title: 'Money Magnet',
            description: '€1,000 saved'
        },
        save_1500: {
            title: 'Piggy Bank',
            description: '€1,500 saved'
        },
        save_2000: {
            title: 'Two Thousand',
            description: '€2,000 saved'
        },
        save_3000: {
            title: 'Wealth Builder',
            description: '€3,000 saved'
        },
        save_5000: {
            title: 'Five Thousand',
            description: '€5,000 saved'
        },
        save_10000: {
            title: 'Ten Thousand',
            description: '€10,000 saved!'
        },
        cigs_10: {
            title: 'First Ten',
            description: '10 not smoked'
        },
        cigs_50: {
            title: 'Fifty Gone',
            description: '50 not smoked'
        },
        cigs_100: {
            title: 'Counter',
            description: '100 not smoked'
        },
        cigs_250: {
            title: 'Two hundred fifty',
            description: '250 not smoked'
        },
        cigs_500: {
            title: 'Five Hundred',
            description: '500 not smoked'
        },
        cigs_1000: {
            title: 'Master',
            description: '1000 not smoked'
        },
        cigs_2000: {
            title: 'Two Thousand',
            description: '2000 not smoked'
        },
        cigs_5000: {
            title: 'Five Thousand',
            description: '5000 not smoked'
        },
        cigs_10000: {
            title: 'Ten Thousand',
            description: '10000 not smoked!'
        },
        life_1h: {
            title: 'First Hour',
            description: '1 hour of life gained'
        },
        life_12h: {
            title: 'Half Day',
            description: '12 hours of life gained'
        },
        life_24h: {
            title: 'One Day of Life',
            description: '24 hours of life gained'
        },
        life_48h: {
            title: 'Two Days of Life',
            description: '48 hours of life gained'
        },
        life_100h: {
            title: 'Hundred Hours',
            description: '100 hours of life gained'
        },
        life_1w: {
            title: 'One Week of Life',
            description: '168 hours of life gained'
        },
        life_500h: {
            title: 'Five Hundred Hours',
            description: '500 hours of life gained'
        },
        life_1000h: {
            title: 'Thousand Hours',
            description: '1000 hours of life gained'
        },
        water_100: {
            title: 'First Drops',
            description: '100 liters of water saved'
        },
        water_500: {
            title: 'Shower Saved',
            description: '500 liters of water saved'
        },
        water_1000: {
            title: 'Bathtub Full',
            description: '1000 liters of water saved'
        },
        water_5000: {
            title: 'Small Pool',
            description: '5000 liters of water saved'
        },
        water_10000: {
            title: 'Water Hero',
            description: '10000 liters of water saved'
        },
        co2_1: {
            title: 'Green Start',
            description: '1 kg CO₂ avoided'
        },
        co2_5: {
            title: 'Tree Caretaker',
            description: '5 kg CO₂ avoided'
        },
        co2_10: {
            title: 'Forest Friend',
            description: '10 kg CO₂ avoided'
        },
        co2_25: {
            title: 'Nature Protector',
            description: '25 kg CO₂ avoided'
        },
        co2_50: {
            title: 'Climate Hero',
            description: '50 kg CO₂ avoided'
        },
        co2_100: {
            title: 'Earth Guardian',
            description: '100 kg CO₂ avoided'
        },
        time_10h: {
            title: 'Ten Hours',
            description: '10 hours of time saved'
        },
        time_24h: {
            title: 'One Day of Time',
            description: '24 hours of time saved'
        },
        time_50h: {
            title: 'Fifty Hours',
            description: '50 hours of time saved'
        },
        time_100h: {
            title: 'Hundred Hours',
            description: '100 hours of time saved'
        },
        time_168h: {
            title: 'One Week of Time',
            description: '168 hours of time saved'
        },
        time_500h: {
            title: 'Five Hundred Hours',
            description: '500 hours of time saved'
        },
        health_1: {
            title: 'First change',
            description: '1 health milestone reached'
        },
        health_3: {
            title: 'Breathe out',
            description: '3 health milestones reached'
        },
        health_5: {
            title: 'Noticeable',
            description: '5 health milestones reached'
        },
        health_8: {
            title: 'On a good path',
            description: '8 health milestones reached'
        },
        health_11: {
            title: 'Long breath',
            description: '11 health milestones reached'
        },
        health_14: {
            title: 'Mountain air',
            description: '14 health milestones reached'
        }
    },

    // Motivations
    motivations: [
        "Every day without a cigarette is a victory for your health!",
        "Your body thanks you for every smoke-free day. You can do this!",
        "The first days are the hardest - and you\'re mastering them!",
        "With each day you become stronger and healthier. Keep it up!",
        "Your lungs are cleaning themselves a little more each day.",
        "You\'re investing in your life and your future. Fantastic!",
        "Every cigarette not smoked is time you\'re adding to your life.",
        "You\'re stronger than the addiction. Prove it to yourself!",
        "Your sense of smell and taste are returning. Enjoy it!",
        "Proud of you! You\'re consistently walking your path.",
        "Your heart beats healthier with every smoke-free day.",
        "Freedom from addiction is priceless. You\'re achieving it!",
        "Remember: The craving passes, but your pride stays!",
        "You\'re a role model for others! Stay strong!",
        "Every smoke-free breath is a gift to yourself."
    ],

    // Landing page
    landing: {
        hero: {
            title: 'Become smoke-free.',
            titleHighlight: 'Forever.',
            subtitle: 'The free app that supports you while you quit. With sources, ad-free, no hidden costs.',
            cta: 'Start now',
            demo: 'Or try it first'
        },
        features: {
            title: 'Everything you need',
            subtitle: 'Science-based features for your success',
            healthTracking: {
                title: 'Health Tracking',
                description: 'Track how your body recovers day by day'
            },
            savings: {
                title: 'Savings Calculator',
                description: 'See how much money you\'ve already saved'
            },
            milestones: {
                title: 'Milestones',
                description: '28 scientific health milestones'
            },
            sosHelp: {
                title: 'SOS Help',
                description: 'Breathing exercises and games against acute cravings'
            },
            statistics: {
                title: 'Detailed Statistics',
                description: 'Health score and progress analyses'
            },
            privacy: {
                title: 'Privacy',
                description: 'Your data belongs to you. No ads, no tracking.'
            },
            offline: {
                title: 'Works Offline',
                description: 'Functions even without internet connection'
            },
            free: {
                title: '100% Free',
                description: 'No hidden costs, no premium version'
            }
        },
        howItWorks: {
            title: 'How it works',
            step1: {
                title: 'Register',
                description: 'Create a free account'
            },
            step2: {
                title: 'Set up',
                description: 'Enter your quit date and smoking habits'
            },
            step3: {
                title: 'Stay strong',
                description: 'Track your progress and stay motivated'
            }
        },
        stats: {
            title: 'Did you know?',
            cigarettesPerYear: 'Cigarettes an average smoker smokes per year',
            costPerYear: 'A smoker spends on average per year',
            lifeYearsLost: 'Years of life a smoker loses on average'
        },
        cta: {
            title: 'Ready for your smoke-free life?',
            subtitle: 'Thousands have done it. You can too.',
            button: 'Start for free'
        },
        footer: {
            privacy: 'Privacy',
            imprint: 'Imprint',
            sources: 'Sources',
            github: 'GitHub'
        }
    },

    // Notifications
    notifications: {
        enableNotifications: 'Enable notifications',
        alerts: {
            notSupported: 'Your browser does not support push notifications.',
            blocked: 'You have blocked notifications. Please enable them in your browser settings.'
        },
        milestoneReached: 'Milestone reached!',
        dailyMotivation: 'Daily motivation',
        motivation: {
            success: 'Every smoke-free day is a success!',
            stronger: 'You are stronger than your craving!',
            health: 'Your health thanks you!',
            easier: 'Keep going - it gets easier every day!',
            future: 'You are investing in your future!',
            proud: 'Proud of you - keep it up!',
            lungs: 'Every smoke-free day counts for your lungs!',
            roleModel: 'You are a role model for others!',
            freedom: 'Freedom instead of addiction - you can do it!'
        },
        testSuccess: 'Notifications are working!'
    },

    // Mini Games
    miniGames: {
        title: 'Distraction Games',
        intro: 'Distract yourself for a few minutes!',
        tap: {
            description: 'Tap the targets!',
            fullDesc: 'Tap the targets as fast as you can!',
            hint: 'Tap the circles!'
        },
        breathe: {
            title: 'Breath Trainer',
            desc: 'Follow the rhythm and breathe deeply.',
            instruction: 'Breathe in...',
            breaths: 'breaths',
            relaxed: 'Relaxed!',
            feelBetter: 'You took 5 deep breaths. Feel better?'
        },
        memory: {
            description: 'Find the pairs!',
            fullDesc: 'Find the matching pairs!',
            moves: 'Moves',
            found: 'Found'
        },
        labels: {
            points: 'Points',
            time: 'Time'
        },
        results: {
            incredible: 'Incredible! You are a pro!',
            veryGood: 'Very well done!',
            goodWork: 'Good work!',
            keepPracticing: 'Keep practicing!',
            perfect: 'Perfect! Amazing memory!',
            practiceMoreMemory: 'Practice makes perfect!'
        },
        done: 'Done!',
        playAgain: 'Play again',
        otherGames: 'Other games'
    },

    // Weekly Summary
    weeklySummary: {
        title: 'Your weekly summary',
        thisWeek: 'This week',
        daysSmokeFree: 'Days smoke-free',
        moneySaved: 'saved',
        cigarettesAvoided: 'Cigarettes avoided',
        cravingsOvercome: 'Cravings overcome',
        keepGoing: 'Keep going!',
        saved: 'saved',
        avoided: 'Cigarettes avoided',
        totalDays: 'Days smoke-free total',
        message: 'Keep going - you are doing great!',
        button: 'Got it!'
    },

    // Progress Goals
    progressGoals: {
        saveGoals: 'Save goals',
        clickToEdit: 'Click to edit',
        days: 'Days',
        cigarettes: 'Cigarettes',
        editDaysGoal: 'Edit days goal',
        editMoneyGoal: 'Edit money goal',
        editCigarettesGoal: 'Edit cigarettes goal',
        newGoal: 'New goal:',
        cancel: 'Cancel',
        save: 'Save',
        invalidValue: 'Please enter a valid value between 1 and 100,000.'
    },

    // Breathing Exercises
    breathingExercises: {
        '478': {
            name: '4-7-8 Technique',
            description: 'Calming breath for relaxation',
            totalTime: '~1.5 minutes',
            benefits: 'Can help you relax'
        },
        inhale: 'Breathe in',
        exhale: 'Breathe out',
        hold: 'Hold',
        cycle: 'Cycle {current} of {total}',
        done: 'Done!',
        completed: 'You have completed the exercise',
        box: {
            description: 'Even breathing for balance and focus',
            totalTime: '~1 minute',
            benefits: 'Can calm you down and help you focus'
        }
    },

    // Charts
    charts: {
        moneySaved: 'Money saved (€)',
        cigarettesNotSmoked: 'Cigarettes not smoked',
        euroAxis: 'Euro (€)',
        cigarettesAxis: 'Cigarettes'
    },

    // Craving Stats
    cravingStats: {
        trend: {
            decreasing: 'Trend: Decreasing',
            increasing: 'Trend: Increasing',
            stable: 'Trend: Stable'
        },
        todayOvercome: 'Overcome today',
        avgPerDay: 'Avg. per day (7 days)',
        total30Days: 'Total (30 days)',
        loadError: 'Could not load statistics.',
        chartLabel: 'Cravings overcome'
    },

    // Days of week (short)
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],

    // Months
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
