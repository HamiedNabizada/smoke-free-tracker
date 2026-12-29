/**
 * German (Deutsch) Locale
 * Default language for ByeByeSmoke
 */

export default {
    // App-wide
    app: {
        loadError: 'Deine Daten konnten nicht geladen werden. Bitte prüfe deine Internetverbindung und lade die Seite neu.',
        reload: 'Neu laden'
    },

    // Raucherphasen
    smokingPhases: {
        continuous: 'Am Stück: {time}',
        netInfo: 'Raucherphasen nicht mitgezählt',
        card: {
            sinceToday: 'Du rauchst seit heute wieder.',
            sinceOneDay: 'Du rauchst seit einem Tag wieder.',
            sinceDays: 'Du rauchst seit {count} Tagen wieder.',
            progressKept: 'Dein Fortschritt bleibt gespeichert: {time} rauchfrei.',
            end: 'Ich bin wieder rauchfrei'
        },
        settings: {
            title: 'Raucherphasen',
            description: 'Hast du zwischendurch wieder geraucht? Trag die Zeit hier ein, dein bisheriger Fortschritt bleibt erhalten.',
            empty: 'Keine Raucherphasen eingetragen.',
            add: '+ Phase nachtragen',
            from: 'Von',
            to: 'Bis',
            stillSmoking: 'Ich rauche noch',
            save: 'Phase speichern',
            cancel: 'Abbrechen',
            end: 'Beenden',
            delete: 'Löschen',
            confirmDelete: 'Diese Raucherphase löschen?',
            howCalculated: 'Wie Raucherphasen gerechnet werden',
            saved: 'Gespeichert. Die Seite wird neu geladen.'
        },
        list: {
            closed: '{start} – {end}',
            open: 'seit {start}, läuft',
            lessThanOneDay: 'weniger als 1 Tag'
        },
        errors: {
            invalidDate: 'Bitte gib ein gültiges Datum ein.',
            missingEnd: 'Bitte gib an, bis wann die Phase ging, oder wähle „Ich rauche noch“.',
            startBeforeQuit: 'Eine Raucherphase kann nicht vor deinem Rauchstopp-Datum beginnen.',
            startInFuture: 'Der Beginn darf nicht in der Zukunft liegen.',
            endBeforeStart: 'Das Ende muss nach dem Beginn liegen.',
            endInFuture: 'Das Ende darf nicht in der Zukunft liegen.',
            openNotLast: 'Es kann nur eine laufende Phase geben, und sie muss die letzte sein.',
            overlap: 'Diese Phase überschneidet sich mit einer anderen.'
        }
    },

    // Common
    // Daily Mission
    mission: {
        badge: 'Tages-Mission',
        complete: 'Erledigt!',
        done: 'Geschafft!',
        streak: '{count}x erledigt',
        tasks: {
            // Hydration
            water8: 'Trink heute 8 Gläser Wasser',
            herbalTea: 'Genieße eine Tasse Kräutertee',
            fruitWater: 'Mach dir Wasser mit Zitrone oder Früchten',
            // Movement
            walk15: 'Mach einen 15-minütigen Spaziergang',
            stairs: 'Nimm heute immer die Treppe statt den Aufzug',
            stretch10: 'Dehne dich 10 Minuten lang',
            danceBreak: 'Tanz 5 Minuten zu deinem Lieblingslied',
            outdoor: 'Verbringe 20 Minuten draußen in der Natur',
            // Mindfulness
            breathe5: 'Mach 5 Minuten bewusste Atemübungen',
            gratitude3: 'Schreibe 3 Dinge auf, für die du dankbar bist',
            journal: 'Schreibe kurz auf, wie du dich heute fühlst',
            reasons3: 'Erinnere dich an 3 Gründe, warum du aufgehört hast',
            visualize: 'Stell dir 5 Min. dein gesünderes Leben als Nichtraucher vor',
            // Environment
            cleanAshtray: 'Räume alle Aschenbecher und Raucherutensilien weg',
            freshAir: 'Lüfte alle Räume gründlich durch',
            avoidTrigger: 'Meide heute bewusst einen Ort, an dem du früher geraucht hast',
            newRoute: 'Nimm einen anderen Weg zur Arbeit oder zum Einkaufen',
            // Social
            tellSomeone: 'Erzähle jemandem von deinem Rauchstopp-Erfolg',
            thankSupporter: 'Bedanke dich bei jemandem, der dich unterstützt',
            helpOther: 'Ermutige jemand anderen, der aufhören will',
            callFriend: 'Ruf einen Freund oder Familienmitglied an',
            // Health
            healthySnack: 'Iss heute nur gesunde Snacks (Obst, Gemüse, Nüsse)',
            noAlcohol: 'Verzichte heute auf Alkohol',
            sleepEarly: 'Geh heute eine Stunde früher ins Bett',
            vitaminC: 'Iss etwas Vitamin-C-reiches (Orange, Paprika, Kiwi)',
            brushTeeth: 'Putz dir nach jeder Mahlzeit die Zähne',
            // Rewards
            treatYourself: 'Gönn dir etwas Schönes mit dem gesparten Geld',
            relaxBath: 'Nimm ein entspannendes Bad oder eine lange Dusche',
            favoriteMusic: 'Höre eine Stunde lang deine Lieblingsmusik',
            // Progress
            checkProgress: 'Schau dir deine Fortschritte in der App an',
            celebrateWin: 'Feiere deinen bisherigen Erfolg - du machst das großartig!',
            // Bonus (Day 31+)
            walkInPlace: 'Geh 5 Minuten auf der Stelle',
            jogging: 'Jogge 10 Minuten - drinnen oder draußen',
            officeWalk: 'Steh auf und geh 5 Minuten durch den Raum',
            calfRaises: 'Mach 20 Wadenheben',
            neckRolls: 'Kreise deinen Kopf langsam - Nacken lockern',
            shoulderRolls: 'Kreise deine Schultern 10x nach hinten',
            shakeItOff: 'Schüttel dich 30 Sekunden komplett aus'
        }
    },

    // Accessibility
    accessibility: {
        skipToContent: 'Zum Hauptinhalt springen',
        skipToNav: 'Zur Navigation springen'
    },

    // Navigation tabs
    nav: {
        overview: 'Übersicht',
        milestones: 'Meilensteine',
        achievements: 'Erfolge',
        statistics: 'Statistiken',
        help: 'Hilfe',
        mainNavigation: 'Hauptnavigation'
    },

    // Header
    header: {
        share: 'Teilen',
        darkMode: 'Dark Mode umschalten',
        tutorial: 'Hilfe & Anleitung',
        settings: 'Einstellungen',
        logout: 'Abmelden'
    },

    // Demo mode
    demo: {
        banner: 'Demo-Modus aktiv',
        registerLink: 'Kostenlos registrieren',
        actionBlocked: '{operation} ist im Test-Modus nicht möglich.\n\nRegistriere dich kostenlos, um alle Funktionen zu nutzen!'
    },

    // Authentication
    // Rate limiting
    rateLimit: {
        limitReachedToast: 'Tageslimit erreicht ({limit}x). Versuche es morgen wieder.',
        limitReachedAlert: 'Du hast das Tageslimit für diese Aktion erreicht ({limit}x pro Tag).\n\nVersuche es morgen wieder.',
        lastChangeToast: 'Letzte Änderung für heute - App bleibt so kostenlos!',
        lastChangeAlert: 'Hinweis: Das ist deine letzte Änderung für heute.\n\nUm die App kostenlos zu halten, ist die Anzahl der Speichervorgänge pro Tag begrenzt ({limit}x).',
        cravingLimitReached: 'Tageslimit erreicht - Timer funktioniert, wird aber nicht mehr gezählt'
    },

    // Network status
    network: {
        noConnection: 'Keine Internetverbindung',
        offlineWarning: 'Offline - Eingaben werden übertragen, sobald du wieder verbunden bist',
        backOnline: 'Wieder online',
        connectionProblem: 'Verbindungsproblem'
    },

    // Login
    login: {
        title: 'Anmelden',
        username: 'Benutzername',
        usernameOrEmail: 'Benutzername oder E-Mail-Adresse',
        password: 'Passwort',
        noAccount: 'Noch kein Account?',
        registerLink: 'Jetzt registrieren',
        or: 'oder',
        button: 'Anmelden',
        loggingIn: 'Anmelden...',
        tooManyAttempts: 'Zu viele Login-Versuche. Bitte warte {time}.',
        tooManyFailed: 'Zu viele fehlgeschlagene Versuche. Bitte warte {time}.',
        attemptsRemaining: '{count} Versuche übrig',
        tryDemo: 'Erst mal ausprobieren',
        reset: {
            title: 'Passwort vergessen?',
            description: 'Das klappt nur, wenn du in den Einstellungen eine E-Mail-Adresse hinterlegt und bestätigt hast. Dann bekommst du einen Link für ein neues Passwort.',
            send: 'Link senden',
            sent: 'Wenn zu dieser Adresse ein Konto gehört, ist der Link unterwegs. Schau auch im Spam-Ordner nach.',
            invalid: 'Bitte gib eine gültige E-Mail-Adresse ein.',
            tooManyRequests: 'Zu viele Versuche. Bitte warte ein paar Minuten.',
            offline: 'Keine Internetverbindung.',
            failed: 'Der Link konnte nicht gesendet werden. Bitte versuche es später noch einmal.'
        }
    },

    // Register
    register: {
        title: 'Registrierung',
        usernameHint: '3-50 Zeichen. Eine E-Mail-Adresse brauchst du nicht, kannst sie aber später in den Einstellungen hinterlegen.',
        passwordHint: 'Mindestens 6 Zeichen',
        quitDate: 'Rauchstopp-Datum und Uhrzeit',
        quitDateHint: 'Du planst erst? Dann wähle einen Tag in der Zukunft.',
        cigarettesPerDay: 'Zigaretten pro Tag (vorher)',
        pricePerPack: 'Preis pro Packung (€)',
        cigarettesPerPack: 'Zigaretten pro Packung',
        consent: 'Ich stimme der Speicherung meiner Daten zu',
        privacy: 'Datenschutzerklärung',
        haveAccount: 'Bereits registriert?',
        loginLink: 'Jetzt anmelden',
        button: 'Registrieren',
        registering: 'Registriere...',
        tooManyAttempts: 'Zu viele Registrierungsversuche. Bitte warte {time}.',
        tooManyFailed: 'Zu viele fehlgeschlagene Versuche. Bitte warte {time}.',
        attemptsRemaining: '{count} Versuche übrig',
        validation: {
            usernameLength: 'Benutzername muss zwischen 3 und 50 Zeichen lang sein',
            usernameChars: 'Benutzername darf nur Buchstaben, Zahlen, _ und - enthalten',
            cigarettesPerDay: 'Zigaretten pro Tag muss zwischen 1 und 200 liegen',
            pricePerPack: 'Preis pro Packung muss mindestens 0 sein',
            cigarettesPerPack: 'Zigaretten pro Packung muss zwischen 1 und 100 liegen',
            passwordLength: 'Passwort muss mindestens 6 Zeichen lang sein'
        }
    },

    // Dashboard / Overview
    dashboard: {
        healthAvatar: {
            title: '🫁 Was sich in deinem Körper tut',
            titleDuringPhase: 'Stand deiner Erholung',
            subtitle: 'Welche belegten Veränderungen schon eingetreten sind',
            lungs: 'Lungen',
            heart: 'Herz',
            blood: 'Blutkreislauf',
            mind: 'Kopf & Sinne'
        },
        progress: {
            title: 'Dein Fortschritt',
            goalDays: 'Ziel: {count} Tage',
            goalMoney: 'Ziel: {amount}',
            goalCigarettes: 'Ziel: {count}',
            daysSmokeFree: 'Tage rauchfrei',
            moneySaved: 'Geld gespart',
            cigarettesAvoided: 'Zigaretten vermieden'
        },
        stats: {
            daysSmokeFree: 'Zeit rauchfrei',
            daysSmokeFreeInfo: 'Seit deinem Rauchstopp',
            moneySaved: 'Geld gespart',
            basedOn: 'Basierend auf {cigs} Zig./Tag à {price}',
            cigarettesNotSmoked: 'Nicht geraucht',
            cigarettesAvoided: '{count} Zigaretten pro Tag vermieden',
            lifeGained: 'Lebenszeit gewonnen',
            lifeGainedInfo: 'Statistisch ~20 Min. pro Zigarette (Jackson 2025)',
            toxinsAvoided: 'Teer & Nikotin vermieden',
            toxinsAvoidedInfo: 'Rechnerisch, nach EU-Höchstwerten je Zigarette',
            timeSaved: 'Zeit gespart',
            timeSavedInfo: 'Geschätzt ~5 Min. pro Zigarette',
            milestonesReached: 'Gesundheits-Meilensteine',
            milestonesReachedInfo: 'Belegte Veränderungen, die eingetreten sind',
            packsNotBought: 'Packungen nicht gekauft',
            packsNotBoughtInfo: 'Nach deinen Angaben zur Packungsgröße'
        },
        environment: {
            title: '🌱 Dein Beitrag für die Umwelt',
            water: 'Liter Wasser gespart',
            waterInfo: 'Zigarettenproduktion verbraucht ~3.7L pro Zigarette',
            trees: 'Bäume geschützt',
            treesInfo: 'Pro 300 Zigaretten wird ~1 Baum für Trocknung benötigt',
            co2: 'CO₂ vermieden',
            co2Info: '~14g CO₂ pro Zigarette (Produktion + Transport)',
        },
        streak: {
            title: 'App-Streak',
            text: 'Du nutzt die App bereits {count} Tage in Folge. Weiter so!'
        },
        nextMilestone: {
            title: 'Nächstes Ziel',
            allComplete: 'Alle Meilensteine erreicht!',
            allCompleteDesc: 'Du hast alle Gesundheitsmeilensteine gemeistert!'
        },
        comparison: {
            week1: {
                title: 'Die erste Woche ist die schwerste',
                text: 'Die meisten Rückfälle passieren in den ersten Tagen (Hughes et al. 2004). Entzugserscheinungen sind in der ersten Woche am stärksten. Jede Stunde, die du jetzt durchhältst, zählt besonders.'
            },
            month1: {
                title: 'Die erste Woche liegt hinter dir',
                text: 'Entzugserscheinungen wie Reizbarkeit, Unruhe oder Schlafprobleme lassen meist nach 2 bis 4 Wochen nach (Hughes 2007). Das Verlangen wird seltener und schwächer, kann aber in gewohnten Situationen noch auftauchen.'
            },
            year1: {
                title: 'Du bist schon weit gekommen',
                text: 'Ohne Hilfe bleiben nur etwa 3 bis 5 % ein halbes bis ganzes Jahr rauchfrei (Hughes et al. 2004). Verlangen kann auch nach Monaten noch kommen. Das ist normal und geht wieder vorbei.'
            },
            longTerm: {
                title: 'Mehr als ein Jahr rauchfrei',
                text: 'Das Rückfallrisiko sinkt mit jedem Jahr deutlich, verschwindet aber nie ganz (García-Rodríguez et al. 2013). Ein Ausrutscher ist kein Grund aufzugeben: Wichtig ist, gleich wieder aufzuhören.'
            }
        }
    },

    // Health Avatar
    avatar: {
        heart: 'Herz',
        lungs: 'Lungen',
        blood: 'Blutgefäße',
    },

    // Health Avatar Status & Tooltips
    healthAvatar: {
        status: '{reached} von {total} Veränderungen eingetreten',
        tooltipLatest: 'Zuletzt: {text}',
        tooltipNext: 'Als Nächstes: {text}'
    },

    // Milestones (HTML data-i18n keys)
    milestones: {
        happeningNow: {
            title: '⏰ Was passiert gerade JETZT in deinem Körper?'
        },
        healthMilestones: {
            title: 'Gesundheits-Meilensteine'
        }
    },

    // Milestones Section
    milestonesSection: {
        reached: 'Erreicht',
        timeRemaining: 'Noch {time}',
        running: 'Läuft gerade',
        returningInDays: 'Kommt in {count} Tagen zurück',
        returningInOneDay: 'Kommt in 1 Tag zurück',
        returningSoon: 'Kommt in weniger als einem Tag zurück',
        returningAfterPhase: 'Kommt zurück, sobald du wieder rauchfrei bist',
        pausedDuringPhase: 'Geht weiter, sobald du wieder rauchfrei bist',
        source: 'Quelle'
    },

    // Happening Now
    happeningNow: {
        justReached: 'erreicht',
        activePhase: 'läuft gerade',
        nextPhase: 'Nächste Phase ({title}) in {time}',
        allAchieved: 'Alle Gesundheitsmeilensteine erreicht!',
        lessThanOneDay: 'weniger als 1 Tag',
        yearsAndMonths: '{years} und {months}',
        typicallyDone: 'Typischerweise abgeschlossen in {time}'
    },

    // Statistics
    statistics: {
        healthScore: {
            viewSources: 'Quellen einsehen'
        },
        lotus: {
            title: '🪷 Deine Lotus',
            subtitle: '– wächst mit deinen Meilensteinen',
            outOf: 'Meilensteine',
            preview: 'Wachstum ansehen',
            previewPlaying: 'Läuft...',
            stageFormat: '{name} (Stufe {current}/{total})',
            nextStageAt: 'Nächste Stufe: {stage}',
            fullBloomReached: 'Deine Lotus hat ihre volle Schönheit erreicht',
            stages: {
                seed: 'Samen',
                seedDesc: 'Ein Samen ruht in der Erde',
                sprout: 'Keimling',
                sproutDesc: 'Der Samen beginnt zu keimen',
                youngSprout: 'Junger Spross',
                youngSproutDesc: 'Ein zarter Spross wächst empor',
                sproutLeaves: 'Spross mit Blättern',
                sproutLeavesDesc: 'Kleine Blätter entfalten sich',
                floatingLeaf: 'Schwimmendes Blatt',
                floatingLeafDesc: 'Das erste Blatt schwimmt auf dem Wasser',
                largeLeaf: 'Großes Lotusblatt',
                largeLeafDesc: 'Ein prächtiges Lotusblatt breitet sich aus',
                smallBud: 'Kleine Knospe',
                smallBudDesc: 'Eine zarte Knospe formt sich',
                largeBud: 'Große Knospe',
                largeBudDesc: 'Die Knospe ist bereit sich zu öffnen',
                openingFlower: 'Öffnende Blüte',
                openingFlowerDesc: 'Die Blüte beginnt sich zu entfalten',
                fullBloom: 'Volle Blüte',
                fullBloomDesc: 'Deine Lotus erstrahlt in voller Pracht!'
            },
            explanation: 'Die Lotus wächst mit jeder belegten Veränderung in deinem Körper, die du erreicht hast. Sie ist eine Motivationshilfe und keine medizinische Messung.'
        },
        comparison: {
            title: 'Rückfälle: was die Forschung weiß'
        },
        timeline: {
            title: 'Meilenstein-Timeline',
            '1d': '1 Tag',
            '3d': '3 Tage',
            '1w': '1 Woche',
            '2w': '2 Wochen',
            '1m': '1 Monat',
            '3m': '3 Monate',
            '6m': '6 Monate',
            '1y': '1 Jahr',
            '2y': '2 Jahre',
            '5y': '5 Jahre',
            '10y': '10 Jahre',
            still: 'Noch',
            days: 'Tage'
        },
        projection: {
            title: 'Zukunftsprojektion',
            in1m: 'In 1 Monat',
            in3m: 'In 3 Monaten',
            in6m: 'In 6 Monaten',
            in1y: 'In 1 Jahr',
            saved: 'gespart',
            avoided: 'vermieden',
            lifeGained: 'Leben gewonnen'
        },
        goalCalculator: {
            title: '🎯 Dein persönliches Ziel',
            intro: 'Berechne, wie lange es dauert oder was du erreichen wirst!',
            byDays: 'Nach Tagen',
            byMoney: 'Nach Geld',
            howManyDays: 'Wie viele Tage?',
            howMuchMoney: 'Wie viel Geld (€)?',
            daysPlaceholder: 'z.B. 100',
            moneyPlaceholder: 'z.B. 2000',
            calculate: 'Berechnen',
            alerts: {
                invalidDays: 'Bitte gib eine gültige Anzahl an Tagen ein!',
                noPrice: 'Trage in den Einstellungen einen Packungspreis über 0 ein, um ein Geldziel zu berechnen.',
                invalidMoney: 'Bitte gib einen gültigen Geldbetrag ein!'
            },
            achieved: '{percent}% erreicht',
            days: 'Tage',
            yourGoal: 'Dein Ziel',
            reachedOn: 'Erreicht am: {date}',
            moneySaved: 'Geld gespart',
            cigarettesAvoided: 'Zigaretten vermieden',
            lifeGained: 'Leben gewonnen',
            savingsGoal: 'Dein Sparziel',
            timeNeeded: 'Benötigte Zeit'
        },
        progressChart: {
            title: 'Fortschritt'
        },
        cravingChart: {
            title: '📊 Deine überwundenen Verlangen',
            subtitle: 'Verlauf der letzten 30 Tage'
        },
        heatmap: {
            title: '🔥 Wann tritt Verlangen auf?',
            subtitle: 'Muster der letzten 30 Tage nach Wochentag und Uhrzeit'
        }
    },

    // SOS / Help
    emailHint: {
        title: 'Fortschritt absichern',
        text: 'Wenn du dein Passwort vergisst, kommst du ohne hinterlegte E-Mail-Adresse nicht mehr an deine Daten. Du kannst freiwillig eine angeben.',
        add: 'E-Mail-Adresse hinterlegen',
        dismiss: 'Nein danke, nicht mehr anzeigen'
    },

    firstWeeks: {
        badge: 'Deine ersten zwei Wochen',
        day: 'Tag {day}',
        tipLabel: 'Das hilft:',
        source: 'Quelle: {source}',
        more: 'Alle Quellen dazu',
        day1: {
            title: 'Der erste Tag',
            text: 'Unruhe, Reizbarkeit und schlechte Konzentration nehmen am ersten Tag meist zu. Das ist der Entzug und kein Zeichen, dass es bei dir nicht klappt.',
            tip: 'Nimm dir heute wenig vor und sag jemandem, dass du aufhörst.'
        },
        day2: {
            title: 'Unruhiger Schlaf',
            text: 'In den ersten Nächten wachen viele öfter auf.',
            tip: 'Trink ab mittags keinen Kaffee mehr. Koffein wirkt ohne Zigaretten stärker.'
        },
        day3: {
            title: 'Bewegung hilft sofort',
            text: 'Schon 5 bis 15 Minuten zügiges Gehen oder Treppensteigen senken in Studien das Verlangen.',
            tip: 'Geh heute eine Runde, wenn das Verlangen kommt.'
        },
        day4: {
            title: 'Mehr Hunger',
            text: 'In einer Studie aßen Menschen in den ersten Tagen ohne Zigaretten deutlich mehr.',
            tip: 'Leg dir Obst, Gemüse oder Nüsse bereit, dann greifst du nicht nur zu Süßem.'
        },
        day5: {
            title: 'Mitten im schwersten Teil',
            text: 'Entzugserscheinungen sind in der ersten Woche am stärksten. Nach 2 bis 4 Wochen sind sie bei den meisten weitgehend vorbei.',
            tip: 'Denk heute nur an heute. Der SOS-Timer hilft über die nächsten fünf Minuten.'
        },
        day6: {
            title: 'Vorsicht bei Alkohol',
            text: 'Bei Menschen, die viel trinken, war das Risiko für eine Zigarette schon an Tagen mit mäßigem Alkohol fast viermal so hoch.',
            tip: 'Lass Alkohol in den ersten Wochen möglichst weg oder nimm jemanden mit, der nicht raucht.'
        },
        day7: {
            title: 'Wenn andere rauchen',
            text: 'Zu Ausrutschern kommt es häufiger, wenn Zigaretten greifbar sind und andere rauchen.',
            tip: 'Bitte Freunde, dir keine anzubieten. Räum weg, was noch in der Wohnung oder im Auto liegt.'
        },
        day8: {
            title: 'Eine Woche geschafft',
            text: 'Ohne Hilfe passieren die meisten Rückfälle in den ersten 8 Tagen. Diese Zeit hast du fast hinter dir.',
            tip: 'Bleib bei dem, was dir bisher geholfen hat, auch bei Nikotinersatz oder Beratung.'
        },
        day9: {
            title: 'Plan für stressige Tage',
            text: 'Ausrutscher durch Stress führten in einer Studie schneller zur nächsten Zigarette. Wer sofort gegensteuerte, rauchte am selben Tag seltener noch einmal.',
            tip: 'Überleg dir jetzt, was du beim nächsten Ärger tust: rausgehen, jemanden anrufen, eine Atemübung.'
        },
        day10: {
            title: 'Schlechte Stimmung',
            text: 'Gereizt oder niedergeschlagen zu sein ist in dieser Zeit häufig. Einige Wochen nach dem Rauchstopp geht es den meisten seelisch etwas besser als Menschen, die weiterrauchen.',
            tip: 'Geht es dir sehr schlecht oder wird es nicht besser, hol dir ärztliche Hilfe.'
        },
        day11: {
            title: 'Kleine Wunden im Mund',
            text: 'Etwa 4 von 10 bekommen in den ersten zwei Wochen Aphthen. Meist sind sie harmlos und kommen vom Rauchstopp selbst.',
            tip: 'Frag in der Apotheke nach etwas zum Auftragen. Heilen sie nach einigen Wochen nicht ab, lass sie ansehen.'
        },
        day12: {
            title: 'Träge Verdauung',
            text: 'Etwa jede sechste Person bekommt nach dem Rauchstopp Verstopfung, am stärksten nach rund zwei Wochen.',
            tip: 'Trink genug, iss Ballaststoffe und beweg dich. Hält es an, frag in der Apotheke.'
        },
        day13: {
            title: 'Das Verlangen lässt nach',
            text: 'In den ersten Wochen wird das Verlangen im Schnitt seltener und schwächer, auch wenn einzelne Tage noch schwer sind.',
            tip: 'Schau in der Verlangen-Statistik nach, wie es bei dir aussieht.'
        },
        day14: {
            title: 'Die zweite Woche zählt',
            text: 'Wer in der zweiten Woche gar nicht rauchte, war in Studien mit Nikotinpflaster auch nach sechs Monaten viel öfter rauchfrei.',
            tip: 'Nutzt du Nikotinersatz, hör nicht zu früh damit auf. In der Packungsbeilage steht, wie lange.'
        }
    },

    nicotinePlan: {
        title: 'Mein Nikotinersatz',
        intro: 'Welche Stärke wie lange, ist je nach Marke verschieden. Trag ein, was in deiner Packungsbeilage steht. Die App zeigt dir dann auf der Übersicht, wenn die nächste Stufe ansteht.',
        product: 'Was benutzt du gerade?',
        placeholder: 'z. B. Pflaster 21 mg',
        next: 'Nächste Stufe ab',
        save: 'Speichern',
        delete: 'Eintrag löschen',
        tip: 'Viele nehmen zu wenig und hören zu früh auf (Hollands 2019). Reicht das Pflaster allein nicht, wirkt es zusammen mit Kaugummi, Lutschtablette oder Spray besser (Theodoulou 2023). Frag in der Apotheke nach. Bist du schwanger oder herzkrank, sprich vorher mit deiner Arztpraxis.',
        local: 'Dieser Eintrag bleibt auf diesem Gerät.',
        upcoming: '{product}: nächste Stufe am {date}, noch {days} Tage.',
        tomorrow: '{product}: nächste Stufe morgen, am {date}.',
        due: '{product}: Die nächste Stufe war für den {date} geplant.',
        dueTitle: 'Nikotinersatz: nächste Stufe',
        dueText: 'Du benutzt: {product}. Laut deinem Eintrag steht jetzt die nächste Stufe an. Schau in die Packungsbeilage und trag den neuen Termin ein.',
        dueButton: 'Plan anpassen',
        invalid: 'Bitte gib das Produkt und einen Tag ab morgen an.',
        saved: 'Gespeichert.',
        deleted: 'Eintrag gelöscht.'
    },

    preparation: {
        title: 'Dein Rauchstopp ist geplant',
        date: 'Los geht es am {date}',
        quitNow: 'Ich höre jetzt schon auf',
        quitNowConfirm: 'Rauchstopp auf jetzt setzen und mit dem Zählen beginnen?',
        sources: 'Quellen zu diesen Tipps',
        nrt: {
            title: 'Nikotinersatz besorgen',
            text: 'Pflaster, Kaugummi oder Spray erhöhen die Erfolgsrate um 50 bis 60 %. Pflaster plus ein schnelles Mittel wirkt besser als eines allein. Lass dich in der Apotheke oder Arztpraxis beraten.'
        },
        phone: {
            title: 'Beratung holen',
            text: 'Mehrere Beratungsgespräche am Telefon verbessern die Aussichten. Das Rauchfrei-Telefon ist kostenlos:'
        },
        medication: {
            title: 'Medikamente ansprechen',
            text: 'Manche Medikamente wirken nach dem Rauchstopp stärker, zum Beispiel Clozapin und Theophyllin. Nimmst du regelmäßig etwas ein, sprich vorher mit deiner Arztpraxis.'
        },
        home: {
            title: 'Vorräte weg',
            text: 'Entsorge am Abend vorher Zigaretten, Feuerzeuge und Aschenbecher.'
        },
        plan: {
            title: 'Schwierige Momente planen',
            text: 'Überlege dir, was du nach dem Essen, beim Kaffee oder bei Stress statt einer Zigarette machst. Die Übungen im Hilfe-Tab kannst du jetzt schon ausprobieren.'
        }
    },

    sos: {
        button: 'Akutes Verlangen',
        buttonHint: 'Klicke hier für sofortige Unterstützung mit einem 5-Minuten-Timer',
        tips: {
            title: '💡 Tipps gegen akutes Verlangen',
            nrt: {
                title: 'Schneller Nikotinersatz',
                text: 'Mundspray, Lutschtablette oder Kaugummi lindern das Verlangen. Mit Spray war es bei der Hälfte nach gut 3 Minuten nur noch halb so stark (Hansson 2012). Lass dich in der Apotheke beraten.'
            },
            fiveMinRule: {
                title: '5-Minuten-Regel',
                text: 'Schieb die Zigarette 5 Minuten auf. Verlangen kommt in Wellen und ebbt wieder ab.'
            },
            water: {
                title: 'Wasser trinken',
                text: 'Ein großes Glas Wasser trinken lenkt ab.'
            },
            walk: {
                title: 'Kurz bewegen',
                text: 'Geh 5 bis 15 Minuten zügig oder lauf Treppen. Das senkt in Studien das Verlangen sofort und bis zu 30 Minuten danach (Singh 2026).'
            },
            breathe: {
                title: 'Tief durchatmen',
                text: 'Langsam und tief ein- und ausatmen. Das kann beruhigen.'
            },
            call: {
                title: 'Anrufen und reden',
                text: 'Ruf jemanden an, dem du vertraust, oder das kostenlose Rauchfrei-Telefon (Mo–Do 10–22 Uhr, Fr–So 10–18 Uhr).',
                button: 'Rauchfrei-Telefon anrufen'
            },
            snack: {
                title: 'Gesunder Snack',
                text: 'Obst, Gemüse oder Kaugummi lenken den Mund ab.'
            }
        },
        goodToKnow: {
            title: 'Gut zu wissen',
            weight: {
                title: 'Nehme ich zu?',
                text: 'Im Schnitt sind es nach einem Jahr 4 bis 5 kg mehr, das meiste davon in den ersten drei Monaten. Das ist aber sehr unterschiedlich: Etwa jeder Sechste nimmt ab (Aubin 2012). Wer deutlich zunimmt, hat vorübergehend ein höheres Diabetesrisiko. Trotzdem lohnt sich der Rauchstopp: Auch wer zunahm, starb seltener an Herz-Kreislauf-Krankheiten als Menschen, die weiter rauchten (Hu 2018).'
            },
            caffeine: {
                title: 'Kaffee wirkt jetzt stärker',
                text: 'Ohne Zigaretten baut dein Körper Koffein langsamer ab. In einer Studie war der Koffeinwert drei Wochen nach dem Rauchstopp doppelt so hoch wie vorher (Swanson 1997). Wenn du unruhig bist oder schlecht schläfst, probier es mit weniger Kaffee, Cola und Energydrinks.'
            },
            medication: {
                title: 'Du nimmst Medikamente?',
                text: 'Auch manche Medikamente wirken nach dem Rauchstopp stärker, zum Beispiel Clozapin und Theophyllin (Faber 2004). Sag deiner Arztpraxis, dass du aufhörst oder aufgehört hast. Ändere die Dosis nicht selbst.'
            },
            lapse: {
                title: 'Doch eine geraucht?',
                text: 'Hör gleich wieder auf, eine Zigarette ist noch kein Rückfall. Nutzt du Nikotinpflaster, spricht einiges dafür, sie weiter zu tragen: In einer Studie wurden damit mehr Menschen nach einem Ausrutscher wieder rauchfrei als mit Scheinpflaster (Ferguson 2012).'
            },
            rx: {
                title: 'Hilfe auf Rezept',
                text: 'Bei schwerer Tabakabhängigkeit kann die gesetzliche Krankenkasse in Deutschland Medikamente zur Entwöhnung bezahlen, zum Beispiel Nikotinersatz. Bedingung ist, dass du an einem anerkannten Entwöhnungsprogramm teilnimmst. Frag in deiner Arztpraxis (G-BA 2025).'
            },
            sources: 'Quellen zu diesen Antworten'
        },
        shockingFacts: {
            title: '⚠️ Warum du aufgehört hast',
            intro: 'Diese Fakten erinnern dich daran, warum jede Zigarette ein Fehler wäre:',
            fact1: {
                number: '131.000',
                label: 'Tote pro Jahr in Deutschland',
                detail: 'Jeder 7. Todesfall geht aufs Rauchen zurück (DKFZ 2025)'
            },
            fact2: {
                number: '> 7 Mio.',
                label: 'Tote weltweit pro Jahr',
                detail: 'Darunter über 1,6 Mio. durch Passivrauchen (WHO 2026)'
            },
            fact3: {
                number: '-10 Jahre',
                label: 'Lebenserwartung',
                detail: 'Wer raucht, stirbt im Schnitt mindestens 10 Jahre früher (Jha 2013)'
            },
            fact4: {
                number: '86 %',
                label: 'Lungenkrebs durch Rauchen (DE)',
                detail: '15- bis 30-fach höheres Risiko als ohne Rauchen (CDC)'
            },
            fact5: {
                number: '2-4x',
                label: 'Herzinfarktrisiko',
                detail: 'Auch das Schlaganfallrisiko ist 2- bis 4-fach erhöht (CDC)'
            },
            fact6: {
                number: '88.000',
                label: 'Neue Krebsfälle/Jahr (DE)',
                detail: 'Rund jeder 5. Krebsfall geht aufs Rauchen zurück (DKFZ 2025)'
            },
            fact7: {
                number: 'COPD',
                label: 'Chronische Lungenkrankheit',
                detail: 'Rauchen ist die wichtigste Ursache (DKFZ 2025)'
            },
            fact8: {
                number: '~20 Min',
                label: 'Lebenszeit pro Zigarette',
                detail: 'Statistisch pro Zigarette (Jackson et al. 2025)'
            },
            fact9: {
                number: 'Raucherbein',
                label: 'Durchblutungsstörung der Beine',
                detail: 'Rauchen erhöht das Risiko für verengte Beinarterien (CDC)'
            },
            fact10: {
                number: 'Erblindung',
                label: 'Makuladegeneration',
                detail: 'Das Risiko ist etwa doppelt so hoch wie ohne Rauchen (CDC)'
            },
            fact11: {
                number: 'Unfruchtbarkeit',
                label: 'Bei Frauen und Männern',
                detail: 'Rauchen kann außerdem zu Potenzstörungen führen (CDC)'
            },
            fact12: {
                number: 'Zahnverlust',
                label: 'Zahnfleischerkrankungen',
                detail: 'Das Risiko ist etwa doppelt so hoch wie ohne Rauchen (CDC)'
            },
            reminder: '<strong>Jedes Verlangen geht vorbei.</strong> Denk daran, warum du aufgehört hast.'
        },
        overlay: {
            close: 'Schließen',
            title: 'SOS Hilfe',
            remaining: 'verbleibend',
            countAsCraving: 'Als Verlangen zählen',
            tabs: {
                tips: '💡 Tipps',
                breathing: '🧘 Atmen',
                games: '🎮 Spiele'
            }
        },
        exercise: {
            another: 'Andere Übung',
            badge: 'Bewegung',
            source: 'Schon 5 bis 15 Minuten zügige Bewegung senken in Studien das Verlangen (Singh 2026)',
            nrt: 'Hast du Nikotinspray, Lutschtabletten oder Kaugummi da? Nimm sie jetzt, wie in der Packungsbeilage beschrieben.'
        },
        breathing: {
            closeExercise: 'Übung beenden',
            '478': {
                name: '4-7-8 Technik',
                detail: '4-7-8 | ~1,5 Min | Entspannung'
            },
            exerciseTitle: 'Atemübung',
            stop: 'Übung beenden',
            box: {
                name: 'Box-Atmung',
                detail: '4-4-4-4 | ~1 Min | Fokus'
            },
            urgeSurfing: {
                name: 'Welle reiten',
                detail: '~3 Min | Achtsamkeit'
            },
            pmr: {
                name: 'Muskelentspannung',
                detail: '~3,5 Min | Entspannung'
            }
        },
        success: {
            title: 'Geschafft!',
            message: 'Du hast das Verlangen überwunden!',
        },
        cravingStats: {
            title: '💪 Deine Erfolge gegen Verlangen',
        },
    },

    // Craving Timer (inline game/breathing translations)
    cravingTimer: {
        countFailed: 'Das Verlangen konnte nicht gezählt werden.',
        tips: {
            breathe: 'Atme tief ein und langsam aus. Zähle dabei bis 4.',
            strong: 'Du bist stärker als jedes Verlangen. Du schaffst das!',
            fewMinutes: 'Nur noch ein paar Minuten. Das Verlangen wird schwächer!',
            wave: 'Lass das Verlangen wie eine Welle über dich hinwegziehen.',
            goal: 'Denk an dein Ziel: Ein gesünderes, freies Leben!',
            water: 'Trink ein großes Glas Wasser.',
            move: 'Bewege dich! Geh ein paar Schritte oder strecke dich.',
            focus: 'Konzentriere dich auf deinen Atem. Ein... Aus... Ein... Aus...',
            healing: 'Dein Körper heilt sich gerade. Jede Sekunde zählt!',
            achieved: 'Du hast schon so viel geschafft. Gib jetzt nicht auf!',
            stronger: 'Jedes überwundene Verlangen macht dich stärker!',
            roleModel: 'Du bist ein Vorbild für andere. Bleib stark!'
        },
        exercise: {
            squats: 'Mach jetzt 10 Kniebeugen!',
            pushups: '5 Liegestütze - auch gegen die Wand!',
            lunges: '10 Ausfallschritte - 5 pro Bein!',
            jumpingJacks: '15 Hampelmänner - los geht\'s!',
            calfRaises: '20 Wadenheben - auf die Zehenspitzen!',
            walkInPlace: '2 Minuten auf der Stelle gehen!',
            jogging: '1 Minute auf der Stelle joggen!',
            stairs: 'Lauf eine Treppe hoch und runter!',
            walkAround: 'Geh einmal um den Block - frische Luft hilft!',
            officeWalk: 'Steh auf und geh 2 Minuten durch den Raum!',
            stretchArms: 'Arme hoch strecken und 30 Sek. halten!',
            neckRolls: 'Kopf langsam kreisen - Nacken lockern!',
            shoulderRolls: 'Schultern 10x nach hinten kreisen!',
            tipToes: 'Auf Zehenspitzen stehen, 20 Sek. halten!',
            touchToes: 'Versuch deine Zehen zu berühren - 30 Sek.!',
            chairSquats: 'Aufstehen, hinsetzen - 10x ohne Hände!',
            legLifts: 'Sitzend: Beine 10x anheben und strecken!',
            deskPushups: '5 Liegestütze gegen die Tischkante!',
            wallSit: '30 Sekunden Wandsitzen - hältst du durch?',
            dance: 'Tanz 1 Minute zu deinem Lieblingslied!',
            jumpToMusic: 'Spring 30 Sek. zur Musik - egal wie!',
            shakeItOff: 'Schüttel dich 30 Sek. komplett aus!'
        },
        breathing: {
            inhale: 'Einatmen',
            exhale: 'Ausatmen',
            hold: 'Halten',
            cycle: 'Zyklus {current} von {total}',
            done: 'Geschafft!',
            completed: 'Übung abgeschlossen'
        },
        urgeSurfing: {
            notice: 'Nimm das Verlangen wahr',
            noticeDesc: 'Schließe die Augen. Erkenne an, dass du ein Verlangen hast.',
            bodyAwareness: 'Wo spürst du es?',
            bodyDesc: 'Scanne deinen Körper. Brust? Hände? Mund? Bauch?',
            observe: 'Beobachte die Empfindung',
            observeDesc: 'Wie fühlt es sich an? Kribbeln? Druck? Wärme? Kälte?',
            breathe: 'Atme durch die Welle',
            breatheDesc: 'Atme langsam ein... und aus. Die Welle steigt...',
            peak: 'Die Welle erreicht ihren Höhepunkt',
            peakDesc: 'Halte durch. Jede Welle bricht. Weiter atmen.',
            subside: 'Die Welle ebbt ab',
            subsideDesc: 'Spüre, wie das Verlangen nachlässt. Du hast es geschafft.',
            reflect: 'Reflexion',
            reflectDesc: 'Du hast das Verlangen überstanden, ohne zu rauchen.',
            done: 'Welle überstanden!',
            source: 'Technik nach Bowen & Marlatt (2009): In der Studie rauchten Teilnehmende danach weniger, das Verlangen selbst sank nicht.'
        },
        pmr: {
            intro: 'Progressive Muskelentspannung',
            introDesc: 'Setz dich bequem hin. Wir spannen nacheinander Muskeln an und entspannen sie wieder.',
            hands: 'Hände',
            handsDesc: 'Balle beide Fäuste so fest du kannst.',
            handsRelax: 'Öffne die Hände. Spüre, wie die Spannung abfließt.',
            arms: 'Arme',
            armsDesc: 'Beuge die Ellbogen und spanne die Bizeps an.',
            armsRelax: 'Lass die Arme locker fallen. Spüre die Entspannung.',
            shoulders: 'Schultern',
            shouldersDesc: 'Zieh die Schultern hoch zu den Ohren.',
            shouldersRelax: 'Lass die Schultern fallen. Spüre, wie der Nacken weich wird.',
            forehead: 'Stirn',
            foreheadDesc: 'Zieh die Augenbrauen hoch, runzle die Stirn.',
            foreheadRelax: 'Lass die Stirn glatt werden. Spüre die Ruhe im Gesicht.',
            jaw: 'Kiefer',
            jawDesc: 'Beiß die Zähne zusammen, spanne den Kiefer an.',
            jawRelax: 'Öffne den Mund leicht. Lass den Kiefer locker hängen.',
            stomach: 'Bauch',
            stomachDesc: 'Spanne die Bauchmuskeln an, zieh den Nabel ein.',
            stomachRelax: 'Lass den Bauch los. Atme tief in den Bauch.',
            legs: 'Beine',
            legsDesc: 'Streck die Beine, zieh die Zehen zum Körper.',
            legsRelax: 'Lass die Beine schwer werden. Spüre den Boden.',
            feet: 'Füße',
            feetDesc: 'Kralle die Zehen zusammen, spanne die Füße an.',
            feetRelax: 'Lass die Füße los. Der ganze Körper ist entspannt.',
            fullBody: 'Ganzkörper',
            fullBodyDesc: 'Spüre deinen entspannten Körper. Von Kopf bis Fuß.',
            relax: 'Entspannen',
            done: 'Tiefenentspannt!',
            source: 'Progressive Muskelentspannung nach Jacobson. Zu Rauchverlangen gibt es nur eine kleine Pilotstudie.'
        },
        games: {
            points: 'Punkte',
            time: 'Zeit',
            back: 'Zurück',
            playAgain: 'Nochmal',
            super: 'Super!',
            good: 'Gut!',
            keepPracticing: 'Weiter üben!',
            moves: 'Züge',
            found: 'Gefunden',
            perfect: 'Perfekt!',
            veryGood: 'Sehr gut!',
            wellDone: 'Gut gemacht!'
        },
        success: {
            minute: 'Minute',
            minutes: 'Minuten',
            seconds: 'Sekunden',
            and: 'und',
            cravingCount: 'Das war dein {count}. überwundenes Verlangen heute!',
            heldOn: 'Du hast <strong>{time}</strong> durchgehalten.',
            notCounted: 'Nicht als Verlangen gezählt.',
            totalDays: 'Gesamt rauchfrei: <strong>{days} Tage</strong>',
            saved: 'Gespart: <strong>{amount}</strong>'
        }
    },

    // Settings
    settings: {
        title: '⚙️ Einstellungen',
        close: 'Einstellungen schließen',
        // Language section (HTML data-i18n keys)
        language: {
            title: '🌐 Sprache'
        },
        // Account section (HTML data-i18n keys)
        account: {
            title: 'Account',
            loggedInAs: 'Eingeloggt als:'
        },
        password: {
            title: 'Passwort ändern',
            current: 'Aktuelles Passwort',
            new: 'Neues Passwort (mindestens 6 Zeichen)',
            repeat: 'Neues Passwort wiederholen',
            save: 'Passwort speichern',
            success: 'Dein Passwort ist geändert.',
            mismatch: 'Die beiden neuen Passwörter stimmen nicht überein.',
            tooShort: 'Das neue Passwort muss mindestens 6 Zeichen lang sein.',
            wrongPassword: 'Das aktuelle Passwort ist falsch.',
            tooManyRequests: 'Zu viele Versuche. Bitte warte ein paar Minuten.',
            offline: 'Keine Internetverbindung.',
            failed: 'Das Passwort konnte nicht geändert werden. Bitte versuche es später noch einmal.'
        },
        accountEmail: {
            title: 'E-Mail-Adresse hinterlegen',
            description: 'Freiwillig: Damit kannst du dein Passwort zurücksetzen, wenn du es vergisst. Nach der Bestätigung meldest du dich mit dieser Adresse an, nicht mehr mit deinem Benutzernamen.',
            none: 'Im Moment ist keine Adresse hinterlegt.',
            current: 'Hinterlegt: {email}',
            address: 'E-Mail-Adresse',
            save: 'Bestätigungslink senden',
            sent: 'Wir haben dir einen Link geschickt. Erst wenn du ihn öffnest, gilt die neue Adresse. Danach meldest du dich mit ihr neu an. Schau auch im Spam-Ordner nach.',
            invalid: 'Bitte gib eine gültige E-Mail-Adresse ein.',
            inUse: 'Diese Adresse kann nicht verwendet werden.',
            wrongPassword: 'Das aktuelle Passwort ist falsch.',
            tooManyRequests: 'Zu viele Versuche. Bitte warte ein paar Minuten.',
            offline: 'Keine Internetverbindung.',
            failed: 'Der Link konnte nicht gesendet werden. Bitte versuche es später noch einmal.'
        },
        // Data section (HTML data-i18n keys)
        data: {
            title: '📊 Meine Daten bearbeiten',
            quitDate: 'Rauchstopp-Datum & Uhrzeit',
            cigarettesPerDay: 'Zigaretten pro Tag (vorher)',
            pricePerPack: 'Preis pro Packung (€)',
            cigarettesPerPack: 'Zigaretten pro Packung',
            save: 'Speichern'
        },
        // Notifications section (HTML data-i18n keys)
        notifications: {
            title: '🔔 Benachrichtigungen',
            description: 'Erhalte Benachrichtigungen während die App geöffnet ist.',
            push: {
                label: 'Benachrichtigungen aktivieren',
                description: 'Erlaube der App, dir Benachrichtigungen zu senden'
            },
            milestones: {
                label: 'Meilenstein-Benachrichtigungen',
                description: 'Bei Erreichen eines Gesundheitsmeilensteins'
            },
            daily: {
                label: 'Tägliche Motivation',
                description: 'Einmal täglich um 10:00 Uhr (wenn App geöffnet)'
            }
        },
        // Export section (HTML data-i18n keys)
        export: {
            title: '📦 Deine Daten',
            description: 'Exportiere deine Daten oder teile deine Erfolge.',
            exportData: {
                title: 'Daten exportieren',
                description: 'Lade alle deine Daten als JSON-Datei herunter'
            },
        },
        // Danger zone (HTML data-i18n keys)
        danger: {
            title: '⚠️ Gefahrenzone',
            warning: 'Diese Aktion kann nicht rückgängig gemacht werden!',
            deleteAccount: 'Account löschen'
        },
        save: 'Speichern',
        saving: 'Speichern...',
        saveSuccess: 'Daten erfolgreich gespeichert! Die Seite wird neu geladen.',
        saveError: 'Fehler beim Speichern der Daten: {message}',
        logoutError: 'Logout fehlgeschlagen. Bitte versuche es erneut.',
        validation: {
            quitDateInvalid: 'Bitte gib ein gültiges Rauchstopp-Datum ein.',
            quitDateTooFar: 'Das Rauchstopp-Datum darf höchstens ein Jahr in der Zukunft liegen.',
            quitDateFutureConfirm: 'Dieses Datum liegt in der Zukunft. Die App zeigt dann nur den Countdown und zählt ab diesem Tag neu. Wirklich ändern?',
            quitDateAfterPhase: 'Das Rauchstopp-Datum darf nicht nach dem Beginn einer Raucherphase liegen. Passe zuerst die Raucherphasen an.'
        }
    },

    // Data Export
    dataExport: {
        notLoggedIn: 'Du musst eingeloggt sein um Daten zu exportieren.',
        exportSuccess: 'Deine Daten wurden erfolgreich heruntergeladen!',
        exportError: 'Fehler beim Exportieren der Daten: {message}'
    },

    // Share
    share: {
        title: '📤 Erfolge teilen',
        close: 'Schließen',
        successText: '🎉 Ich bin seit {days} Tagen rauchfrei!\n\n💰 Gespart: {money}\n🚭 Zigaretten vermieden: {cigarettes}\n❤️ Lebenszeit gewonnen: {hours} Stunden\n\n#rauchfrei #byebyesmoke',
        copiedToClipboard: '📋 Text wurde in die Zwischenablage kopiert!\n\nDu kannst ihn jetzt in WhatsApp, Facebook oder wo du möchtest einfügen.',
        modalTitle: 'Teile deinen Erfolg',
        creatingImage: 'Erstelle Bild...',
        imageText: '🎉 Schau dir meinen Fortschritt an! #rauchfrei #byebyesmoke',
        imageError: 'Fehler beim Erstellen des Bildes: {message}',
        imageDownloaded: '📸 Dein Erfolgs-Bild wurde heruntergeladen!\n\nDu kannst es jetzt auf Instagram, WhatsApp, Facebook oder wo du möchtest teilen.',
        // Share modal buttons
        shareSuccess: {
            title: 'Erfolg teilen',
            description: 'Teile deine rauchfreie Zeit mit anderen'
        },
        badge: {
            title: 'Erfolgs-Badge erstellen',
            description: 'Erstelle ein Badge mit deinen Statistiken'
        },
        shareImage: {
            title: 'Als Bild teilen',
            description: 'Erstelle ein Bild für Instagram, WhatsApp & Co.'
        },
        pdf: {
            title: 'PDF-Report erstellen',
            description: 'Exportiere deine Statistiken als PDF-Dokument'
        }
    },

    // Badge
    badge: {
        smokeFree: 'Rauchfrei!',
        anonymousHero: 'Anonymer Held',
        days: 'Tage',
        smokeFreeSub: 'rauchfrei',
        daysSmokeFree: 'Tage rauchfrei',
        saved: 'gespart',
        cigarettesAvoided: 'Zigaretten vermieden',
        lifeGained: 'Lebenszeit gewonnen',
        createdWith: 'Erstellt mit ByeByeSmoke',
        downloadSuccess: '🏆 Dein Erfolgs-Badge wurde heruntergeladen!\n\nDu kannst es jetzt als Profilbild, Wallpaper oder zum Teilen verwenden.',
        createTitle: 'Erfolgs-Badge erstellen',
        createDesc: 'Erstelle ein Badge mit deinen Statistiken',
        healthMilestones: 'Gesundheits-Meilensteine'
    },

    // PDF Report
    pdf: {
        user: 'Benutzer',
        libraryLoading: 'PDF-Bibliothek wird geladen, bitte versuche es erneut.',
        subtitle: 'Dein Rauchfrei-Report',
        createdFor: 'Erstellt für',
        date: 'Datum',
        daysSmokeFree: 'Tage rauchfrei',
        moneySaved: 'Geld gespart',
        cigarettesAvoided: 'Zigaretten vermieden',
        lifeGained: 'Lebenszeit gewonnen',
        timeSaved: 'Zeit gespart',
        co2Avoided: 'CO2 vermieden',
        environmentImpact: 'Umwelt-Impact',
        waterSaved: 'Wasser gespart',
        liters: 'Liter',
        treesSaved: 'Bäume gerettet',
        footer: 'Erstellt mit ByeByeSmoke - byebyesmoke.de',
        downloadSuccess: '📄 Dein PDF-Report wurde erstellt und heruntergeladen!',
        healthMilestones: 'Meilensteine'
    },

    // Heatmap
    heatmap: {
        loading: 'Lade Heatmap...',
        dataUnavailable: 'Heatmap-Daten nicht verfügbar',
        noData: 'Noch keine Verlangen-Daten vorhanden.',
        hint: 'Nutze den Craving-Timer, um deine Verlangen zu tracken.',
        loadError: 'Fehler beim Laden der Heatmap',
        cravings: 'Verlangen',
        less: 'Weniger',
        more: 'Mehr',
        insights: 'Erkenntnisse',
        total: 'Gesamt',
        cravingsLast30Days: 'Verlangen in den letzten 30 Tagen',
        peakDay: 'Höchstes Verlangen am <strong>{day}</strong>',
        peakTime: 'Kritischste Uhrzeit: <strong>{time}</strong>',
        noCravings: 'Kein Verlangen am <strong>{day}</strong> - gut gemacht!',
        notEnoughData: 'Noch nicht genug Daten für Erkenntnisse'
    },

    // Tutorial
    tutorial: {
        close: 'Anleitung schließen',
        srTitle: 'Anleitung',
        next: 'Weiter',
        prev: 'Zurück',
        finish: 'Fertig',
        areas: {
            title: 'Willkommen bei ByeByeSmoke!',
            text: 'Die App hat fünf Bereiche:',
            overview: 'Rauchfreie Zeit, gespartes Geld und nicht gerauchte Zigaretten',
            milestones: 'Was sich im Körper verändert, mit Quellen',
            achievements: 'Abzeichen für das, was du geschafft hast',
            statistics: 'Dein Verlauf und deine Sparziele',
            help: 'SOS-Timer, Atemübungen und Tipps bei Verlangen'
        },
        account: {
            title: 'Gut zu wissen',
            lapseTitle: 'Wieder geraucht?',
            lapseText: 'Trag unter Einstellungen eine Raucherphase ein. Dein bisheriger Fortschritt bleibt erhalten.',
            dateTitle: 'Noch nicht so weit?',
            dateText: 'Du kannst ein Rauchstopp-Datum in der Zukunft wählen und dich darauf vorbereiten.',
            emailTitle: 'Passwort vergessen?',
            emailText: 'Mit einer E-Mail-Adresse in den Einstellungen kannst du es zurücksetzen. Sie ist freiwillig.'
        },
        craving: {
            title: 'Wenn das Verlangen kommt',
            sosTitle: 'SOS-Timer starten',
            sosText: 'Fünf Minuten überbrücken, mit Tipps, Atemübungen oder einem Spiel.',
            moveTitle: 'Kurz bewegen',
            moveText: 'Geh 5 bis 15 Minuten zügig oder steig Treppen.',
            waterTitle: 'Etwas trinken',
            waterText: 'Ein großes Glas Wasser lenkt ab.'
        },
        install: {
            title: 'Als App installieren',
            iosTitle: 'iPhone und iPad (Safari)',
            iosText: 'Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“.',
            androidTitle: 'Android (Chrome)',
            androidText: 'Tippe auf ⋮ und dann auf „App installieren“.',
            desktopTitle: 'Computer',
            desktopText: 'Klicke auf das Installationssymbol in der Adressleiste.',
            note: 'ByeByeSmoke liegt dann als Symbol auf deinem Gerät und öffnet sich auch ohne Internet.'
        }
    },

    // Weekly summary
    // Footer
    footer: {
        about: 'Über ByeByeSmoke',
        privacy: 'Datenschutz',
        imprint: 'Impressum',
        sources: 'Quellen',
        disclaimer: 'Kein Ersatz für medizinische Beratung.'
    },

    // Time units
    time: {
        second: 'Sekunde',
        seconds: 'Sekunden',
        minute: 'Minute',
        minutes: 'Minuten',
        hour: 'Stunde',
        hours: 'Stunden',
        hoursShort: '{count} Std.',
        day: 'Tag',
        days: '{count} Tage',
        week: 'Woche',
        weeks: '{count} Wochen',
        month: 'Monat',
        months: '{count} Monate',
        year: 'Jahr',
        years: '{count} Jahre',
        remaining: 'Noch {time}',
        ago: 'vor {time}',
        in: 'in {time}',
        dayNamesShort: {
            sunday: 'So',
            monday: 'Mo',
            tuesday: 'Di',
            wednesday: 'Mi',
            thursday: 'Do',
            friday: 'Fr',
            saturday: 'Sa'
        }
    },

    // Common
    common: {
        loading: 'Laden...',
        close: 'Schließen',
    },

    // Auth
    auth: {
        deletePasswordPrompt: 'Gib zur Bestätigung dein Passwort ein. Dein Account und alle Daten werden gelöscht.',
        deleteWrongPassword: 'Falsches Passwort. Es wurde nichts gelöscht.',
        deleteCancel: 'Abbrechen',
        notLoggedIn: 'Nicht angemeldet',
        registerFailed: 'Registrierung fehlgeschlagen',
        usernameTaken: 'Benutzername bereits vergeben',
        passwordWeak: 'Passwort zu schwach (mindestens 6 Zeichen)',
        loginFailed: 'Login fehlgeschlagen',
        invalidCredentials: 'Benutzername, E-Mail-Adresse oder Passwort ist falsch.',
        useEmailHint: 'Falls du eine E-Mail-Adresse hinterlegt hast, melde dich mit ihr an.',
        invalidUsername: 'Ungültiger Benutzername',
        logoutFailed: 'Logout fehlgeschlagen',
        userDataNotFound: 'Benutzerdaten nicht gefunden',
        saveDataAction: 'Daten speichern',
        deleteAccountAction: 'Account löschen',
        deleteConfirm: 'Bist du sicher, dass du deinen Account löschen möchtest? Diese Aktion kann nicht rückgängig gemacht werden!',
        deleteSuccess: 'Account erfolgreich gelöscht',
        deleteError: 'Fehler beim Löschen des Accounts: {message}',
    },

    // Milestones data
    milestonesData: {
        '20min': {
            title: '20 bis 30 Minuten',
            description: 'Die akute Wirkung der letzten Zigarette auf Puls und Blutdruck klingt ab',
            detailedInfo: 'Jede Zigarette treibt Puls und Blutdruck kurzfristig nach oben und macht die Gefäße steifer. Diese akute Wirkung lässt innerhalb von etwa einer halben Stunde nach. Gemessen wurde das bei Raucherinnen und Rauchern direkt nach einer Zigarette, nicht über längere Zeit nach dem Rauchstopp.'
        },
        '12hours': {
            title: '8 bis 24 Stunden',
            description: 'Kohlenmonoxid im Blut sinkt auf Nichtraucher-Niveau',
            detailedInfo: 'Kohlenmonoxid aus dem Rauch blockiert den Sauerstofftransport im Blut. Im Wachzustand halbiert sich der Wert etwa alle 4 bis 5 Stunden, im Schlaf langsamer. Nach 8 bis 24 Stunden liegt er im Bereich von Nichtrauchenden.'
        },
        '3days': {
            title: '1 bis 3 Tage',
            description: 'Nikotin ist aus dem Blut verschwunden',
            detailedInfo: 'Nikotin hat eine Halbwertszeit von etwa 2 Stunden, sein Abbauprodukt Cotinin von etwa 16 Stunden. Nach 1 bis 3 Tagen ist beides weitgehend aus dem Blut verschwunden, im Urin ist Cotinin noch einige Tage nachweisbar. Das gilt nur ohne Nikotinersatz.'
        },
        '1week': {
            title: '1 Woche',
            description: 'Die härteste Phase des Entzugs ist geschafft',
            detailedInfo: 'Entzugserscheinungen wie Reizbarkeit, Unruhe, Konzentrationsprobleme und schlechter Schlaf sind in der ersten Woche am stärksten. In dieser Zeit passieren auch die meisten Rückfälle. Danach wird es in der Regel leichter.'
        },
        withdrawal: {
            title: '2 bis 4 Wochen',
            description: 'Entzugserscheinungen klingen meist ab',
            detailedInfo: 'Bei den meisten Menschen sind die Entzugserscheinungen nach 2 bis 4 Wochen weitgehend vorbei. Das ist von Mensch zu Mensch sehr unterschiedlich. Das Verlangen nach einer Zigarette wird seltener und schwächer, kann aber in gewohnten Situationen noch lange auftauchen.'
        },
        mood: {
            title: 'Etwa 6 Wochen',
            description: 'Angst und Stress sind meist geringer als beim Rauchen',
            detailedInfo: 'Viele glauben, Rauchen entspanne. Studien zeigen das Gegenteil: Einige Wochen nach dem Rauchstopp sind Angst, Stress und depressive Stimmung im Schnitt etwas geringer als bei Menschen, die weiterrauchen. Der Effekt ist klein bis mittel.'
        },
        taste: {
            title: '2 Wochen bis 2 Monate',
            description: 'Der Geschmackssinn erholt sich schrittweise',
            detailedInfo: 'In einer kleinen Studie war der Geschmackssinn nach 2 Wochen messbar besser. Verschiedene Bereiche der Zunge erholten sich über etwa 2 Monate. Für den Geruchssinn gibt es dazu kaum Daten.'
        },
        circulation: {
            title: '2 bis 12 Wochen',
            description: 'Kreislauf und Lungenfunktion verbessern sich',
            detailedInfo: 'Schon nach etwa 2 Wochen verklumpen die Blutplättchen weniger und der oxidative Stress im Blut sinkt. Laut WHO verbessern sich in den ersten 2 bis 12 Wochen Durchblutung und Lungenfunktion. Wer wieder raucht, verliert diese Effekte schnell.'
        },
        receptors: {
            title: '6 bis 12 Wochen',
            description: 'Die Nikotinrezeptoren im Gehirn sind wieder auf Nichtraucher-Niveau',
            detailedInfo: 'Rauchen vermehrt bestimmte Nikotin-Bindestellen im Gehirn. In einer kleinen Bildgebungsstudie waren sie nach einer Woche bis einem Monat noch erhöht und nach 6 bis 12 Wochen auf dem Niveau von Nichtrauchenden.'
        },
        cough: {
            title: '1 bis 9 Monate',
            description: 'Husten und Kurzatmigkeit nehmen ab',
            detailedInfo: 'Husten, Auswurf und Kurzatmigkeit gehen bei den meisten zurück. In den ersten Wochen kann der Husten auch zunehmen, weil die Atemwege Schleim abtransportieren. Bei über 80 % der Menschen mit chronischem Husten war er nach einem Jahr verschwunden.'
        },
        '1year': {
            title: '1 Jahr',
            description: 'Die Lungenfunktion ist etwas besser, der weitere Abbau nur noch halb so schnell',
            detailedInfo: 'Im ersten Jahr steigt die Lungenfunktion (FEV1) im Schnitt um etwa 2 %. Danach nimmt sie nur noch etwa halb so schnell ab wie bei Menschen, die weiterrauchen, also etwa so wie bei Nichtrauchenden. Schäden, die schon da sind, bilden sich nicht zurück.'
        },
        '1yearVessels': {
            title: '1 Jahr',
            description: 'Die Gefäßinnenwand arbeitet messbar besser',
            detailedInfo: 'In einer großen Studie arbeitete die Innenwand der Blutgefäße ein Jahr nach dem Rauchstopp messbar besser, auch bei Menschen, die zugenommen hatten. Das ist ein früher Hinweis auf ein sinkendes Risiko für Herz-Kreislauf-Erkrankungen.'
        },
        '2years': {
            title: '1 bis 2 Jahre',
            description: 'Das Herzinfarktrisiko sinkt deutlich',
            detailedInfo: 'Ein bis zwei Jahre nach dem Rauchstopp ist das Risiko für einen Herzinfarkt deutlich niedriger als bei Menschen, die weiterrauchen. Die WHO spricht nach einem Jahr von einer Halbierung des Risikos für koronare Herzkrankheit, neuere Auswertungen sind vorsichtiger.'
        },
        '5years': {
            title: '3 bis 6 Jahre',
            description: 'Das zusätzliche Risiko für koronare Herzkrankheit hat sich halbiert',
            detailedInfo: 'Nach 3 bis 6 Jahren ist das durch Rauchen verursachte zusätzliche Risiko für koronare Herzkrankheit etwa halb so groß wie bei Menschen, die weiterrauchen. Im Vergleich zu Menschen, die nie geraucht haben, ist es noch erhöht.'
        },
        '10years': {
            title: '10 Jahre',
            description: 'Das Lungenkrebsrisiko ist etwa halb so hoch wie bei Weiterrauchenden',
            detailedInfo: 'Nach 10 Jahren ist das Lungenkrebsrisiko etwa halb so hoch wie bei Menschen, die weiterrauchen. Im Vergleich zu Menschen, die nie geraucht haben, bleibt es aber deutlich erhöht, besonders nach starkem Rauchen.'
        },
        stroke: {
            title: '5 bis 15 Jahre',
            description: 'Das Schlaganfallrisiko nähert sich dem von Nichtrauchenden',
            detailedInfo: 'Das Schlaganfallrisiko sinkt nach dem Rauchstopp kontinuierlich. Je nach Studie und Menge, die geraucht wurde, liegt es nach 5 bis 15 Jahren etwa auf dem Niveau von Menschen, die nie geraucht haben.'
        },
        '15years': {
            title: '10 bis 15 Jahre',
            description: 'Das Herz-Kreislauf-Risiko nähert sich dem von Nichtrauchenden',
            detailedInfo: 'Wer wenig geraucht hat, erreicht nach etwa 10 bis 15 Jahren ungefähr das Herz-Kreislauf-Risiko von Menschen, die nie geraucht haben. Nach starkem Rauchen kann es 25 Jahre und länger leicht erhöht bleiben.'
        },
        '20years': {
            title: '20 Jahre',
            description: 'Vom zusätzlichen Lungenkrebsrisiko ist nur noch etwa ein Fünftel übrig',
            detailedInfo: 'Nach 20 Jahren ist vom zusätzlichen Lungenkrebsrisiko nur noch etwa ein Fünftel übrig. Ganz verschwindet es nie: Nach starkem Rauchen ist das Risiko auch nach 25 Jahren noch mehrfach höher als bei Menschen, die nie geraucht haben.'
        }
    },

    // Achievements data
    achievements: {
        title: 'Erfolge',
        first_hour: {
            title: 'Erste Stunde',
            description: '60 Minuten stark!'
        },
        first_day: {
            title: 'Erster Tag',
            description: '24 Stunden rauchfrei'
        },
        two_days: {
            title: 'Zwei Tage',
            description: '48 Stunden geschafft'
        },
        three_days: {
            title: 'Durchbruch',
            description: '3 Tage geschafft'
        },
        five_days: {
            title: 'Fünf Tage',
            description: 'Fast eine Woche!'
        },
        one_week: {
            title: 'Eine Woche',
            description: '7 Tage stark'
        },
        ten_days: {
            title: 'Zehn Tage',
            description: 'Zweistellig!'
        },
        two_weeks: {
            title: 'Zweite Woche',
            description: '14 Tage frei'
        },
        three_weeks: {
            title: 'Drei Wochen',
            description: '21 Tage Power'
        },
        one_month: {
            title: 'Ein Monat',
            description: '30 Tage Erfolg'
        },
        forty_days: {
            title: 'Vierzig Tage',
            description: 'Fantastisch!'
        },
        fifty_days: {
            title: 'Champion',
            description: '50 Tage durch'
        },
        two_months: {
            title: 'Zwei Monate',
            description: '60 Tage stark'
        },
        seventy_days: {
            title: 'Siebzig Tage',
            description: 'Unaufhaltbar!'
        },
        three_months: {
            title: 'Drei Monate',
            description: '90 Tage Freiheit'
        },
        hundred_days: {
            title: 'Hundert Tage',
            description: '100 Tage Freiheit'
        },
        four_months: {
            title: 'Vier Monate',
            description: '120 Tage stark'
        },
        five_months: {
            title: 'Fünf Monate',
            description: '150 Tage durch'
        },
        six_months: {
            title: 'Halbjahr',
            description: '6 Monate stark'
        },
        seven_months: {
            title: 'Sieben Monate',
            description: '210 Tage Erfolg'
        },
        nine_months: {
            title: 'Neun Monate',
            description: '270 Tage frei'
        },
        ten_months: {
            title: 'Zehn Monate',
            description: '300 Tage Power'
        },
        one_year: {
            title: 'Ein Jahr',
            description: '365 Tage Erfolg'
        },
        five_hundred: {
            title: 'Fünfhundert',
            description: '500 Tage Legende'
        },
        two_years: {
            title: 'Zwei Jahre',
            description: '730 Tage frei'
        },
        thousand: {
            title: 'Tausend Tage',
            description: 'Absolute Legende!'
        },
        three_years: {
            title: 'Drei Jahre',
            description: '1095 Tage stark'
        },
        five_years: {
            title: 'Fünf Jahre',
            description: '1825 Tage Meister'
        },
        ten_years: {
            title: 'Zehn Jahre',
            description: 'Absolute Ikone!'
        },
        save_50: {
            title: 'Erste 50 €',
            description: '50 € gespart'
        },
        save_100: {
            title: 'Hundert Euro',
            description: '100 € gespart'
        },
        save_250: {
            title: 'Kleines Polster',
            description: '250 € gespart'
        },
        save_500: {
            title: 'Sparer',
            description: '500 € gespart'
        },
        save_750: {
            title: 'Dreiviertel',
            description: '750 € gespart'
        },
        save_1000: {
            title: 'Geldmagnet',
            description: '1.000 € gespart'
        },
        save_1500: {
            title: 'Sparschwein',
            description: '1.500 € gespart'
        },
        save_2000: {
            title: 'Zweitausend',
            description: '2.000 € gespart'
        },
        save_3000: {
            title: 'Vermögensaufbau',
            description: '3.000 € gespart'
        },
        save_5000: {
            title: 'Fünftausend',
            description: '5.000 € gespart'
        },
        save_10000: {
            title: 'Zehntausend',
            description: '10.000 € gespart!'
        },
        cigs_10: {
            title: 'Erste Zehn',
            description: '10 nicht geraucht'
        },
        cigs_50: {
            title: 'Fünfzig weg',
            description: '50 nicht geraucht'
        },
        cigs_100: {
            title: 'Zähler',
            description: '100 nicht geraucht'
        },
        cigs_250: {
            title: 'Zweihundertfünfzig',
            description: '250 nicht geraucht'
        },
        cigs_500: {
            title: 'Fünfhundert',
            description: '500 nicht geraucht'
        },
        cigs_1000: {
            title: 'Meister',
            description: '1000 nicht geraucht'
        },
        cigs_2000: {
            title: 'Zweitausend',
            description: '2000 nicht geraucht'
        },
        cigs_5000: {
            title: 'Fünftausend',
            description: '5000 nicht geraucht'
        },
        cigs_10000: {
            title: 'Zehntausend',
            description: '10000 nicht geraucht!'
        },
        life_1h: {
            title: 'Erste Stunde',
            description: '1 Stunde Leben gewonnen'
        },
        life_12h: {
            title: 'Halber Tag',
            description: '12 Stunden Leben gewonnen'
        },
        life_24h: {
            title: 'Ein Tag Leben',
            description: '24 Stunden Leben gewonnen'
        },
        life_48h: {
            title: 'Zwei Tage Leben',
            description: '48 Stunden Leben gewonnen'
        },
        life_100h: {
            title: 'Hundert Stunden',
            description: '100 Stunden Leben gewonnen'
        },
        life_1w: {
            title: 'Eine Woche Leben',
            description: '168 Stunden Leben gewonnen'
        },
        life_500h: {
            title: 'Fünfhundert Stunden',
            description: '500 Stunden Leben gewonnen'
        },
        life_1000h: {
            title: 'Tausend Stunden',
            description: '1000 Stunden Leben gewonnen'
        },
        water_100: {
            title: 'Erste Tropfen',
            description: '100 Liter Wasser gespart'
        },
        water_500: {
            title: 'Dusche gespart',
            description: '500 Liter Wasser gespart'
        },
        water_1000: {
            title: 'Badewanne voll',
            description: '1000 Liter Wasser gespart'
        },
        water_5000: {
            title: 'Kleiner Pool',
            description: '5000 Liter Wasser gespart'
        },
        water_10000: {
            title: 'Wasserheld',
            description: '10000 Liter Wasser gespart'
        },
        co2_1: {
            title: 'Grüner Start',
            description: '1 kg CO₂ vermieden'
        },
        co2_5: {
            title: 'Baumpfleger',
            description: '5 kg CO₂ vermieden'
        },
        co2_10: {
            title: 'Waldfreund',
            description: '10 kg CO₂ vermieden'
        },
        co2_25: {
            title: 'Naturschützer',
            description: '25 kg CO₂ vermieden'
        },
        co2_50: {
            title: 'Klimaheld',
            description: '50 kg CO₂ vermieden'
        },
        co2_100: {
            title: 'Erdbewahrer',
            description: '100 kg CO₂ vermieden'
        },
        time_10h: {
            title: 'Zehn Stunden',
            description: '10 Stunden Zeit gespart'
        },
        time_24h: {
            title: 'Ein Tag Zeit',
            description: '24 Stunden Zeit gespart'
        },
        time_50h: {
            title: 'Fünfzig Stunden',
            description: '50 Stunden Zeit gespart'
        },
        time_100h: {
            title: 'Hundert Stunden',
            description: '100 Stunden Zeit gespart'
        },
        time_168h: {
            title: 'Eine Woche Zeit',
            description: '168 Stunden Zeit gespart'
        },
        time_500h: {
            title: 'Fünfhundert Stunden',
            description: '500 Stunden Zeit gespart'
        },
        health_1: {
            title: 'Erste Veränderung',
            description: '1 Gesundheits-Meilenstein erreicht'
        },
        health_3: {
            title: 'Durchatmen',
            description: '3 Gesundheits-Meilensteine erreicht'
        },
        health_5: {
            title: 'Spürbar',
            description: '5 Gesundheits-Meilensteine erreicht'
        },
        health_8: {
            title: 'Auf gutem Weg',
            description: '8 Gesundheits-Meilensteine erreicht'
        },
        health_11: {
            title: 'Langer Atem',
            description: '11 Gesundheits-Meilensteine erreicht'
        },
        health_14: {
            title: 'Bergluft',
            description: '14 Gesundheits-Meilensteine erreicht'
        }
    },

    // Motivations
    motivations: [
        "Jeder Tag ohne Zigarette ist ein Sieg für deine Gesundheit!",
        "Dein Körper dankt dir für jeden rauchfreien Tag. Du schaffst das!",
        "Die ersten Tage sind die härtesten - und du meisterst sie!",
        "Mit jedem Tag wirst du stärker und gesünder. Weiter so!",
        "Deine Lungen reinigen sich jeden Tag ein bisschen mehr.",
        "Du investierst in dein Leben und deine Zukunft. Fantastisch!",
        "Jede nicht gerauchte Zigarette ist Zeit, die du deinem Leben hinzufügst.",
        "Du bist stärker als die Sucht. Beweise es dir selbst!",
        "Dein Geruchs- und Geschmackssinn kehren zurück. Genieße es!",
        "Stolz auf dich! Du gehst deinen Weg konsequent weiter.",
        "Dein Herz schlägt gesünder mit jedem rauchfreien Tag.",
        "Die Freiheit von der Sucht ist unbezahlbar. Du erreichst sie!",
        "Denk daran: Das Verlangen vergeht, aber dein Stolz bleibt!",
        "Du bist ein Vorbild für andere! Bleib stark!",
        "Jeder rauchfreie Atemzug ist ein Geschenk an dich selbst."
    ],

    // Notifications
    notifications: {
        enableNotifications: 'Benachrichtigungen aktivieren',
        alerts: {
            notSupported: 'Dein Browser unterstützt keine Push-Benachrichtigungen.',
            blocked: 'Du hast Benachrichtigungen blockiert. Bitte aktiviere sie in deinen Browser-Einstellungen.'
        },
        milestoneReached: 'Meilenstein erreicht!',
        dailyMotivation: 'Tägliche Motivation',
        motivation: {
            success: 'Jeder rauchfreie Tag ist ein Erfolg!',
            stronger: 'Du bist stärker als dein Verlangen!',
            health: 'Deine Gesundheit dankt es dir!',
            easier: 'Bleib dran - es wird jeden Tag leichter!',
            future: 'Du investierst in deine Zukunft!',
            proud: 'Stolz auf dich - weiter so!',
            lungs: 'Jeder Tag ohne Rauch zählt für deine Lunge!',
            roleModel: 'Du bist ein Vorbild für andere!',
            freedom: 'Freiheit statt Abhängigkeit - du schaffst das!'
        },
        testSuccess: 'Benachrichtigungen funktionieren!'
    },

    // Mini Games
    miniGames: {
        tap: {
            name: 'Punkte tippen',
            description: 'Tippe auf die Ziele!',
        },
        memory: {
            description: 'Finde die Paare!',
        },
    },

    // Weekly Summary
    weeklySummary: {
        title: 'Dein Wochenrückblick',
        cravingsOvercome: 'Cravings überwunden',
        saved: 'gespart',
        avoided: 'Zigaretten vermieden',
        totalDays: 'Tage rauchfrei insgesamt',
        message: 'Weiter so - du machst das großartig!',
        button: 'Alles klar!'
    },

    // Progress Goals
    progressGoals: {
        saveGoals: 'Ziele speichern',
        clickToEdit: 'Klicken zum Bearbeiten',
        days: 'Tage',
        cigarettes: 'Zigaretten',
        editDaysGoal: 'Tage-Ziel bearbeiten',
        editMoneyGoal: 'Geld-Ziel bearbeiten',
        editCigarettesGoal: 'Zigaretten-Ziel bearbeiten',
        newGoal: 'Neues Ziel:',
        cancel: 'Abbrechen',
        save: 'Speichern',
        invalidValue: 'Bitte gib einen gültigen Wert zwischen 1 und 100.000 ein.'
    },

    // Breathing Exercises
    breathingExercises: {
        '478': {
            name: '4-7-8 Technik',
            description: 'Beruhigende Atmung für Entspannung',
            totalTime: '~1,5 Minuten',
            benefits: 'Kann beim Entspannen helfen'
        },
        inhale: 'Einatmen',
        exhale: 'Ausatmen',
        hold: 'Halten',
        cycle: 'Zyklus {current} von {total}',
        done: 'Geschafft!',
        completed: 'Du hast die Übung abgeschlossen',
        box: {
            description: 'Gleichmäßige Atmung für Balance und Fokus',
            totalTime: '~1 Minute',
            benefits: 'Kann beruhigen und beim Fokussieren helfen'
        }
    },

    // Charts
    charts: {
        moneySaved: 'Geld gespart (€)',
        cigarettesNotSmoked: 'Zigaretten nicht geraucht',
    },

    // Craving Stats
    cravingStats: {
        totalOvercome: 'Gesamt überwunden',
        maxPerDay: 'Maximum an einem Tag',
        trend: {
            decreasing: 'Trend: Abnehmend',
            increasing: 'Trend: Zunehmend',
            stable: 'Trend: Stabil'
        },
        todayOvercome: 'Heute überwunden',
        avgPerDay: 'Ø pro Tag (7 Tage)',
        total30Days: 'Gesamt (30 Tage)',
        loadError: 'Statistiken konnten nicht geladen werden.',
        chartLabel: 'Überwundene Cravings'
    },

    // Months
    months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
};
