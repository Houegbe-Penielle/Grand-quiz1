/* =====================================================
   GRANDQUIZ — QUIZVERSE ENGINE
   20 DOMAINES | 3 DIFFICULTÉS | 360 QUESTIONS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =================================================
    // 1. RÉCUPÉRATION DES ÉLÉMENTS HTML
    // =================================================

    const splashScreen = document.getElementById("splash-screen");

    const playButton = document.getElementById("play-button");
    const exploreButton = document.getElementById("explore-button");

    const quizButton = document.getElementById("quizverse-button");
    const duelButton = document.getElementById("duels-button");
    const tournamentButton = document.getElementById("tournaments-button");
    const competitionButton = document.getElementById("competitions-button");

    const difficultyScreen = document.getElementById("difficulty-screen");
    const questionScreen = document.getElementById("quiz-question-screen");
    const resultScreen = document.getElementById("quiz-result-screen");
    const challengeModeBanner = document.getElementById("challenge-mode-banner");
    const challengeResultSummary = document.getElementById("challenge-result-summary");
    const quizResultTitle = document.getElementById("quiz-result-title");
    const quizSectionHeading = document.querySelector("#quizverse-game .section-heading h2");
    const quizTopBar = document.querySelector(".quiz-top-bar");
    const quizProgressContainer = document.querySelector(".progress-container");
    const questionCard = document.querySelector("#quiz-question-screen .question-card");
    const challengeSetup = document.getElementById("challenge-setup");
    const challengeSetupTitle = document.getElementById("challenge-setup-title");
    const multiplayerPlayerName = document.getElementById("multiplayer-player-name");
    const roomConnectControls = document.getElementById("room-connect-controls");
    const createRoomButton = document.getElementById("create-room-button");
    const joinRoomButton = document.getElementById("join-room-button");
    const joinRoomCode = document.getElementById("join-room-code");
    const multiplayerConfigHelp = document.getElementById("multiplayer-config-help");
    const roomLobby = document.getElementById("room-lobby");
    const roomCodeDisplay = document.getElementById("room-code-display");
    const roomLobbyStatus = document.getElementById("room-lobby-status");
    const roomTeamRoster = document.getElementById("room-team-roster");
    const startOnlineGameButton = document.getElementById("start-online-game-button");
    const onlineDifficultyButtons = document.querySelectorAll(".online-difficulty-button");
    const onlineDifficultyStatus = document.getElementById("online-difficulty-status");
    const levelProgression = document.getElementById("level-progression");
    const levelProgressionStatus = document.getElementById("level-progression-status");
    const startNextLevelButton = document.getElementById("start-next-level-button");
    const multiplayerError = document.getElementById("multiplayer-error");
    const buzzerPanel = document.getElementById("buzzer-panel");
    const buzzerStatus = document.getElementById("buzzer-status");
    const buzzerButtonContainer = document.querySelector(".buzzer-buttons");
    let buzzerButtons = [];
    const buzzerAnswerForm = document.getElementById("buzzer-answer-form");
    const buzzerAnswerInput = document.getElementById("buzzer-answer-input");

    const difficultyButtons = document.querySelectorAll(".difficulty-button");
    const difficultyProgressLabels =
        document.querySelectorAll(".difficulty-progress");
    const levelAvailabilityNote = document.getElementById("level-availability-note");
    const levelResumePanel = document.getElementById("level-resume-panel");
    const levelResumeStatus = document.getElementById("level-resume-status");
    const continueLevelButton = document.getElementById("continue-level-button");
    const restartProgressionButton =
        document.getElementById("restart-progression-button");
    const levelResultSummary = document.getElementById("level-result-summary");

    const questionNumber = document.getElementById("question-number");
    const quizScore = document.getElementById("quiz-score");
    const quizTimer = document.getElementById("quiz-timer");
    const progressBar = document.getElementById("quiz-progress-bar");

    const questionText = document.getElementById("quiz-question");
    const answersContainer = document.getElementById("quiz-answers");
    const feedback = document.getElementById("quiz-feedback");

    const hintButton = document.getElementById("hint-button");
    const hintBox = document.getElementById("hint-box");
    const hintText = document.getElementById("hint-text");
    const nextHintButton = document.getElementById("next-hint-button");
    const revealAnswerButton = document.getElementById("reveal-answer-button");

    const nextQuestionButton = document.getElementById("next-question-button");

    const finalScore = document.getElementById("final-score");
    const restartButton = document.getElementById("restart-quiz-button");
    const backToGamesButton = document.getElementById("back-to-games-button");
    const backToGamesFromDifficultyButton =
        document.getElementById("back-to-games-from-difficulty-button");

    const languageButton = document.getElementById("language-button");
    const languageSelect = document.getElementById("language-select");
    const profileButton = document.getElementById("profile-button");
    const editProfileButton = document.getElementById("edit-profile");
    const deleteProfileButton = document.getElementById("delete-profile");
    const competitionSectionButton = document.getElementById("competition-button");
    const tournamentSectionButton = document.getElementById("start-tournament-button");
    const accountEmail = document.getElementById("account-email");
    const accountPassword = document.getElementById("account-password");
    const signInButton = document.getElementById("sign-in-button");
    const createAccountButton = document.getElementById("create-account-button");
    const signOutButton = document.getElementById("sign-out-button");
    const accountStatus = document.getElementById("account-status");
    const heroPlayerXp = document.getElementById("hero-player-xp");
    const xpTracks = document.querySelectorAll(".xp-track");
    const rankingPlayerXp = document.getElementById("ranking-player-xp");
    const profilePlayerXp = document.getElementById("profile-player-xp");
    const profilePlayerLevel = document.getElementById("profile-player-level");
    const heroPlayerLevel = document.getElementById("hero-player-level");
    const profilePlayerPoints = document.getElementById("profile-player-points");
    const profilePlayerWins = document.getElementById("profile-player-wins");
    const profileSetupOverlay = document.getElementById("profile-setup-overlay");
    const profileSetupForm = document.getElementById("profile-setup-form");
    const profileDisplayName = document.getElementById("profile-display-name");
    const profileAvatarChoice = document.getElementById("profile-avatar-choice");
    const profilePhotoUpload = document.getElementById("profile-photo-upload");
    const profilePhotoPreview = document.getElementById("profile-photo-preview");
    const profilePhotoFallback = document.getElementById("profile-photo-fallback");
    const removeProfilePhotoButton =
        document.getElementById("remove-profile-photo");
    const profileSaveButton =
        profileSetupForm.querySelector('button[type="submit"]');
    const profileSetupTitle = document.getElementById("profile-setup-title");
    const profileSetupStatus = document.getElementById("profile-setup-status");
    let playerProfile = null;
    let pendingProfilePhoto = null;


    // =================================================
    // 2. DONNÉES DES DOMAINES
    // =================================================

    const domainNames = {
        culture: "Culture générale",
        mathematics: "Mathématiques",
        computer: "Informatique",
        programming: "Programmation",
        science: "Sciences",
        physics: "Physique",
        chemistry: "Chimie",
        biology: "Biologie",
        history: "Histoire",
        geography: "Géographie",
        astronomy: "Astronomie",
        literature: "Littérature",
        philosophy: "Philosophie",
        economics: "Économie",
        technology: "Technologie",
        sport: "Sport",
        art: "Art et musique",
        languages: "Langues",
        cinema: "Cinéma et divertissement",
        logic: "Logique et raisonnement"
    };


    // =================================================
    // 3. BANQUE DE QUESTIONS
    //
    // Format :
    // [Question, [réponses], bonne réponse, [3 indices], explication factuelle]
    //
    // La bonne réponse commence à 0.
    // =================================================

    const questionBank = {

        // =============================================
        // CULTURE GÉNÉRALE
        // =============================================

        culture: {

            easy: [
                [
                    "Quelle est la capitale de la France ?",
                    ["Madrid", "Paris", "Rome", "Berlin"],
                    1,
                    ["C'est une grande ville européenne.", "Elle est célèbre pour sa tour Eiffel.", "Son nom commence par P."]
                ],
                [
                    "Combien y a-t-il de jours dans une semaine ?",
                    ["5", "6", "7", "8"],
                    2,
                    ["C'est moins de dix.", "Il y a cinq jours ouvrables habituels.", "La semaine comprend sept jours."]
                ]
            ],

            medium: [
                [
                    "Quel est le plus grand océan du monde ?",
                    ["Atlantique", "Indien", "Arctique", "Pacifique"],
                    3,
                    ["Il couvre une immense partie de la planète.", "Il se situe entre l'Asie et les Amériques.", "Son nom commence par P."]
                ],
                [
                    "Combien de continents compte-t-on généralement ?",
                    ["5", "6", "7", "8"],
                    2,
                    ["L'Afrique et l'Europe en font partie.", "L'Asie est l'un d'eux.", "On en compte sept dans le modèle le plus courant."]
                ]
            ],

            hard: [
                [
                    "Quel est le plus petit pays du monde ?",
                    ["Monaco", "Vatican", "Malte", "Luxembourg"],
                    1,
                    ["Il se trouve en Europe.", "Il est entièrement enclavé dans Rome.", "C'est un État dirigé par le pape."]
                ],
                [
                    "Quelle civilisation a construit Machu Picchu ?",
                    ["Les Mayas", "Les Aztèques", "Les Incas", "Les Romains"],
                    2,
                    ["Elle s'est développée en Amérique du Sud.", "Son territoire principal se situait dans les Andes.", "Il s'agit de la civilisation inca."]
                ]
            ]
        },


        // =============================================
        // MATHÉMATIQUES
        // =============================================

        mathematics: {

            easy: [
                [
                    "Combien font 8 × 7 ?",
                    ["48", "54", "56", "64"],
                    2,
                    ["Le résultat est supérieur à 50.", "C'est le double de 28.", "8 multiplié par 7 donne 56."]
                ],
                [
                    "Combien vaut la moitié de 100 ?",
                    ["25", "40", "50", "60"],
                    2,
                    ["Il faut diviser par deux.", "C'est un nombre entier.", "La moitié de 100 est 50."]
                ]
            ],

            medium: [
                [
                    "Quelle est la valeur de 12² ?",
                    ["124", "144", "132", "154"],
                    1,
                    ["Il faut multiplier 12 par lui-même.", "12 × 10 = 120.", "12 × 12 = 144."]
                ],
                [
                    "Combien vaut 25 % de 200 ?",
                    ["25", "40", "50", "75"],
                    2,
                    ["25 % représente un quart.", "Divise 200 par 4.", "La réponse est 50."]
                ]
            ],

            hard: [
                [
                    "Quelle est la dérivée de f(x) = x² ?",
                    ["x", "2x", "x³", "2"],
                    1,
                    ["Utilise la règle de dérivation des puissances.", "On multiplie par l'exposant.", "La dérivée est 2x."]
                ],
                [
                    "Quelle est la somme des angles d'un triangle euclidien ?",
                    ["90°", "180°", "270°", "360°"],
                    1,
                    ["Elle est indépendante de la forme du triangle.", "Un angle plat mesure 180°.", "La somme vaut 180°."]
                ]
            ]
        },


        // =============================================
        // INFORMATIQUE
        // =============================================

        computer: {

            easy: [
                [
                    "Que signifie CPU ?",
                    ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Power Unit"],
                    0,
                    ["C'est un composant de l'ordinateur.", "Il est souvent appelé processeur.", "Son nom anglais signifie unité centrale de traitement."]
                ],
                [
                    "Quel appareil permet de déplacer le curseur à l'écran ?",
                    ["Clavier", "Souris", "Imprimante", "Microphone"],
                    1,
                    ["Il se tient généralement dans la main.", "Il possède souvent deux boutons.", "C'est la souris."]
                ]
            ],

            medium: [
                [
                    "Combien de bits contient un octet ?",
                    ["4", "8", "16", "32"],
                    1,
                    ["C'est une unité informatique.", "Un demi-octet contient quatre bits.", "Un octet contient huit bits."]
                ],
                [
                    "Quel système d'exploitation est développé par Microsoft ?",
                    ["Linux", "macOS", "Windows", "Android"],
                    2,
                    ["Il est très utilisé sur les PC.", "Il existe plusieurs versions de ce système.", "C'est Windows."]
                ]
            ],

            hard: [
                [
                    "Quel protocole permet de sécuriser les communications Web ?",
                    ["HTTP", "FTP", "HTTPS", "SMTP"],
                    2,
                    ["Il est utilisé dans les adresses Web.", "Il ajoute une couche de sécurité à HTTP.", "Il s'agit de HTTPS."]
                ],
                [
                    "Quel est le rôle principal de la RAM ?",
                    ["Stocker définitivement les fichiers", "Conserver temporairement les données utilisées", "Refroidir le processeur", "Afficher les images"],
                    1,
                    ["C'est une mémoire.", "Elle est volatile.", "Elle conserve temporairement les données en cours d'utilisation."]
                ]
            ]
        },


        // =============================================
        // PROGRAMMATION
        // =============================================

        programming: {

            easy: [
                [
                    "Quel langage est principalement utilisé pour structurer une page Web ?",
                    ["HTML", "Python", "C", "SQL"],
                    0,
                    ["Il utilise des balises.", "Il travaille avec CSS et JavaScript.", "C'est HTML."]
                ],
                [
                    "Quel mot-clé permet de déclarer une variable en JavaScript ?",
                    ["print", "let", "echo", "class"],
                    1,
                    ["Il existe aussi const et var.", "Il commence par la lettre L.", "C'est let."]
                ]
            ],

            medium: [
                [
                    "Quelle est la valeur de typeof 42 en JavaScript ?",
                    ["string", "boolean", "number", "object"],
                    2,
                    ["42 est un nombre.", "JavaScript possède un type numérique.", "Le résultat est number."]
                ],
                [
                    "Quel symbole permet de comparer strictement deux valeurs en JavaScript ?",
                    ["=", "==", "===", "!="],
                    2,
                    ["Il comporte trois caractères identiques.", "Il vérifie aussi le type.", "C'est ===."]
                ]
            ],

            hard: [
                [
                    "Quelle structure JavaScript permet de parcourir un tableau avec un indice ?",
                    ["if", "for", "switch", "try"],
                    1,
                    ["C'est une boucle.", "Elle peut contenir une initialisation, une condition et une mise à jour.", "C'est la boucle for."]
                ],
                [
                    "Que retourne Array.isArray([]) ?",
                    ["false", "null", "undefined", "true"],
                    3,
                    ["La méthode vérifie si une valeur est un tableau.", "Les crochets créent un tableau vide.", "Le résultat est true."]
                ]
            ]
        },


        // =============================================
        // SCIENCES
        // =============================================

        science: {

            easy: [
                [
                    "Quelle étoile éclaire la Terre ?",
                    ["Sirius", "Le Soleil", "Véga", "Polaris"],
                    1,
                    ["Elle se trouve au centre de notre système solaire.", "Elle nous apporte lumière et chaleur.", "C'est le Soleil."]
                ],
                [
                    "Quel organe permet principalement de respirer ?",
                    ["Le cœur", "Le foie", "Les poumons", "L'estomac"],
                    2,
                    ["Il se trouve dans la poitrine.", "Il échange les gaz avec le sang.", "Ce sont les poumons."]
                ]
            ],

            medium: [
                [
                    "Quelle particule porte une charge électrique négative ?",
                    ["Proton", "Neutron", "Électron", "Photon"],
                    2,
                    ["Elle se trouve autour du noyau atomique.", "Sa charge est opposée à celle du proton.", "C'est l'électron."]
                ],
                [
                    "Quel gaz les plantes absorbent-elles principalement pour la photosynthèse ?",
                    ["Oxygène", "Azote", "Dioxyde de carbone", "Hydrogène"],
                    2,
                    ["Il est présent dans l'atmosphère.", "Sa formule est CO₂.", "C'est le dioxyde de carbone."]
                ]
            ],

            hard: [
                [
                    "Quelle est l'unité SI de la quantité de matière ?",
                    ["Le gramme", "La mole", "Le litre", "Le kelvin"],
                    1,
                    ["Elle est utilisée en chimie.", "Elle est représentée par le symbole mol.", "C'est la mole."]
                ],
                [
                    "Quel phénomène explique la séparation de la lumière blanche par un prisme ?",
                    ["La réflexion", "La diffraction", "La dispersion", "L'absorption"],
                    2,
                    ["Les différentes couleurs ne sont pas déviées de la même façon.", "Le phénomène sépare les longueurs d'onde.", "C'est la dispersion."]
                ]
            ]
        },


        // =============================================
        // PHYSIQUE
        // =============================================

        physics: {

            easy: [
                [
                    "Quelle est l'unité de la force ?",
                    ["Watt", "Newton", "Joule", "Volt"],
                    1,
                    ["Elle porte le nom d'un célèbre scientifique.", "Son symbole est N.", "C'est le newton."]
                ],
                [
                    "À quelle vitesse approximative se déplace la lumière dans le vide ?",
                    ["300 km/s", "3 000 km/s", "300 000 km/s", "3 000 000 km/s"],
                    2,
                    ["Elle est extrêmement rapide.", "Elle parcourt environ 300 000 kilomètres en une seconde.", "La réponse est 300 000 km/s."]
                ]
            ],

            medium: [
                [
                    "Quelle formule représente la deuxième loi de Newton ?",
                    ["F = m × a", "P = m × g", "E = m × c", "V = R × I"],
                    0,
                    ["Elle relie force, masse et accélération.", "Multiplie la masse par l'accélération.", "La formule est F = m × a."]
                ],
                [
                    "Quelle est l'unité de puissance électrique ?",
                    ["Volt", "Ampère", "Watt", "Ohm"],
                    2,
                    ["Elle mesure un débit d'énergie.", "Son symbole est W.", "C'est le watt."]
                ]
            ],

            hard: [
                [
                    "Quelle est la valeur approximative de la constante de Planck ?",
                    ["6,626 × 10⁻³⁴ J·s", "9,81 m/s²", "1,602 × 10⁻¹⁹ C", "3 × 10⁸ m/s"],
                    0,
                    ["Elle intervient en physique quantique.", "Son symbole est h.", "Sa valeur est environ 6,626 × 10⁻³⁴ J·s."]
                ],
                [
                    "Quelle équation célèbre relie masse et énergie ?",
                    ["F = ma", "E = mc²", "P = UI", "V = RI"],
                    1,
                    ["Elle est associée à Einstein.", "Elle contient la vitesse de la lumière au carré.", "C'est E = mc²."]
                ]
            ]
        },


        // =============================================
        // CHIMIE
        // =============================================

        chemistry: {

            easy: [
                [
                    "Quelle est la formule chimique de l'eau ?",
                    ["CO₂", "H₂O", "O₂", "NaCl"],
                    1,
                    ["Elle contient de l'hydrogène.", "Elle contient aussi de l'oxygène.", "Sa formule est H₂O."]
                ],
                [
                    "Quel symbole représente l'oxygène ?",
                    ["Ox", "O", "Og", "Oy"],
                    1,
                    ["Il est présent dans l'air.", "Son symbole ne contient qu'une lettre.", "C'est O."]
                ]
            ],

            medium: [
                [
                    "Quel est le pH d'une solution neutre à 25 °C ?",
                    ["0", "5", "7", "14"],
                    2,
                    ["Il se trouve au milieu de l'échelle habituelle de 0 à 14.", "Il n'est ni acide ni basique.", "Le pH est 7."]
                ],
                [
                    "Quel est le symbole chimique du sodium ?",
                    ["S", "So", "Na", "N"],
                    2,
                    ["Il provient de son nom latin natrium.", "Il entre dans la composition du sel de table.", "C'est Na."]
                ]
            ],

            hard: [
                [
                    "Combien de protons possède un atome de carbone ?",
                    ["4", "6", "8", "12"],
                    1,
                    ["Son numéro atomique est 6.", "Le numéro atomique correspond au nombre de protons.", "Il possède six protons."]
                ],
                [
                    "Quelle liaison implique le partage de paires d'électrons ?",
                    ["Ionique", "Covalente", "Métallique", "Hydrogène"],
                    1,
                    ["Elle unit souvent des non-métaux.", "Les atomes mettent des électrons en commun.", "C'est une liaison covalente."]
                ]
            ]
        },


        // =============================================
        // BIOLOGIE
        // =============================================

        biology: {

            easy: [
                [
                    "Quelle est l'unité de base du vivant ?",
                    ["Atome", "Cellule", "Organe", "Tissu"],
                    1,
                    ["Elle constitue les êtres vivants.", "Elle peut être observée au microscope.", "C'est la cellule."]
                ],
                [
                    "Quel organe pompe le sang dans le corps humain ?",
                    ["Poumon", "Cerveau", "Cœur", "Rein"],
                    2,
                    ["Il fonctionne en permanence.", "Il appartient au système circulatoire.", "C'est le cœur."]
                ]
            ],

            medium: [
                [
                    "Quel organite produit une grande partie de l'ATP dans les cellules ?",
                    ["Noyau", "Mitochondrie", "Ribosome", "Lysosome"],
                    1,
                    ["Il est souvent surnommé la centrale énergétique de la cellule.", "Il participe à la respiration cellulaire.", "C'est la mitochondrie."]
                ],
                [
                    "Quel pigment permet aux plantes de capter la lumière ?",
                    ["Mélanine", "Hémoglobine", "Chlorophylle", "Kératine"],
                    2,
                    ["Il donne une couleur verte aux feuilles.", "Il est essentiel à la photosynthèse.", "C'est la chlorophylle."]
                ]
            ],

            hard: [
                [
                    "Quelle molécule porte l'information génétique chez la majorité des organismes ?",
                    ["ATP", "ADN", "Glucose", "Collagène"],
                    1,
                    ["Elle est organisée en chromosomes chez les cellules humaines.", "Sa structure est une double hélice.", "C'est l'ADN."]
                ],
                [
                    "Quel processus permet de produire deux cellules filles génétiquement similaires ?",
                    ["Méiose", "Mitose", "Fécondation", "Mutation"],
                    1,
                    ["Il intervient dans la croissance.", "Il conserve généralement le nombre de chromosomes.", "C'est la mitose."]
                ]
            ]
        },


        // =============================================
        // HISTOIRE
        // =============================================

        history: {

            easy: [
                [
                    "En quelle année commence la Première Guerre mondiale ?",
                    ["1912", "1914", "1918", "1939"],
                    1,
                    ["Elle commence au début du XXe siècle.", "Elle précède la Seconde Guerre mondiale.", "C'est en 1914."]
                ],
                [
                    "Quelle civilisation a construit les pyramides de Gizeh ?",
                    ["Les Grecs", "Les Romains", "Les Égyptiens anciens", "Les Perses"],
                    2,
                    ["Elle s'est développée le long du Nil.", "Ses souverains étaient appelés pharaons.", "Ce sont les Égyptiens anciens."]
                ]
            ],

            medium: [
                [
                    "En quelle année a eu lieu la Révolution française ?",
                    ["1776", "1789", "1815", "1848"],
                    1,
                    ["Elle se déroule à la fin du XVIIIe siècle.", "Elle commence avant le XIXe siècle.", "C'est en 1789."]
                ],
                [
                    "Qui était le premier président des États-Unis ?",
                    ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"],
                    2,
                    ["Il a participé à la guerre d'indépendance.", "Il apparaît sur le billet d'un dollar.", "C'est George Washington."]
                ]
            ],

            hard: [
                [
                    "En quelle année l'Empire romain d'Occident prend-il traditionnellement fin ?",
                    ["395", "410", "476", "1453"],
                    2,
                    ["C'est au Ve siècle.", "La date est associée à la déposition de Romulus Augustule.", "C'est en 476."]
                ],
                [
                    "Quel traité met officiellement fin à la Première Guerre mondiale entre l'Allemagne et les Alliés ?",
                    ["Traité de Rome", "Traité de Versailles", "Traité de Paris", "Traité de Tordesillas"],
                    1,
                    ["Il est signé en 1919.", "Il est signé dans un château français.", "C'est le traité de Versailles."]
                ]
            ]
        },


        // =============================================
        // GÉOGRAPHIE
        // =============================================

        geography: {

            easy: [
                [
                    "Sur quel continent se trouve le Maroc ?",
                    ["Europe", "Afrique", "Asie", "Océanie"],
                    1,
                    ["Il se trouve au nord-ouest du continent.", "Il est proche de l'Espagne.", "C'est en Afrique."]
                ],
                [
                    "Quel fleuve traverse l'Égypte ?",
                    ["Amazon", "Nil", "Danube", "Congo"],
                    1,
                    ["Il est très long.", "Il traverse une grande partie de l'Afrique du Nord-Est.", "C'est le Nil."]
                ]
            ],

            medium: [
                [
                    "Quelle est la capitale du Japon ?",
                    ["Kyoto", "Osaka", "Tokyo", "Hiroshima"],
                    2,
                    ["C'est une immense métropole.", "Elle accueille de nombreux sièges institutionnels.", "C'est Tokyo."]
                ],
                [
                    "Quel désert est le plus vaste désert chaud du monde ?",
                    ["Gobi", "Kalahari", "Sahara", "Atacama"],
                    2,
                    ["Il se situe en Afrique.", "Il s'étend sur plusieurs pays.", "C'est le Sahara."]
                ]
            ],

            hard: [
                [
                    "Quel est le pays le plus vaste du monde par superficie ?",
                    ["Canada", "Chine", "Russie", "États-Unis"],
                    2,
                    ["Il s'étend sur l'Europe et l'Asie.", "Sa superficie dépasse 17 millions de km².", "C'est la Russie."]
                ],
                [
                    "Quel détroit sépare l'Afrique de l'Europe au niveau du Maroc et de l'Espagne ?",
                    ["Bosphore", "Gibraltar", "Béring", "Malacca"],
                    1,
                    ["Il relie l'Atlantique à la Méditerranée.", "Il se trouve entre le Maroc et l'Espagne.", "C'est le détroit de Gibraltar."]
                ]
            ]
        },


        // =============================================
        // ASTRONOMIE
        // =============================================

        astronomy: {

            easy: [
                [
                    "Combien de planètes compte notre système solaire ?",
                    ["7", "8", "9", "10"],
                    1,
                    ["Pluton n'est plus classée comme planète principale.", "La Terre en fait partie.", "Il y en a huit."]
                ],
                [
                    "Quelle planète est surnommée la planète rouge ?",
                    ["Vénus", "Jupiter", "Mars", "Mercure"],
                    2,
                    ["Elle possède une surface riche en oxydes de fer.", "Elle est voisine de la Terre.", "C'est Mars."]
                ]
            ],

            medium: [
                [
                    "Quelle est la plus grande planète du système solaire ?",
                    ["Saturne", "Jupiter", "Neptune", "Uranus"],
                    1,
                    ["C'est une géante gazeuse.", "Elle possède une célèbre Grande Tache rouge.", "C'est Jupiter."]
                ],
                [
                    "Quelle galaxie abrite notre système solaire ?",
                    ["Andromède", "Sombrero", "Voie lactée", "Triangle"],
                    2,
                    ["Elle contient des milliards d'étoiles.", "Son nom évoque une bande lumineuse dans le ciel.", "C'est la Voie lactée."]
                ]
            ],

            hard: [
                [
                    "Quelle est la durée approximative d'une année-lumière en distance ?",
                    ["La distance parcourue par la lumière en un an", "La distance Terre-Soleil", "La distance Terre-Lune", "La distance parcourue par la Terre en un jour"],
                    0,
                    ["Ce n'est pas une unité de temps.", "Elle mesure une distance astronomique.", "C'est la distance parcourue par la lumière en un an."]
                ],
                [
                    "Quel phénomène décrit l'éloignement apparent des galaxies à grande échelle ?",
                    ["Contraction cosmique", "Expansion de l'Univers", "Rotation terrestre", "Précession"],
                    1,
                    ["Il est lié à l'évolution de l'Univers.", "Les observations de Hubble ont contribué à l'établir.", "C'est l'expansion de l'Univers."]
                ]
            ]
        },


        // =============================================
        // LITTÉRATURE
        // =============================================

        literature: {

            easy: [
                [
                    "Qui a écrit Les Misérables ?",
                    ["Molière", "Victor Hugo", "Émile Zola", "Albert Camus"],
                    1,
                    ["C'est un écrivain français du XIXe siècle.", "Il a aussi écrit Notre-Dame de Paris.", "C'est Victor Hugo."]
                ],
                [
                    "Comment appelle-t-on une histoire inventée en prose ?",
                    ["Roman", "Dictionnaire", "Atlas", "Recette"],
                    0,
                    ["Elle peut contenir des personnages.", "Elle peut être divisée en chapitres.", "C'est un roman."]
                ]
            ],

            medium: [
                [
                    "Qui a écrit Le Petit Prince ?",
                    ["Jules Verne", "Antoine de Saint-Exupéry", "Jean de La Fontaine", "Marcel Proust"],
                    1,
                    ["L'auteur était aussi aviateur.", "Le livre raconte les voyages d'un jeune personnage.", "C'est Saint-Exupéry."]
                ],
                [
                    "Qui est l'auteur de L'Étranger ?",
                    ["Albert Camus", "André Gide", "Gustave Flaubert", "Stendhal"],
                    0,
                    ["Il est associé à l'absurde.", "Il a reçu le prix Nobel de littérature.", "C'est Albert Camus."]
                ]
            ],

            hard: [
                [
                    "Quel auteur a écrit À la recherche du temps perdu ?",
                    ["Marcel Proust", "Honoré de Balzac", "Guy de Maupassant", "Paul Valéry"],
                    0,
                    ["C'est une œuvre monumentale.", "Elle commence par Du côté de chez Swann.", "C'est Marcel Proust."]
                ],
                [
                    "Qui a écrit La Divine Comédie ?",
                    ["Homère", "Dante Alighieri", "Virgile", "Pétrarque"],
                    1,
                    ["C'est un poète italien médiéval.", "Son œuvre raconte un voyage à travers l'au-delà.", "C'est Dante."]
                ]
            ]
        },


        // =============================================
        // PHILOSOPHIE
        // =============================================

        philosophy: {

            easy: [
                [
                    "Quel philosophe est associé à la phrase « Je pense, donc je suis » ?",
                    ["Platon", "Descartes", "Aristote", "Socrate"],
                    1,
                    ["Il est français.", "Il est considéré comme un fondateur de la philosophie moderne.", "C'est René Descartes."]
                ],
                [
                    "Quelle discipline étudie les questions fondamentales de l'existence et du savoir ?",
                    ["Biologie", "Philosophie", "Géologie", "Chimie"],
                    1,
                    ["Elle interroge le sens de la vie.", "Elle utilise le raisonnement et l'argumentation.", "C'est la philosophie."]
                ]
            ],

            medium: [
                [
                    "Qui était le maître de Platon ?",
                    ["Socrate", "Aristote", "Épicure", "Cicéron"],
                    0,
                    ["Il était un philosophe grec.", "Il enseignait par le dialogue.", "C'est Socrate."]
                ],
                [
                    "Quel philosophe a écrit Du contrat social ?",
                    ["Voltaire", "Jean-Jacques Rousseau", "Kant", "Nietzsche"],
                    1,
                    ["Il était originaire de Genève.", "Son œuvre traite de l'organisation politique.", "C'est Rousseau."]
                ]
            ],

            hard: [
                [
                    "Quel philosophe est associé à l'impératif catégorique ?",
                    ["Kant", "Hegel", "Locke", "Marx"],
                    0,
                    ["Il était allemand.", "Il a développé une philosophie morale.", "C'est Emmanuel Kant."]
                ],
                [
                    "Quel philosophe a écrit Ainsi parlait Zarathoustra ?",
                    ["Schopenhauer", "Nietzsche", "Sartre", "Spinoza"],
                    1,
                    ["Il est associé à la notion de surhomme.", "Il était philosophe allemand du XIXe siècle.", "C'est Friedrich Nietzsche."]
                ]
            ]
        },


        // =============================================
        // ÉCONOMIE
        // =============================================

        economics: {

            easy: [
                [
                    "Que signifie PIB ?",
                    ["Produit intérieur brut", "Prix international de base", "Production industrielle bancaire", "Produit individuel brut"],
                    0,
                    ["C'est un indicateur économique.", "Il mesure la richesse produite dans un pays.", "Cela signifie produit intérieur brut."]
                ],
                [
                    "Comment appelle-t-on une hausse générale des prix ?",
                    ["Déflation", "Inflation", "Récession", "Dévaluation"],
                    1,
                    ["Elle diminue le pouvoir d'achat si les revenus ne suivent pas.", "Elle concerne le niveau général des prix.", "C'est l'inflation."]
                ]
            ],

            medium: [
                [
                    "Que désigne le chômage ?",
                    ["Une hausse des salaires", "Une situation de personnes sans emploi qui en recherchent un", "Une baisse des impôts", "Une hausse de la production"],
                    1,
                    ["Il concerne le marché du travail.", "Les personnes concernées souhaitent travailler.", "C'est une situation sans emploi avec recherche active."]
                ],
                [
                    "Quelle institution émet l'euro pour la zone euro ?",
                    ["La Banque mondiale", "La Banque centrale européenne", "Le FMI", "La Commission européenne"],
                    1,
                    ["Son siège est à Francfort.", "Elle conduit la politique monétaire de la zone euro.", "C'est la BCE."]
                ]
            ],

            hard: [
                [
                    "Comment appelle-t-on le coût d'un choix mesuré par la meilleure option abandonnée ?",
                    ["Coût fixe", "Coût marginal", "Coût d'opportunité", "Coût variable"],
                    2,
                    ["Il concerne les décisions économiques.", "Il représente ce à quoi on renonce.", "C'est le coût d'opportunité."]
                ],
                [
                    "Que mesure principalement l'élasticité-prix de la demande ?",
                    ["La réaction de la quantité demandée à une variation de prix", "La quantité produite", "Le revenu national", "Le taux de chômage"],
                    0,
                    ["Elle est souvent exprimée en pourcentage.", "Elle mesure la sensibilité de la demande.", "C'est la réaction de la quantité demandée au prix."]
                ]
            ]
        },


        // =============================================
        // TECHNOLOGIE
        // =============================================

        technology: {

            easy: [
                [
                    "Quel appareil permet de prendre des photographies numériques ?",
                    ["Routeur", "Appareil photo", "Clavier", "Projecteur"],
                    1,
                    ["Il possède généralement un objectif.", "Il peut être intégré à un smartphone.", "C'est un appareil photo."]
                ],
                [
                    "Que signifie USB ?",
                    ["Universal Serial Bus", "United System Board", "User Software Base", "Universal Storage Box"],
                    0,
                    ["C'est une norme de connexion.", "Elle permet de brancher des périphériques.", "Cela signifie Universal Serial Bus."]
                ]
            ],

            medium: [
                [
                    "Quelle technologie permet aux appareils de communiquer sans fil à courte distance ?",
                    ["Bluetooth", "HDMI", "VGA", "Ethernet uniquement"],
                    0,
                    ["Elle est utilisée pour les écouteurs sans fil.", "Elle fonctionne sur de courtes distances.", "C'est Bluetooth."]
                ],
                [
                    "Que signifie GPS ?",
                    ["Global Positioning System", "General Power Signal", "Global Program Service", "Geographic Personal Software"],
                    0,
                    ["Il permet de se localiser.", "Il utilise des satellites.", "Cela signifie Global Positioning System."]
                ]
            ],

            hard: [
                [
                    "Quel type de réseau relie des objets physiques connectés à Internet ?",
                    ["IoT", "LAN", "WAN", "VPN"],
                    0,
                    ["Son nom anglais contient le mot Things.", "Il concerne les objets connectés.", "C'est l'Internet of Things."]
                ],
                [
                    "Quelle technologie permet de fabriquer des objets couche par couche à partir d'un modèle numérique ?",
                    ["Découpe laser uniquement", "Impression 3D", "Photocopie", "Scanner"],
                    1,
                    ["Elle est utilisée dans le prototypage.", "Elle construit des objets en ajoutant de la matière.", "C'est l'impression 3D."]
                ]
            ]
        },


        // =============================================
        // SPORT
        // =============================================

        sport: {

            easy: [
                [
                    "Combien de joueurs une équipe de football aligne-t-elle sur le terrain au début d'un match ?",
                    ["9", "10", "11", "12"],
                    2,
                    ["Il y a un gardien de but.", "L'équipe compte dix joueurs de champ.", "Il y en a onze."]
                ],
                [
                    "Dans quel sport utilise-t-on une raquette et un volant ?",
                    ["Tennis", "Badminton", "Basketball", "Football"],
                    1,
                    ["Le volant est souvent en plumes ou en plastique.", "Le sport se joue avec un filet.", "C'est le badminton."]
                ]
            ],

            medium: [
                [
                    "Combien de points vaut un panier classique réussi derrière la ligne à trois points au basketball ?",
                    ["1", "2", "3", "4"],
                    2,
                    ["Il vaut davantage qu'un panier classique.", "Il faut être derrière une ligne spécifique.", "Il vaut trois points."]
                ],
                [
                    "Tous les combien d'années ont lieu les Jeux olympiques d'été ?",
                    ["2 ans", "3 ans", "4 ans", "5 ans"],
                    2,
                    ["Ils suivent un cycle régulier.", "Une édition a lieu après quatre années.", "Ils ont lieu tous les quatre ans."]
                ]
            ],

            hard: [
                [
                    "Dans quel pays le judo a-t-il été créé ?",
                    ["Chine", "Japon", "Corée du Sud", "Thaïlande"],
                    1,
                    ["C'est un art martial asiatique.", "Son fondateur est Jigoro Kano.", "Il a été créé au Japon."]
                ],
                [
                    "Quelle est la distance officielle d'un marathon ?",
                    ["40 km", "41 km", "42,195 km", "45 km"],
                    2,
                    ["Elle est légèrement supérieure à 42 kilomètres.", "La distance officielle comporte trois décimales.", "C'est 42,195 km."]
                ]
            ]
        },


        // =============================================
        // ART ET MUSIQUE
        // =============================================

        art: {

            easy: [
                [
                    "Combien de cordes possède généralement une guitare classique ?",
                    ["4", "5", "6", "8"],
                    2,
                    ["C'est un instrument à cordes.", "Elle possède généralement autant de cordes que les doigts d'une main plus un.", "Elle possède six cordes."]
                ],
                [
                    "Qui a peint La Joconde ?",
                    ["Picasso", "Léonard de Vinci", "Monet", "Van Gogh"],
                    1,
                    ["C'est un artiste italien.", "Il était aussi scientifique et inventeur.", "C'est Léonard de Vinci."]
                ]
            ],

            medium: [
                [
                    "Quel mouvement artistique est associé à Claude Monet ?",
                    ["Cubisme", "Impressionnisme", "Surréalisme", "Baroque"],
                    1,
                    ["Il est né au XIXe siècle.", "Il s'intéresse aux effets de lumière.", "C'est l'impressionnisme."]
                ],
                [
                    "Combien de touches possède généralement un piano moderne standard ?",
                    ["66", "76", "88", "100"],
                    2,
                    ["Il existe des touches blanches et noires.", "Le nombre standard est supérieur à 80.", "Il possède généralement 88 touches."]
                ]
            ],

            hard: [
                [
                    "Quel compositeur a écrit Les Quatre Saisons ?",
                    ["Mozart", "Vivaldi", "Bach", "Beethoven"],
                    1,
                    ["Il était italien.", "C'est une œuvre pour violon et orchestre.", "C'est Antonio Vivaldi."]
                ],
                [
                    "Quel peintre a réalisé Guernica ?",
                    ["Salvador Dalí", "Pablo Picasso", "Francisco Goya", "Joan Miró"],
                    1,
                    ["C'est une œuvre contre la guerre.", "Elle représente le bombardement d'une ville espagnole.", "C'est Picasso."]
                ]
            ]
        },


        // =============================================
        // LANGUES
        // =============================================

        languages: {

            easy: [
                [
                    "Comment dit-on « Bonjour » en anglais ?",
                    ["Goodbye", "Hello", "Thanks", "Please"],
                    1,
                    ["C'est une salutation.", "Elle s'utilise au début d'une rencontre.", "C'est Hello."]
                ],
                [
                    "Quelle langue est principalement parlée au Brésil ?",
                    ["Espagnol", "Français", "Portugais", "Italien"],
                    2,
                    ["C'est une langue romane.", "Le Portugal utilise la même langue.", "C'est le portugais."]
                ]
            ],

            medium: [
                [
                    "Comment appelle-t-on une personne qui parle trois langues ?",
                    ["Bilingue", "Trilingue", "Quadrilingue", "Monolingue"],
                    1,
                    ["Le préfixe tri signifie trois.", "Le mot commence par tri.", "C'est trilingue."]
                ],
                [
                    "Quelle est la langue officielle du Japon ?",
                    ["Mandarin", "Coréen", "Japonais", "Thaï"],
                    2,
                    ["Elle utilise notamment les kanji.", "Elle est parlée dans l'archipel japonais.", "C'est le japonais."]
                ]
            ],

            hard: [
                [
                    "Quel est le terme linguistique désignant l'étude des sons d'une langue ?",
                    ["Syntaxe", "Phonétique", "Sémantique", "Morphologie"],
                    1,
                    ["Elle s'intéresse à la prononciation.", "Elle étudie les sons de la parole.", "C'est la phonétique."]
                ],
                [
                    "Quelle famille linguistique comprend le français, l'espagnol et l'italien ?",
                    ["Germaniques", "Slaves", "Romane", "Ouraliennes"],
                    2,
                    ["Ces langues descendent du latin.", "Elles sont issues du latin vulgaire.", "C'est la famille des langues romanes."]
                ]
            ]
        },


        // =============================================
        // CINÉMA ET DIVERTISSEMENT
        // =============================================

        cinema: {

            easy: [
                [
                    "Quel personnage est connu pour porter un costume de chauve-souris ?",
                    ["Superman", "Batman", "Iron Man", "Spider-Man"],
                    1,
                    ["Il protège Gotham City.", "Il est aussi appelé le Chevalier noir.", "C'est Batman."]
                ],
                [
                    "Dans quel univers trouve-t-on Harry Potter ?",
                    ["Le Seigneur des anneaux", "Harry Potter", "Star Wars", "Marvel"],
                    1,
                    ["Il étudie dans une école de magie.", "Cette école s'appelle Poudlard.", "C'est l'univers Harry Potter."]
                ]
            ],

            medium: [
                [
                    "Quel studio a produit le film d'animation Toy Story ?",
                    ["DreamWorks", "Pixar", "Ghibli", "Illumination"],
                    1,
                    ["Il est connu pour ses films d'animation en images de synthèse.", "Il a été associé à Disney.", "C'est Pixar."]
                ],
                [
                    "Quel est le nom du royaume fictif de Black Panther ?",
                    ["Genosha", "Wakanda", "Asgard", "Latveria"],
                    1,
                    ["Il se trouve en Afrique dans l'univers Marvel.", "Il possède une ressource appelée vibranium.", "C'est le Wakanda."]
                ]
            ],

            hard: [
                [
                    "Quel réalisateur a signé le film Inception ?",
                    ["James Cameron", "Christopher Nolan", "Steven Spielberg", "Ridley Scott"],
                    1,
                    ["Il a également réalisé Interstellar.", "Il est connu pour ses récits complexes.", "C'est Christopher Nolan."]
                ],
                [
                    "Quel studio japonais est à l'origine du Voyage de Chihiro ?",
                    ["Toei Animation", "Studio Ghibli", "Madhouse", "Bones"],
                    1,
                    ["Il est associé à Hayao Miyazaki.", "Il a produit de nombreux films d'animation japonais.", "C'est Studio Ghibli."]
                ]
            ]
        },


        // =============================================
        // LOGIQUE ET RAISONNEMENT
        // =============================================

        logic: {

            easy: [
                [
                    "Quelle est la suite : 2, 4, 6, 8, ... ?",
                    ["9", "10", "11", "12"],
                    1,
                    ["Les nombres augmentent régulièrement.", "On ajoute deux à chaque étape.", "Le prochain nombre est 10."]
                ],
                [
                    "Si tous les chats sont des animaux, alors un chat est-il un animal ?",
                    ["Oui", "Non", "Impossible à savoir", "Parfois"],
                    0,
                    ["Observe la première partie de la phrase.", "La catégorie des chats est incluse dans celle des animaux.", "Oui."]
                ]
            ],

            medium: [
                [
                    "Quelle est la suite : 1, 4, 9, 16, 25, ... ?",
                    ["30", "32", "36", "49"],
                    2,
                    ["Ce sont des nombres carrés.", "Ils correspondent à 1², 2², 3², etc.", "Le suivant est 6², donc 36."]
                ],
                [
                    "Un père a 40 ans et son fils 10 ans. Dans combien d'années le père aura-t-il deux fois l'âge du fils ?",
                    ["10 ans", "15 ans", "20 ans", "25 ans"],
                    2,
                    ["Ajoute le même nombre d'années aux deux âges.", "Écris 40 + x = 2(10 + x).", "La solution est 20 ans."]
                ]
            ],

            hard: [
                [
                    "Combien de poignées de main différentes peut-on avoir entre 5 personnes si chacune se serre la main une seule fois avec les autres ?",
                    ["5", "10", "15", "20"],
                    1,
                    ["Chaque paire se serre la main une seule fois.", "Il faut compter les combinaisons de deux personnes parmi cinq.", "Il y a 10 poignées de main."]
                ],
                [
                    "Si aujourd'hui est mardi, quel jour sera-t-on dans 100 jours ?",
                    ["Mercredi", "Jeudi", "Vendredi", "Samedi"],
                    1,
                    ["Une semaine compte sept jours.", "100 divisé par 7 laisse un reste de 2.", "Deux jours après mardi, c'est jeudi."]
                ]
            ]
        }

    };

    const coreQuestionExplanations = {
        culture: {
            easy: [
                "Paris est la capitale politique et administrative de la France; la tour Eiffel se trouve dans cette ville.",
                "Une semaine civile comporte sept jours, du lundi au dimanche; les cinq jours ne désignent que la semaine de travail habituelle."
            ],
            medium: [
                "Le Pacifique est le plus vaste océan, couvrant environ un tiers de la surface terrestre et séparant notamment l'Asie des Amériques.",
                "Dans le modèle géographique courant, les continents sont l'Afrique, l'Antarctique, l'Asie, l'Europe, l'Amérique du Nord, l'Amérique du Sud et l'Océanie."
            ],
            hard: [
                "La Cité du Vatican, enclavée dans Rome, est le plus petit État souverain du monde par superficie.",
                "Machu Picchu est une cité inca du XVe siècle construite dans les Andes péruviennes, sous le règne de Pachacuti."
            ]
        },
        mathematics: {
            easy: [
                "Multiplier 8 par 7 revient à additionner sept fois 8; le produit est 56.",
                "La moitié signifie diviser par deux : 100 ÷ 2 = 50."
            ],
            medium: [
                "12² signifie 12 multiplié par lui-même : 12 × 12 = 144.",
                "25 % équivaut à un quart; un quart de 200 est 200 ÷ 4 = 50."
            ],
            hard: [
                "La règle des puissances donne d(xⁿ)/dx = n·xⁿ⁻¹; ainsi, la dérivée de x² est 2x.",
                "Dans un triangle euclidien, les trois angles intérieurs se complètent toujours pour former un angle plat de 180°."
            ]
        },
        computer: {
            easy: [
                "CPU signifie « Central Processing Unit » : c'est l'unité centrale qui interprète et exécute les instructions du programme.",
                "La souris transmet les mouvements de la main et les clics à l'ordinateur pour déplacer le pointeur et sélectionner des éléments."
            ],
            medium: [
                "Un octet est défini comme un groupe de huit bits; chaque bit peut représenter 0 ou 1.",
                "Windows est la famille de systèmes d'exploitation pour ordinateurs personnels conçue et distribuée par Microsoft."
            ],
            hard: [
                "HTTPS utilise TLS pour chiffrer et authentifier les échanges Web; HTTP seul ne chiffre pas le transport.",
                "La RAM conserve temporairement les données et instructions utilisées par le processeur; son contenu disparaît lorsque l'appareil est éteint."
            ]
        },
        programming: {
            easy: [
                "HTML décrit la structure et le contenu d'une page avec des balises; CSS règle son apparence et JavaScript son comportement.",
                "let déclare une variable réassignable dont la portée est limitée au bloc où elle est déclarée."
            ],
            medium: [
                "En JavaScript, typeof renvoie la chaîne « number » pour la valeur numérique 42.",
                "L'opérateur === compare la valeur et le type sans conversion implicite, contrairement à ==."
            ],
            hard: [
                "Une boucle for réunit généralement initialisation, condition et mise à jour, ce qui permet d'itérer avec un indice.",
                "Array.isArray vérifie le type tableau; [] est un tableau vide, donc l'appel renvoie true."
            ]
        },
        science: {
            easy: [
                "Le Soleil est une étoile : sa propre fusion nucléaire produit la lumière et la chaleur reçues par la Terre.",
                "Les poumons assurent les échanges gazeux dans les alvéoles : l'oxygène passe dans le sang et le dioxyde de carbone en sort."
            ],
            medium: [
                "Un électron porte une charge élémentaire négative; le proton est positif et le neutron est électriquement neutre.",
                "Pendant la photosynthèse, les plantes utilisent le dioxyde de carbone et l'eau, avec l'énergie lumineuse, pour fabriquer des sucres."
            ],
            hard: [
                "La mole est l'unité SI de quantité de matière; une mole contient exactement 6,02214076 × 10²³ entités élémentaires.",
                "Un prisme disperse la lumière blanche parce que son indice de réfraction dépend de la longueur d'onde, déviant différemment chaque couleur."
            ]
        },
        physics: {
            easy: [
                "Le newton (N) est l'unité SI de force; une force de 1 N accélère une masse de 1 kg à 1 m/s².",
                "Dans le vide, la lumière se déplace à environ 299 792 km/s, valeur arrondie couramment à 300 000 km/s."
            ],
            medium: [
                "La deuxième loi de Newton s'écrit F = m·a : la force résultante est le produit de la masse par l'accélération.",
                "Le watt (W) mesure la puissance, c'est-à-dire l'énergie transférée par unité de temps; 1 W équivaut à 1 joule par seconde."
            ],
            hard: [
                "La constante de Planck vaut environ 6,62607015 × 10⁻³⁴ joule-seconde et relie l'énergie d'un photon à sa fréquence.",
                "L'équation E = mc² exprime l'équivalence masse-énergie; c est la vitesse de la lumière dans le vide."
            ]
        },
        chemistry: {
            easy: [
                "Une molécule d'eau contient deux atomes d'hydrogène et un atome d'oxygène, d'où la formule H₂O.",
                "O est le symbole chimique de l'oxygène; les symboles chimiques sont normalisés et ne reprennent pas toujours le nom complet."
            ],
            medium: [
                "À 25 °C, une solution neutre a un pH de 7, car les concentrations en ions H₃O⁺ et OH⁻ sont égales.",
                "Na vient du nom latin natrium, utilisé pour nommer le sodium dans la table périodique."
            ],
            hard: [
                "Le numéro atomique du carbone est 6; il correspond au nombre de protons dans son noyau.",
                "Dans une liaison covalente, les atomes mettent en commun une ou plusieurs paires d'électrons."
            ]
        },
        biology: {
            easy: [
                "La cellule est l'unité structurale et fonctionnelle de base des êtres vivants; certains organismes n'en ont qu'une seule.",
                "Le cœur est une pompe musculaire qui propulse le sang dans les circulations pulmonaire et systémique."
            ],
            medium: [
                "Les mitochondries réalisent une grande partie de la respiration cellulaire aérobie et fournissent l'ATP utilisé par la cellule.",
                "La chlorophylle absorbe l'énergie lumineuse nécessaire à la photosynthèse et réfléchit une partie de la lumière verte."
            ],
            hard: [
                "L'ADN stocke l'information héréditaire de la majorité des organismes; certains virus utilisent toutefois l'ARN.",
                "La mitose répartit une copie de chaque chromosome dans deux noyaux, donnant normalement deux cellules filles génétiquement similaires."
            ]
        },
        history: {
            easy: [
                "La Première Guerre mondiale commence en 1914, après l'assassinat de l'archiduc François-Ferdinand et les déclarations de guerre de l'été.",
                "Les pyramides de Gizeh ont été bâties dans l'Égypte ancienne comme monuments funéraires pour des pharaons de l'Ancien Empire."
            ],
            medium: [
                "1789 marque le début de la Révolution française, notamment avec la réunion des États généraux et la prise de la Bastille.",
                "George Washington, général de l'indépendance américaine, a été le premier président des États-Unis, de 1789 à 1797."
            ],
            hard: [
                "L'année 476 est la date conventionnelle de la fin de l'Empire romain d'Occident, après la déposition de Romulus Augustule.",
                "Le traité de Versailles, signé en 1919 entre l'Allemagne et les Alliés, fixe les conditions de paix après la Première Guerre mondiale."
            ]
        },
        geography: {
            easy: [
                "Le Maroc se trouve en Afrique du Nord-Ouest, avec des côtes sur l'Atlantique et la Méditerranée.",
                "Le Nil traverse l'Égypte du sud au nord et a permis l'agriculture et le peuplement de la vallée depuis l'Antiquité."
            ],
            medium: [
                "Tokyo est la capitale du Japon et le siège de ses principales institutions nationales.",
                "Le Sahara, situé en Afrique du Nord, est le plus vaste désert chaud du monde; l'Antarctique est plus vaste mais polaire."
            ],
            hard: [
                "La Russie est le pays le plus vaste par superficie, avec un territoire qui s'étend de l'Europe à l'Asie.",
                "Le détroit de Gibraltar sépare le Maroc de l'Espagne et relie l'océan Atlantique à la mer Méditerranée."
            ]
        },
        astronomy: {
            easy: [
                "Le système solaire compte huit planètes selon la classification de l'Union astronomique internationale; Pluton est une planète naine.",
                "Mars paraît rouge parce que des minéraux riches en oxyde de fer recouvrent une grande partie de sa surface."
            ],
            medium: [
                "Jupiter est la planète la plus massive et la plus grande du système solaire; c'est une géante principalement gazeuse.",
                "Le Soleil et les planètes appartiennent à la Voie lactée, une galaxie spirale contenant des centaines de milliards d'étoiles."
            ],
            hard: [
                "Une année-lumière est une distance : celle parcourue par la lumière dans le vide en une année, soit environ 9,46 billions de kilomètres.",
                "À grande échelle, l'espace s'étend; le décalage vers le rouge de nombreuses galaxies lointaines est une preuve observationnelle de cette expansion."
            ]
        },
        literature: {
            easy: [
                "Victor Hugo a publié Les Misérables en 1862; le roman décrit notamment la pauvreté et les bouleversements sociaux du XIXe siècle.",
                "Un roman est une œuvre narrative généralement longue, écrite en prose, avec des personnages et une intrigue fictifs ou inspirés du réel."
            ],
            medium: [
                "Antoine de Saint-Exupéry, écrivain et aviateur français, a publié Le Petit Prince en 1943.",
                "Albert Camus a écrit L'Étranger, roman publié en 1942 qui met en scène Meursault et explore l'absurde."
            ],
            hard: [
                "Marcel Proust est l'auteur des sept volumes d'À la recherche du temps perdu, dont le premier est Du côté de chez Swann.",
                "Dante Alighieri a écrit La Divine Comédie au début du XIVe siècle; le poème raconte un voyage à travers l'Enfer, le Purgatoire et le Paradis."
            ]
        },
        philosophy: {
            easy: [
                "René Descartes formule « Je pense, donc je suis » pour établir l'existence du sujet pensant comme première certitude.",
                "La philosophie examine par l'argumentation des questions fondamentales sur la connaissance, la réalité, la morale et l'existence."
            ],
            medium: [
                "Socrate a enseigné à Platon; les dialogues de Platon mettent souvent Socrate en scène pour examiner les idées par questions.",
                "Dans Du contrat social (1762), Jean-Jacques Rousseau réfléchit à la légitimité politique et à la souveraineté du peuple."
            ],
            hard: [
                "Emmanuel Kant développe l'impératif catégorique, principe moral qui demande d'agir selon des règles pouvant valoir universellement.",
                "Friedrich Nietzsche a écrit Ainsi parlait Zarathoustra entre 1883 et 1885; l'œuvre développe notamment le surhumain et l'éternel retour."
            ]
        },
        economics: {
            easy: [
                "Le PIB mesure la valeur des biens et services finaux produits sur un territoire pendant une période donnée.",
                "L'inflation est une hausse durable du niveau général des prix; elle réduit le pouvoir d'achat si les revenus ne suivent pas."
            ],
            medium: [
                "Au sens statistique courant, un chômeur est sans emploi, disponible pour travailler et en recherche active d'emploi.",
                "La Banque centrale européenne conduit la politique monétaire de la zone euro et autorise l'émission des billets en euros."
            ],
            hard: [
                "Le coût d'opportunité est la valeur de la meilleure possibilité abandonnée lorsqu'on fait un choix.",
                "L'élasticité-prix de la demande mesure la variation relative de la quantité demandée en réponse à une variation relative du prix."
            ]
        },
        technology: {
            easy: [
                "Un appareil photo utilise un objectif et un capteur pour enregistrer la lumière sous forme d'image numérique.",
                "USB signifie « Universal Serial Bus »; cette norme transporte des données et peut aussi fournir de l'alimentation électrique."
            ],
            medium: [
                "Bluetooth est une norme radio de courte portée utilisée notamment pour relier écouteurs, téléphones et ordinateurs sans câble.",
                "GPS signifie « Global Positioning System »; un récepteur estime sa position à partir des signaux de plusieurs satellites."
            ],
            hard: [
                "L'Internet des objets (IoT) désigne les objets physiques munis de capteurs et connectés à des réseaux pour échanger des données.",
                "L'impression 3D fabrique un objet en déposant ou solidifiant successivement des couches à partir d'un modèle numérique."
            ]
        },
        sport: {
            easy: [
                "Au football, chaque équipe commence avec onze joueurs sur le terrain, gardien compris.",
                "Le badminton se joue avec une raquette et un volant, que les joueurs frappent au-dessus d'un filet."
            ],
            medium: [
                "Au basketball, un tir réussi depuis derrière la ligne des trois points rapporte trois points.",
                "Les Jeux olympiques d'été suivent généralement un cycle quadriennal, soit une édition tous les quatre ans."
            ],
            hard: [
                "Jigoro Kano a créé le judo au Japon à la fin du XIXe siècle en adaptant des techniques de jujutsu.",
                "La distance officielle du marathon est de 42,195 km, mesure standardisée aux Jeux olympiques de Londres en 1908."
            ]
        },
        art: {
            easy: [
                "Une guitare classique possède généralement six cordes, accordées de mi à mi sur deux octaves.",
                "Léonard de Vinci a peint La Joconde au début du XVIe siècle; le portrait est conservé au musée du Louvre."
            ],
            medium: [
                "Claude Monet est l'une des figures majeures de l'impressionnisme, mouvement qui privilégie les effets fugitifs de lumière et de couleur.",
                "Un piano moderne standard possède 88 touches : 52 blanches et 36 noires."
            ],
            hard: [
                "Antonio Vivaldi a composé le cycle de concertos pour violon Les Quatre Saisons, publié en 1725.",
                "Pablo Picasso a peint Guernica en 1937 en réaction au bombardement de la ville basque pendant la guerre d'Espagne."
            ]
        },
        languages: {
            easy: [
                "« Hello » est une salutation anglaise courante; elle s'emploie notamment pour dire bonjour.",
                "Le portugais est la langue officielle du Brésil, héritage de la colonisation portugaise."
            ],
            medium: [
                "Le préfixe grec tri- signifie trois; une personne qui parle trois langues est donc trilingue.",
                "Le japonais est la langue principale du Japon et s'écrit avec kanji, hiragana et katakana."
            ],
            hard: [
                "La phonétique étudie les sons de la parole, leur production, leurs propriétés acoustiques et leur perception.",
                "Le français, l'espagnol et l'italien sont des langues romanes issues de l'évolution du latin."
            ]
        },
        cinema: {
            easy: [
                "Batman est le justicier masqué de Gotham City; son emblème et son costume sont associés à la chauve-souris.",
                "Harry Potter est le héros de la série de romans de J. K. Rowling; il étudie à l'école de sorcellerie Poudlard."
            ],
            medium: [
                "Toy Story, sorti en 1995, est le premier long-métrage entièrement réalisé en animation numérique par Pixar.",
                "Wakanda est un royaume africain fictif de l'univers Marvel et le pays d'origine de Black Panther."
            ],
            hard: [
                "Christopher Nolan a écrit et réalisé Inception (2010), film de science-fiction centré sur les rêves et la mémoire.",
                "Le Voyage de Chihiro a été réalisé par Hayao Miyazaki et produit par le Studio Ghibli, au Japon."
            ]
        },
        logic: {
            easy: [
                "La suite ajoute 2 à chaque terme : 2, 4, 6, 8, puis 10.",
                "Si l'ensemble des chats est inclus dans celui des animaux, tout chat appartient nécessairement à la catégorie des animaux."
            ],
            medium: [
                "La suite contient les carrés 1², 2², 3², 4² et 5²; le terme suivant est 6², soit 36.",
                "Après x années, 40 + x = 2(10 + x); résoudre donne x = 20."
            ],
            hard: [
                "Chaque poignée correspond à une paire distincte : il y a 5 × 4 ÷ 2 = 10 paires parmi cinq personnes.",
                "100 jours font 14 semaines et 2 jours; deux jours après mardi, on arrive à jeudi."
            ]
        }
    };

    Object.entries(questionBank).forEach(([domain, difficulties]) => {
        ["easy", "medium", "hard"].forEach(difficulty => {
            const questions = difficulties[difficulty];
            const explanations = coreQuestionExplanations[domain][difficulty];
            if (questions.length !== explanations.length) {
                throw new Error("Nombre d'explications incorrect pour " + domain + " (" + difficulty + ").");
            }
            questions.forEach((question, index) => {
                question[4] = explanations[index];
            });
        });
    });

    const additionalQuestions = {
        culture: [
            ["Quelle est la plus grande planète du système solaire ?", "Jupiter", "Saturne", "Neptune", "Mars"],
            ["Quel gaz est indispensable à la respiration humaine ?", "Oxygène", "Hélium", "Hydrogène", "Argon"],
            ["Quelle est la capitale de l'Australie ?", "Canberra", "Sydney", "Melbourne", "Perth"],
            ["Quel élément chimique a pour symbole C ?", "Carbone", "Calcium", "Cuivre", "Chlore"],
            ["Qui a écrit le roman « Jane Eyre » ?", "Charlotte Brontë", "Emily Brontë", "Jane Austen", "Mary Shelley"],
            ["Quel détroit sépare l'Europe de l'Afrique ?", "Détroit de Gibraltar", "Détroit de Béring", "Bosphore", "Détroit de Magellan"]
        ],
        mathematics: [
            ["Combien font 9 × 6 ?", "54", "48", "56", "63"],
            ["Combien de millisecondes y a-t-il dans une seconde ?", "1 000", "100", "10 000", "60"],
            ["Combien font 3/4 + 1/8 ?", "7/8", "4/12", "5/8", "1"],
            ["Quelle est l'aire d'un rectangle de 8 cm sur 5 cm ?", "40 cm²", "26 cm²", "13 cm²", "80 cm²"],
            ["Résous l'équation 3x + 7 = 22.", "x = 5", "x = 3", "x = 7", "x = 10"],
            ["Quelle est la racine carrée de 2 025 ?", "45", "35", "40", "55"]
        ],
        computer: [
            ["Quel composant exécute principalement les instructions d'un ordinateur ?", "Le processeur", "Le disque dur", "La carte son", "Le ventilateur"],
            ["Combien de bits contient un octet ?", "8", "4", "16", "32"],
            ["À quoi sert principalement le DNS sur Internet ?", "À traduire un nom de domaine en adresse IP", "À chiffrer un disque dur", "À compresser des images", "À mesurer le débit Wi-Fi"],
            ["Que signale le « S » de HTTPS ?", "Une connexion sécurisée par chiffrement", "Un site réservé aux entreprises", "Un serveur sans publicité", "Une connexion satellite"],
            ["Quelle est la complexité moyenne d'une recherche dichotomique ?", "O(log n)", "O(n)", "O(n²)", "O(1)"],
            ["Combien de bits contient une adresse IPv6 ?", "128", "32", "64", "256"]
        ],
        programming: [
            ["Quel langage structure le contenu d'une page web ?", "HTML", "CSS", "SQL", "Bash"],
            ["Quel outil CSS sert à appliquer une présentation visuelle ?", "Les feuilles de style", "Les bases de données", "Les compilateurs", "Les certificats"],
            ["Quelle instruction répète un bloc de code ?", "Une boucle", "Une constante", "Un commentaire", "Un import"],
            ["En JavaScript, quel symbole commence un sélecteur d'identifiant CSS ?", "#", ".", "@", ":"],
            ["À quoi sert un cas de base dans une fonction récursive ?", "À arrêter les appels récursifs", "À charger une bibliothèque", "À déclarer une classe", "À créer une boucle infinie"],
            ["Qu'est-ce qu'un tri stable ?", "Un tri qui conserve l'ordre des éléments égaux", "Un tri dont la vitesse est toujours constante", "Un tri qui inverse le tableau", "Un tri qui n'utilise aucune mémoire"]
        ],
        science: [
            ["Quelle est la formule chimique de l'eau ?", "H₂O", "CO₂", "O₂", "NaCl"],
            ["Quelle est l'unité SI de la force ?", "Le newton", "Le joule", "Le watt", "Le pascal"],
            ["Quel gaz les plantes absorbent-elles principalement pour la photosynthèse ?", "Le dioxyde de carbone", "L'oxygène", "L'azote", "L'hélium"],
            ["Dans quelle partie de la cellule se trouve principalement l'ADN ?", "Le noyau", "La membrane", "Le cytoplasme", "La paroi"],
            ["Quel est le rôle principal d'une enzyme ?", "Accélérer une réaction chimique", "Stocker l'information génétique", "Transporter l'oxygène", "Produire des rayons lumineux"],
            ["Entre quelles planètes se trouve la principale ceinture d'astéroïdes ?", "Mars et Jupiter", "Terre et Mars", "Jupiter et Saturne", "Vénus et la Terre"]
        ],
        physics: [
            ["Quelle force attire les objets vers la Terre ?", "La gravité", "La poussée d'Archimède", "La force magnétique", "La tension électrique"],
            ["Quelle est l'unité SI de la vitesse ?", "Le mètre par seconde", "Le kilomètre", "Le newton", "Le kilogramme"],
            ["Quelle relation relie la tension, la résistance et l'intensité ?", "U = R × I", "U = R + I", "U = I / R", "U = R − I"],
            ["Comment se comportent deux lampes branchées en série si l'une grille ?", "Le circuit s'ouvre et les deux s'éteignent", "L'autre brille deux fois plus", "Rien ne change", "La pile se recharge"],
            ["Quelle est l'unité SI de la capacité électrique ?", "Le farad", "Le tesla", "Le henry", "Le lumen"],
            ["Quelle formule exprime la deuxième loi de Newton ?", "F = m × a", "F = m / a", "F = m + a", "F = a / m"]
        ],
        chemistry: [
            ["Quel élément chimique est représenté par la lettre H ?", "L'hydrogène", "L'hélium", "Le mercure", "L'azote"],
            ["Quel pH correspond à une solution neutre à température ambiante ?", "7", "0", "3", "14"],
            ["Quel est le nom courant du composé NaCl ?", "Le chlorure de sodium", "Le carbonate de calcium", "Le bicarbonate de sodium", "Le chlorure de potassium"],
            ["Quelle charge porte un électron ?", "Négative", "Positive", "Neutre", "Variable selon l'atome"],
            ["Qu'est-ce qui distingue deux isotopes d'un même élément ?", "Le nombre de neutrons", "Le nombre de protons", "Le nombre de liaisons", "Le nombre de molécules"],
            ["Dans une liaison covalente, les atomes...", "partagent des électrons", "échangent des protons", "perdent tous leurs neutrons", "partagent leur noyau"]
        ],
        biology: [
            ["Quel organe propulse le sang dans le corps humain ?", "Le cœur", "Le foie", "Le poumon", "Le rein"],
            ["Quelle molécule porte l'essentiel de l'information génétique ?", "L'ADN", "Le glucose", "L'insuline", "L'amidon"],
            ["Quel organite produit la majeure partie de l'ATP cellulaire ?", "La mitochondrie", "Le ribosome", "Le lysosome", "L'appareil de Golgi"],
            ["Quel pigment capte la lumière pour la photosynthèse ?", "La chlorophylle", "La mélanine", "L'hémoglobine", "La kératine"],
            ["Quel est le rôle principal des ribosomes ?", "Assembler les protéines", "Copier les chromosomes", "Digérer les lipides", "Stocker le calcium"],
            ["Quel est le résultat habituel de la mitose ?", "Deux cellules filles génétiquement identiques", "Quatre cellules avec moitié moins de chromosomes", "Une cellule sans noyau", "Deux cellules contenant des espèces différentes"]
        ],
        history: [
            ["En quelle année débute la Révolution française ?", "1789", "1492", "1661", "1848"],
            ["Dans quel pays se trouvent les pyramides de Gizeh ?", "Égypte", "Mexique", "Grèce", "Irak"],
            ["Dans quelle ville italienne la Renaissance a-t-elle notamment prospéré ?", "Florence", "Naples", "Turin", "Palerme"],
            ["Quel inventeur européen est associé à l'imprimerie à caractères mobiles ?", "Johannes Gutenberg", "Léonard de Vinci", "Galilée", "Marco Polo"],
            ["En quelle année le traité de Versailles est-il signé après la Première Guerre mondiale ?", "1919", "1914", "1918", "1929"],
            ["En quelle année la Magna Carta est-elle scellée en Angleterre ?", "1215", "1066", "1492", "1649"]
        ],
        geography: [
            ["Sur quel continent se trouve la cordillère des Andes ?", "Amérique du Sud", "Afrique", "Asie", "Europe"],
            ["Dans quel continent le Nil se trouve-t-il principalement ?", "Afrique", "Asie", "Europe", "Amérique du Nord"],
            ["Quelle est la capitale du Japon ?", "Tokyo", "Kyoto", "Osaka", "Sapporo"],
            ["Dans quel continent se trouve le désert du Sahara ?", "Afrique", "Asie", "Océanie", "Amérique du Sud"],
            ["Quel lac est considéré comme le plus profond du monde ?", "Le lac Baïkal", "Le lac Victoria", "Le lac Léman", "Le lac Titicaca"],
            ["Dans quelle fosse océanique se trouve le point le plus profond connu des océans ?", "La fosse des Mariannes", "La fosse de Porto Rico", "La fosse des Tonga", "La fosse du Japon"]
        ],
        astronomy: [
            ["Quelle est la nature du Soleil ?", "Une étoile", "Une planète", "Une comète", "Une galaxie"],
            ["Quel astre naturel orbite autour de la Terre ?", "La Lune", "Mars", "Vénus", "Phobos"],
            ["Que mesure une année-lumière ?", "Une distance", "Une durée", "Une masse", "Une température"],
            ["Quelle planète est surnommée la planète rouge ?", "Mars", "Mercure", "Neptune", "Vénus"],
            ["Sur quelle planète une journée sidérale est-elle plus longue qu'une année ?", "Vénus", "Jupiter", "Mars", "Mercure"],
            ["Quelle étoile est la plus proche du Soleil ?", "Proxima du Centaure", "Sirius", "Véga", "Bételgeuse"]
        ],
        literature: [
            ["Qui a écrit « Le Malade imaginaire » ?", "Molière", "Victor Hugo", "Racine", "Voltaire"],
            ["Qui est traditionnellement considéré comme l'auteur de « L'Odyssée » ?", "Homère", "Virgile", "Sophocle", "Hérodote"],
            ["Qui a écrit « Les Misérables » ?", "Victor Hugo", "Émile Zola", "Alexandre Dumas", "Honoré de Balzac"],
            ["Qui a écrit « Don Quichotte » ?", "Miguel de Cervantes", "Lope de Vega", "Federico García Lorca", "Pablo Neruda"],
            ["Qui a écrit la nouvelle « La Métamorphose » ?", "Franz Kafka", "Thomas Mann", "Hermann Hesse", "Rainer Maria Rilke"],
            ["Combien de vers compte généralement un sonnet classique ?", "14", "12", "10", "16"]
        ],
        philosophy: [
            ["Quel philosophe grec est souvent associé à la maïeutique ?", "Socrate", "Épicure", "Zénon", "Pythagore"],
            ["Quel philosophe grec a fondé l'Académie d'Athènes ?", "Platon", "Aristote", "Socrate", "Démocrite"],
            ["Quel philosophe a écrit « Je pense, donc je suis » ?", "René Descartes", "Blaise Pascal", "John Locke", "David Hume"],
            ["Qui a écrit « Du contrat social » ?", "Jean-Jacques Rousseau", "Montesquieu", "Denis Diderot", "Voltaire"],
            ["À quel philosophe associe-t-on l'impératif catégorique ?", "Immanuel Kant", "Friedrich Nietzsche", "Karl Marx", "John Stuart Mill"],
            ["Quel philosophe a écrit « Ainsi parlait Zarathoustra » ?", "Friedrich Nietzsche", "Martin Heidegger", "Arthur Schopenhauer", "Søren Kierkegaard"]
        ],
        economics: [
            ["Quelle institution émet les billets en euros pour la zone euro ?", "La Banque centrale européenne", "La Banque mondiale", "Le Fonds monétaire international", "La Banque des règlements internationaux"],
            ["Selon la loi de l'offre et de la demande, une forte demande avec une offre limitée tend à...", "faire augmenter le prix", "faire disparaître la monnaie", "faire baisser tous les salaires", "rendre le bien gratuit"],
            ["Que désigne généralement l'inflation ?", "Une hausse générale des prix", "Une baisse de la population active", "Une hausse du taux de change fixe", "Une réduction de la monnaie en circulation uniquement"],
            ["Que mesure principalement le produit intérieur brut (PIB) ?", "La valeur des biens et services produits dans un pays", "Le patrimoine personnel de chaque habitant", "Le nombre d'entreprises d'un pays", "Le montant de toutes les importations"],
            ["Qu'est-ce qu'un coût d'opportunité ?", "La valeur de la meilleure option à laquelle on renonce", "Le coût comptable déjà payé", "Une taxe sur les exportations", "Le prix affiché d'un produit"],
            ["Dans un système d'impôt progressif, le taux d'imposition...", "augmente avec le revenu imposable", "est identique pour tout le monde", "diminue lorsque le revenu augmente", "ne concerne que les entreprises"]
        ],
        technology: [
            ["Quel périphérique sert principalement à saisir du texte ?", "Le clavier", "Le projecteur", "Le haut-parleur", "Le scanner"],
            ["Que transforme principalement un panneau photovoltaïque ?", "La lumière en électricité", "Le vent en chaleur", "L'eau en carburant", "Le son en lumière"],
            ["Quel type d'information un code QR peut-il encoder ?", "Des données lisibles par un appareil photo", "Uniquement des fichiers audio", "Uniquement des coordonnées GPS", "Un signal de télévision analogique"],
            ["Bluetooth sert principalement à...", "échanger des données à courte portée sans fil", "alimenter un ordinateur portable", "améliorer la résolution d'un écran", "stocker des sites web"],
            ["Quel type de mémoire équipe principalement les clés USB ?", "La mémoire flash NAND", "La mémoire cache L1", "La mémoire vive dynamique", "La mémoire optique Blu-ray"],
            ["À quoi sert le chiffrement des données ?", "À les rendre illisibles sans la clé appropriée", "À les supprimer après chaque lecture", "À augmenter leur résolution", "À les convertir automatiquement en images"]
        ],
        sport: [
            ["Combien de joueurs une équipe de football aligne-t-elle au début d'un match ?", "11", "7", "9", "15"],
            ["Quelle forme d'objet frappe-t-on au tennis ?", "Une balle", "Un volant", "Un palet", "Un ballon ovale"],
            ["À quelle fréquence a lieu la Coupe du monde masculine de football de la FIFA ?", "Tous les quatre ans", "Tous les ans", "Tous les deux ans", "Tous les cinq ans"],
            ["Quelle est la distance officielle d'un marathon ?", "42,195 km", "40 km", "50 km", "21,1 km"],
            ["En quelle année la première édition du Tour de France a-t-elle eu lieu ?", "1903", "1896", "1914", "1920"],
            ["Combien d'épreuves comporte un décathlon ?", "10", "8", "12", "14"]
        ],
        art: [
            ["Quel instrument possède des touches noires et blanches et des cordes frappées ?", "Le piano", "La clarinette", "Le violon", "La harpe"],
            ["Quel peintre est associé au tableau « Impression, soleil levant » ?", "Claude Monet", "Auguste Renoir", "Paul Cézanne", "Edgar Degas"],
            ["Qui a composé la Neuvième Symphonie avec l'« Ode à la joie » ?", "Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Johann Sebastian Bach", "Frédéric Chopin"],
            ["Combien existe-t-il de couleurs primaires traditionnelles en peinture ?", "3", "2", "4", "6"],
            ["Combien de demi-tons comprend une octave en tempérament égal ?", "12", "7", "8", "10"],
            ["Quel terme désigne un contraste marqué entre lumière et ombre en peinture ?", "Le clair-obscur", "Le sfumato", "Le pointillisme", "Le collage"]
        ],
        languages: [
            ["Quel est le mot français pour « cat » ?", "Chat", "Chien", "Cheval", "Lapin"],
            ["Que signifie « hello » en français ?", "Bonjour", "Merci", "Au revoir", "S'il vous plaît"],
            ["Quel est le pluriel courant de « un cheval » ?", "Des chevaux", "Des chevals", "Des cheval", "Des chevalles"],
            ["Dans « une maison blanche », quel mot s'accorde avec « maison » ?", "Blanche", "Une", "Maison", "Aucun"],
            ["En espagnol, dans quel cas le subjonctif est-il souvent employé ?", "Pour exprimer un souhait ou un doute", "Pour compter les objets", "Pour former tous les pluriels", "Pour indiquer uniquement le passé simple"],
            ["Combien de cas grammaticaux distingue généralement le latin classique ?", "6", "3", "4", "8"]
        ],
        cinema: [
            ["Qui dirige généralement le tournage artistique d'un film ?", "Le réalisateur", "Le projectionniste", "Le monteur son uniquement", "Le distributeur"],
            ["Quel film est le premier long-métrage d'animation des studios Pixar ?", "Toy Story", "Cars", "Monstres et Cie", "Le Monde de Nemo"],
            ["Qui a créé la saga « Star Wars » ?", "George Lucas", "Steven Spielberg", "James Cameron", "Ridley Scott"],
            ["Dans quelle ville se déroule principalement le film « Casablanca » ?", "Casablanca", "Rabat", "Le Caire", "Alger"],
            ["Quel film de 1927 est souvent cité comme premier grand film parlant ?", "Le Chanteur de jazz", "Metropolis", "Le Kid", "Nosferatu"],
            ["Dans quelle ville française le Festival de Cannes est-il organisé ?", "Cannes", "Lyon", "Marseille", "Nice"]
        ],
        logic: [
            ["Quel nombre vient ensuite : 2, 4, 8, 16, ... ?", "32", "24", "30", "64"],
            ["Trois pommes sont dans un panier. Tu en prends deux : combien en as-tu ?", "2", "1", "3", "5"],
            ["Quelle est la somme des angles intérieurs d'un triangle ?", "180°", "90°", "270°", "360°"],
            ["Quel nombre complète la suite : 3, 6, 12, 24, ... ?", "48", "36", "42", "30"],
            ["Si tous les Zorbs sont bleus et qu'aucun objet bleu n'est carré, un Zorb peut-il être carré ?", "Non", "Oui, toujours", "Seulement la nuit", "On sait qu'il est carré"],
            ["Une horloge indique 3 h 15. Quel est l'angle le plus petit entre les deux aiguilles ?", "7,5°", "0°", "15°", "30°"]
        ]
    };

    const moreQuestions = {
        culture: [
            ["Quelle est la monnaie officielle du Japon ?", "Le yen", "Le yuan", "Le won", "Le baht"],
            ["Combien de côtés possède un hexagone ?", "6", "5", "7", "8"],
            ["Quel animal est le plus grand mammifère vivant ?", "La baleine bleue", "L'éléphant d'Afrique", "Le cachalot", "La girafe"],
            ["Quelle est la capitale du Portugal ?", "Lisbonne", "Porto", "Madrid", "Séville"],
            ["Quel métal est liquide à température ambiante ?", "Le mercure", "Le fer", "L'aluminium", "Le zinc"],
            ["Combien de joueurs une équipe de basketball aligne-t-elle sur le terrain ?", "5", "6", "7", "11"]
        ],
        mathematics: [
            ["Combien vaut 15 % de 80 ?", "12", "8", "15", "18"],
            ["Quel est le périmètre d'un carré de côté 7 cm ?", "28 cm", "14 cm", "49 cm", "21 cm"],
            ["Simplifie la fraction 18/24.", "3/4", "2/3", "4/5", "6/8"],
            ["Quelle est la moyenne de 4, 8 et 12 ?", "8", "6", "10", "24"],
            ["Combien font 2⁵ ?", "32", "10", "16", "64"],
            ["Un article coûte 50 € et baisse de 20 %. Quel est son nouveau prix ?", "40 €", "30 €", "45 €", "48 €"]
        ],
        computer: [
            ["Quel composant conserve les données quand l'ordinateur est éteint ?", "Le SSD", "La mémoire vive", "Le processeur", "Le ventilateur"],
            ["Que signifie l'acronyme USB ?", "Universal Serial Bus", "United System Board", "Unified Storage Block", "Universal Signal Base"],
            ["Quel protocole sert principalement à envoyer des courriels ?", "SMTP", "FTP", "DHCP", "SSH"],
            ["À quoi sert principalement la mémoire vive (RAM) ?", "À garder temporairement les données utilisées", "À conserver les fichiers PC éteint", "À afficher les images", "À fournir Internet"],
            ["Quel système numérique utilise uniquement 0 et 1 ?", "Le système binaire", "Le système décimal", "Le système romain", "Le système hexadécimal"],
            ["Qu'est-ce qu'une sauvegarde informatique ?", "Une copie des données conservée pour les restaurer", "Un redémarrage", "Une mise à jour", "Un nettoyage de l'écran"]
        ],
        programming: [
            ["Quel mot-clé déclare une constante en JavaScript ?", "const", "varies", "define", "fixed"],
            ["Que renvoie JSON.parse() en JavaScript ?", "Une valeur JavaScript décodée depuis du JSON", "Une chaîne HTML", "Une requête réseau", "Un fichier CSS"],
            ["À quoi sert « return » dans une fonction ?", "À renvoyer une valeur et terminer la fonction", "À recommencer une boucle", "À créer un commentaire", "À charger une page"],
            ["Que représente un commit dans Git ?", "Un instantané enregistré des modifications", "Une branche distante", "Un fichier supprimé", "Un langage"],
            ["Quelle structure de données associe des clés à des valeurs ?", "Un dictionnaire", "Une pile", "Une file", "Un arbre binaire uniquement"],
            ["Que fait la méthode JavaScript Array.map() ?", "Crée un tableau transformé à partir de chaque élément", "Supprime le dernier élément", "Trie automatiquement", "Arrête une boucle"]
        ],
        science: [
            ["Quelle force maintient les planètes sur leur orbite autour du Soleil ?", "La gravitation", "La friction", "La poussée d'Archimède", "La force nucléaire"],
            ["Comment appelle-t-on le passage de l'eau liquide à la vapeur ?", "La vaporisation", "La condensation", "La solidification", "La fusion"],
            ["Quel organe filtre le sang et produit l'urine ?", "Le rein", "L'estomac", "Le pancréas", "La rate"],
            ["Quelle est l'unité de mesure de la fréquence ?", "Le hertz", "Le watt", "Le volt", "Le gramme"],
            ["Quelle planète est célèbre pour son vaste système d'anneaux ?", "Saturne", "Mercure", "Mars", "Vénus"],
            ["Quel est le centre d'un atome ?", "Le noyau", "L'électron", "La molécule", "L'ion"]
        ],
        physics: [
            ["Quelle est la vitesse approximative de la lumière dans le vide ?", "300 000 km/s", "30 000 km/s", "3 000 km/s", "1 500 km/s"],
            ["Dans quel milieu le son ne se propage-t-il pas ?", "Le vide", "L'eau", "L'acier", "L'air"],
            ["Quelle est l'unité de la puissance électrique ?", "Le watt", "Le joule", "L'ampère", "L'ohm"],
            ["Si la vitesse d'un objet double, que devient son énergie cinétique ?", "Elle est multipliée par quatre", "Elle double", "Elle est divisée par deux", "Elle ne change pas"],
            ["Quelle lentille est généralement utilisée pour corriger la myopie ?", "Une lentille divergente", "Une lentille convergente", "Un miroir plat", "Un prisme opaque"],
            ["Quelle unité mesure l'énergie ?", "Le joule", "Le watt", "Le newton", "Le pascal"]
        ],
        chemistry: [
            ["Quelle est la formule chimique du dioxyde de carbone ?", "CO₂", "CO", "C₂O", "CaO"],
            ["Comment appelle-t-on une substance dont le pH est inférieur à 7 ?", "Une substance acide", "Une substance basique", "Une substance neutre", "Un métal"],
            ["Quel gaz est libéré lors de la réaction entre un acide et un carbonate ?", "Le dioxyde de carbone", "L'oxygène", "L'azote", "Le chlore"],
            ["Quel est le symbole chimique de l'or ?", "Au", "Ag", "Fe", "Or"],
            ["Quelle particule du noyau atomique porte une charge positive ?", "Le proton", "Le neutron", "L'électron", "Le photon"],
            ["Comment appelle-t-on le passage direct d'un solide à un gaz ?", "La sublimation", "La fusion", "La condensation", "La liquéfaction"]
        ],
        biology: [
            ["Combien de chromosomes possède généralement une cellule humaine non reproductrice ?", "46", "23", "44", "48"],
            ["Quel vaisseau sanguin ramène généralement le sang vers le cœur ?", "Une veine", "Une artère", "Un tendon", "Un ligament"],
            ["Comment appelle-t-on un animal qui se nourrit uniquement de végétaux ?", "Un herbivore", "Un carnivore", "Un omnivore", "Un insectivore"],
            ["Quelle vitamine peut être synthétisée par la peau grâce au Soleil ?", "La vitamine D", "La vitamine C", "La vitamine B12", "La vitamine K"],
            ["Quel organe produit l'insuline ?", "Le pancréas", "Le foie", "La thyroïde", "La rate"],
            ["Comment nomme-t-on l'ensemble des réactions chimiques d'un organisme ?", "Le métabolisme", "La mitose", "La diffusion", "La fossilisation"]
        ],
        history: [
            ["Qui fut le premier empereur romain ?", "Auguste", "Jules César", "Néron", "Trajan"],
            ["Quelle cité antique est associée à la démocratie athénienne ?", "Athènes", "Sparte", "Troie", "Corinthe"],
            ["Quel navigateur atteint les Caraïbes en 1492 au service de l'Espagne ?", "Christophe Colomb", "Vasco de Gama", "Fernand de Magellan", "James Cook"],
            ["Quel mur est tombé en 1989, marquant la fin de la division de Berlin ?", "Le mur de Berlin", "Le mur d'Hadrien", "La Grande Muraille", "Le mur des Lamentations"],
            ["Quelle reine d'Égypte antique était alliée à Jules César et Marc Antoine ?", "Cléopâtre", "Hatchepsout", "Néfertiti", "Néfertari"],
            ["Quel événement historique débute en France en 1789 ?", "La Révolution française", "La guerre de Cent Ans", "La Fronde", "La Commune de Paris"]
        ],
        geography: [
            ["Quelle est la capitale du Canada ?", "Ottawa", "Toronto", "Vancouver", "Montréal"],
            ["Quel fleuve traverse Paris ?", "La Seine", "La Loire", "Le Rhône", "La Garonne"],
            ["Quel est le plus grand océan de la Terre ?", "L'océan Pacifique", "L'océan Atlantique", "L'océan Indien", "L'océan Arctique"],
            ["Quel pays européen a la forme d'une botte ?", "L'Italie", "La Grèce", "Le Portugal", "La Norvège"],
            ["Sur quel continent se trouve le mont Kilimandjaro ?", "Afrique", "Asie", "Europe", "Amérique du Sud"],
            ["Quelle est la capitale du Maroc ?", "Rabat", "Casablanca", "Marrakech", "Fès"]
        ],
        astronomy: [
            ["Quelle planète est la plus proche du Soleil ?", "Mercure", "Vénus", "La Terre", "Mars"],
            ["Comment appelle-t-on le passage apparent d'un astre devant un autre ?", "Un transit", "Une supernova", "Une rotation", "Une comète"],
            ["Quelle galaxie abrite le système solaire ?", "La Voie lactée", "Andromède", "Le Triangle", "Le Grand Nuage de Magellan"],
            ["Quelle planète est la plus grande du système solaire ?", "Jupiter", "Saturne", "Uranus", "Neptune"],
            ["Quel astronaute a été le premier à marcher sur la Lune ?", "Neil Armstrong", "Youri Gagarine", "Buzz Aldrin", "Alan Shepard"],
            ["Quel phénomène lumineux coloré peut apparaître près des pôles ?", "Une aurore polaire", "Un arc-en-ciel lunaire", "Une éclipse", "Un transit de Vénus"]
        ],
        literature: [
            ["Qui a écrit « Le Petit Prince » ?", "Antoine de Saint-Exupéry", "Jules Verne", "Albert Camus", "Marcel Pagnol"],
            ["Qui a écrit la série « Harry Potter » ?", "J. K. Rowling", "Suzanne Collins", "Terry Pratchett", "C. S. Lewis"],
            ["À quel genre littéraire associe-t-on généralement « Le Cid » de Corneille ?", "La tragi-comédie", "Le conte philosophique", "Le roman policier", "L'épopée médiévale"],
            ["Qui a écrit le roman « 1984 » ?", "George Orwell", "Aldous Huxley", "Ray Bradbury", "H. G. Wells"],
            ["Quel poète français a écrit « Le Dormeur du val » ?", "Arthur Rimbaud", "Paul Verlaine", "Charles Baudelaire", "Guillaume Apollinaire"],
            ["Comment appelle-t-on le personnage qui s'oppose au protagoniste ?", "L'antagoniste", "Le narrateur", "Le figurant", "Le confident"]
        ],
        philosophy: [
            ["Quel courant antique cherche le bonheur par la maîtrise des passions ?", "Le stoïcisme", "Le scepticisme", "Le sophisme", "Le positivisme"],
            ["Quel philosophe grec a fondé le Lycée ?", "Aristote", "Platon", "Épicure", "Socrate"],
            ["Qui a formulé le doute méthodique dans les « Méditations métaphysiques » ?", "René Descartes", "Baruch Spinoza", "John Locke", "Thomas Hobbes"],
            ["À quel philosophe attribue-t-on souvent « L'homme est un loup pour l'homme » ?", "Thomas Hobbes", "Jean-Jacques Rousseau", "Voltaire", "Aristote"],
            ["Quel philosophe allemand a écrit « Le Capital » ?", "Karl Marx", "Max Weber", "Georg Hegel", "Friedrich Nietzsche"],
            ["Quel domaine philosophique étudie les règles du raisonnement valide ?", "La logique", "L'esthétique", "L'éthique appliquée", "La métaphysique uniquement"]
        ],
        economics: [
            ["Qu'est-ce qu'un budget équilibré ?", "Les recettes sont égales aux dépenses", "Les importations égalent les exportations", "Les prix ne changent jamais", "La dette égale le PIB"],
            ["Que désigne un monopole ?", "Un marché avec un seul vendeur", "Un marché avec un seul acheteur", "Un marché sans prix", "Une concurrence parfaite"],
            ["Quel est l'effet habituel d'une hausse des taux d'intérêt ?", "Le crédit devient plus coûteux", "Le crédit devient gratuit", "Les impôts disparaissent", "La monnaie change de nom"],
            ["Qu'est-ce que le commerce international ?", "Les échanges de biens et services entre pays", "Les achats d'une famille au magasin", "Le paiement des impôts locaux", "La production d'une seule entreprise"],
            ["Que signifie diversifier un portefeuille financier ?", "Répartir ses investissements entre différents actifs", "Investir tout dans une seule action", "Emprunter sans limite", "Vendre tous ses actifs chaque jour"],
            ["Que désigne généralement le chômage ?", "Une personne sans emploi qui en recherche un", "Toute personne qui étudie", "Toute personne retraitée", "La durée d'ouverture d'un magasin"]
        ],
        technology: [
            ["Quel appareil mesure la température ?", "Un thermomètre", "Un baromètre", "Un anémomètre", "Un altimètre"],
            ["Quel appareil transforme l'énergie mécanique d'une éolienne en électricité ?", "Un générateur", "Un radiateur", "Un moteur à essence", "Un transformateur d'image"],
            ["Que permet le GPS ?", "De déterminer une position grâce aux satellites", "De transmettre uniquement des courriels", "De détecter le son sous l'eau", "De produire de l'eau potable"],
            ["Quel objet transforme les vibrations sonores en signal électrique ?", "Un microphone", "Un haut-parleur", "Un écran", "Un clavier"],
            ["Quelle énergie une batterie stocke-t-elle principalement ?", "De l'énergie chimique", "De l'énergie nucléaire", "De l'énergie sonore", "De l'énergie gravitationnelle"],
            ["Quelle énergie une centrale hydroélectrique exploite-t-elle ?", "L'énergie de l'eau en mouvement", "La chaleur du noyau terrestre", "La lumière des étoiles", "La combustion du plastique"]
        ],
        sport: [
            ["Dans quel sport utilise-t-on un volant ?", "Le badminton", "Le tennis de table", "Le squash", "Le baseball"],
            ["Combien de points vaut un tir réussi derrière la ligne au basketball ?", "3", "1", "2", "4"],
            ["Quel pays est à l'origine du judo moderne ?", "Le Japon", "La Chine", "La Corée du Sud", "La Thaïlande"],
            ["Sur quelle surface se dispute traditionnellement Wimbledon ?", "Le gazon", "La terre battue", "Le béton", "La moquette"],
            ["Quel nageur a remporté 23 médailles d'or olympiques ?", "Michael Phelps", "Mark Spitz", "Ian Thorpe", "Caeleb Dressel"],
            ["Comment appelle-t-on un score de zéro au tennis ?", "Love", "Égalité", "Ace", "Set"]
        ],
        art: [
            ["Quel peintre a réalisé « La Nuit étoilée » ?", "Vincent van Gogh", "Pablo Picasso", "Salvador Dalí", "Paul Gauguin"],
            ["Quel instrument à cordes se joue généralement avec un archet ?", "Le violon", "La trompette", "La flûte", "Le piano"],
            ["Combien de touches possède généralement un piano moderne standard ?", "88", "76", "61", "100"],
            ["À quel mouvement artistique Claude Monet est-il associé ?", "L'impressionnisme", "Le cubisme", "Le surréalisme", "Le futurisme"],
            ["Quel instrument à percussion possède des lames accordées que l'on frappe ?", "Le xylophone", "Le hautbois", "Le trombone", "Le basson"],
            ["Comment appelle-t-on l'art de plier du papier pour créer des formes ?", "L'origami", "La mosaïque", "La gravure", "La fresque"]
        ],
        languages: [
            ["Quelle langue est principalement parlée au Brésil ?", "Le portugais", "L'espagnol", "Le français", "L'italien"],
            ["Quel est le féminin courant de « heureux » ?", "Heureuse", "Heureuxse", "Heureusee", "Heurouse"],
            ["Comment dit-on « merci » en espagnol ?", "Gracias", "Por favor", "Hola", "Adiós"],
            ["Dans « Nous avons terminé », quel est le sujet ?", "Nous", "Avons", "Terminé", "Il n'y a pas de sujet"],
            ["Quelle langue utilise les caractères hiragana et katakana ?", "Le japonais", "Le grec", "Le russe", "L'arabe"],
            ["Que signifie le préfixe « bi- » dans « bilingue » ?", "Deux", "Un", "Trois", "Plusieurs centaines"]
        ],
        cinema: [
            ["Quel personnage Disney est un lion héros du « Roi lion » ?", "Simba", "Timon", "Pumbaa", "Scar"],
            ["Quel est le nom du vaisseau de Han Solo dans Star Wars ?", "Le Faucon Millenium", "L'Étoile noire", "Le X-Wing", "Le Destroyer stellaire"],
            ["Dans quelle franchise trouve-t-on le personnage Mario ?", "Super Mario", "Sonic", "Pokémon", "Minecraft"],
            ["Quel réalisateur a signé le film « Titanic » de 1997 ?", "James Cameron", "Peter Jackson", "George Lucas", "Christopher Nolan"],
            ["Quel célèbre détective a été créé par Arthur Conan Doyle ?", "Sherlock Holmes", "Hercule Poirot", "Arsène Lupin", "Philip Marlowe"],
            ["Quel film d'animation met en scène Joie, Tristesse et Colère ?", "Vice-Versa", "Coco", "Ratatouille", "Là-haut"]
        ],
        logic: [
            ["Si tous les Lums sont des Tars et que tous les Tars sont des Mivs, les Lums sont-ils des Mivs ?", "Oui", "Non", "Seulement certains", "Impossible à déterminer"],
            ["Quel est le prochain nombre premier après 11 ?", "13", "12", "15", "17"],
            ["Dans une course, tu dépasses la personne en deuxième position. À quelle position es-tu ?", "Deuxième", "Première", "Troisième", "Dernière"],
            ["Combien de fois le chiffre 9 apparaît-il entre 1 et 100 inclus ?", "20", "10", "19", "11"],
            ["Un cube possède 6 faces. Combien de faces ont 3 cubes séparés au total ?", "18", "9", "12", "24"],
            ["Un escargot monte de 3 m le jour et descend de 2 m la nuit. En combien de jours sort-il d'un puits de 5 m ?", "3 jours", "5 jours", "4 jours", "2 jours"]
        ]
    };

    const originalQuestionExplanations = {
        culture: [
            "Jupiter est la plus grande planète du système solaire, avec une masse supérieure à celle de toutes les autres planètes réunies.",
            "L'oxygène est utilisé par les cellules humaines dans la respiration aérobie, qui libère de l'énergie à partir des nutriments.",
            "Canberra est la capitale fédérale de l'Australie; Sydney et Melbourne sont plus peuplées, mais ne sont pas la capitale.",
            "C est le symbole chimique du carbone, élément présent notamment dans les molécules organiques.",
            "Charlotte Brontë a publié « Jane Eyre » en 1847 sous le pseudonyme Currer Bell.",
            "Le détroit de Gibraltar sépare le sud de l'Espagne du nord du Maroc et relie l'Atlantique à la Méditerranée."
        ],
        mathematics: [
            "9 × 6 signifie additionner neuf fois 6, ce qui donne 54.",
            "Une seconde contient 1 000 millisecondes, car le préfixe « milli- » correspond à un millième.",
            "Avec un dénominateur commun de 8, 3/4 vaut 6/8; 6/8 + 1/8 = 7/8.",
            "L'aire d'un rectangle est longueur × largeur : 8 × 5 = 40 cm².",
            "En soustrayant 7 puis en divisant par 3, 3x + 7 = 22 donne x = 5.",
            "45 × 45 = 2 025; la racine carrée principale, non négative, est donc 45."
        ],
        computer: [
            "Le processeur (CPU) exécute les instructions des programmes et effectue des opérations de calcul.",
            "Un octet contient huit bits; le bit est l'unité binaire élémentaire qui vaut 0 ou 1.",
            "Le DNS résout des noms de domaine lisibles, comme un nom de site, en adresses IP utilisées par le réseau.",
            "Le « S » de HTTPS renvoie à la sécurisation de la connexion par TLS; cela chiffre l'échange, mais ne garantit pas à lui seul la fiabilité du site.",
            "La recherche dichotomique divise par deux l'intervalle de recherche à chaque étape dans une liste triée, d'où une complexité logarithmique O(log n).",
            "Une adresse IPv6 contient 128 bits, contre 32 bits pour une adresse IPv4."
        ],
        programming: [
            "HTML décrit la structure et le contenu d'une page web avec des éléments comme les titres, paragraphes et liens.",
            "Les feuilles de style CSS déterminent la présentation visuelle des éléments HTML, notamment couleurs, espacements et mise en page.",
            "Une boucle répète un bloc d'instructions tant qu'une condition est vérifiée ou pour chaque élément d'une collection.",
            "En CSS, le signe `#` cible un élément par son identifiant; le point `.` sert à cibler une classe.",
            "Le cas de base d'une fonction récursive fournit une condition d'arrêt afin que les appels ne se poursuivent pas indéfiniment.",
            "Un tri stable garde entre eux l'ordre initial des éléments dont la clé de tri est égale."
        ],
        science: [
            "Une molécule d'eau comporte deux atomes d'hydrogène et un atome d'oxygène, d'où la formule H₂O.",
            "Le newton (N) est l'unité SI de force; un newton accélère une masse de 1 kg à 1 m/s².",
            "Lors de la photosynthèse, les plantes absorbent du dioxyde de carbone et utilisent la lumière pour fabriquer des molécules organiques.",
            "Chez les cellules eucaryotes, l'essentiel de l'ADN est contenu dans le noyau; les mitochondries en possèdent aussi une petite quantité.",
            "Une enzyme est un catalyseur biologique : elle accélère une réaction en abaissant son énergie d'activation sans être consommée comme réactif.",
            "La principale ceinture d'astéroïdes du système solaire se situe entre les orbites de Mars et de Jupiter."
        ],
        physics: [
            "La gravité est l'attraction entre les masses; près de la surface terrestre, elle donne aux objets leur poids.",
            "L'unité SI de la vitesse est le mètre par seconde (m/s), une distance divisée par un temps.",
            "La loi d'Ohm relie tension U, résistance R et courant I par U = R × I pour un conducteur ohmique dans les conditions considérées.",
            "En série, tous les composants partagent un même chemin de courant; si une lampe grille et ouvre le circuit, le courant cesse dans les deux.",
            "Le farad (F) mesure la capacité électrique; un condensateur d'un farad stocke un coulomb sous un volt.",
            "La deuxième loi de Newton s'écrit F = m × a : la force résultante est la masse multipliée par l'accélération."
        ],
        chemistry: [
            "H est le symbole de l'hydrogène, l'élément le plus léger du tableau périodique.",
            "À environ 25 °C, une solution aqueuse neutre a un pH proche de 7; le pH dépend de la température.",
            "NaCl est le chlorure de sodium, le composé ionique que l'on trouve principalement dans le sel de table.",
            "Un électron porte une charge électrique élémentaire négative; les protons sont positifs et les neutrons neutres.",
            "Les isotopes d'un même élément ont le même nombre de protons, mais des nombres de neutrons différents.",
            "Dans une liaison covalente, des atomes mettent en commun une ou plusieurs paires d'électrons."
        ],
        biology: [
            "Le cœur est une pompe musculaire qui propulse le sang dans les circulations pulmonaire et systémique.",
            "L'ADN stocke l'information génétique héréditaire au moyen de séquences de nucléotides.",
            "Les mitochondries produisent une grande part de l'ATP lors de la respiration cellulaire aérobie.",
            "La chlorophylle absorbe l'énergie lumineuse qui permet aux plantes de réaliser la photosynthèse.",
            "Les ribosomes assemblent les acides aminés en protéines en suivant l'information portée par l'ARN messager.",
            "La mitose répartit les chromosomes copiés et produit généralement deux cellules filles ayant le même nombre de chromosomes que la cellule initiale."
        ],
        history: [
            "La Révolution française commence en 1789, année des États généraux, de la prise de la Bastille et de l'abolition des privilèges.",
            "Les pyramides de Gizeh se trouvent en Égypte, près de l'actuelle ville du Caire.",
            "Florence fut un important centre de la Renaissance italienne, grâce notamment à ses artistes, mécènes et institutions.",
            "Johannes Gutenberg est associé à la diffusion en Europe de l'imprimerie à caractères métalliques mobiles au XVe siècle.",
            "Le traité de Versailles, qui règle officiellement la paix entre l'Allemagne et les Alliés après la Première Guerre mondiale, est signé en 1919.",
            "La Magna Carta est scellée par le roi Jean d'Angleterre en 1215; elle limite certains pouvoirs royaux."
        ],
        geography: [
            "La cordillère des Andes longe l'ouest de l'Amérique du Sud, en traversant plusieurs pays du continent.",
            "Le Nil coule en Afrique du Nord-Est et se jette dans la Méditerranée après son delta égyptien.",
            "Tokyo est la capitale du Japon et le siège du gouvernement national.",
            "Le Sahara est un vaste désert chaud qui s'étend à travers l'Afrique du Nord.",
            "Le lac Baïkal, en Sibérie, est le lac le plus profond du monde avec environ 1 642 m de profondeur maximale.",
            "Le Challenger Deep, point le plus profond connu des océans, se trouve dans la fosse des Mariannes."
        ],
        astronomy: [
            "Le Soleil est une étoile : il produit son énergie par fusion nucléaire dans son noyau.",
            "La Lune est le satellite naturel de la Terre; elle orbite autour de notre planète.",
            "Une année-lumière est la distance parcourue par la lumière dans le vide en un an, environ 9,46 billions de kilomètres.",
            "Mars paraît rouge parce que sa surface et sa poussière contiennent des minéraux riches en oxydes de fer.",
            "Vénus tourne très lentement sur son axe : sa période de rotation sidérale dépasse sa période de révolution autour du Soleil.",
            "Proxima du Centaure est l'étoile connue la plus proche du Soleil, à un peu plus de quatre années-lumière."
        ],
        literature: [
            "Molière a écrit « Le Malade imaginaire », comédie-ballet créée en 1673.",
            "La tradition antique attribue « L'Odyssée » à Homère; l'épopée est issue d'une longue tradition orale grecque.",
            "Victor Hugo a publié « Les Misérables » en 1862; le roman suit notamment Jean Valjean dans la France du XIXe siècle.",
            "Miguel de Cervantes a écrit « Don Quichotte », dont la première partie paraît en 1605.",
            "Franz Kafka a écrit « La Métamorphose », nouvelle publiée en 1915 où Gregor Samsa se réveille transformé.",
            "Le sonnet classique compte quatorze vers; les formes et les schémas de rimes peuvent varier selon les traditions."
        ],
        philosophy: [
            "La maïeutique, associée à Socrate, consiste à questionner pour aider l'interlocuteur à examiner et formuler ses idées.",
            "Platon fonde l'Académie à Athènes au IVe siècle av. J.-C.; elle devient une école philosophique influente.",
            "Descartes formule « Je pense, donc je suis » comme certitude première dans sa démarche de doute méthodique.",
            "Jean-Jacques Rousseau publie « Du contrat social » en 1762 et y examine la souveraineté et la volonté générale.",
            "L'impératif catégorique est un principe central de la morale d'Immanuel Kant, formulé comme une exigence universalisable.",
            "Friedrich Nietzsche a écrit « Ainsi parlait Zarathoustra », publié en plusieurs parties entre 1883 et 1885."
        ],
        economics: [
            "La Banque centrale européenne autorise l'émission des billets en euros; ceux-ci sont émis conjointement par la BCE et les banques centrales nationales.",
            "À offre limitée et autres facteurs constants, une demande accrue tend à exercer une pression à la hausse sur le prix d'équilibre.",
            "L'inflation est une augmentation générale et persistante du niveau des prix, qui réduit le pouvoir d'achat d'une somme fixe.",
            "Le PIB mesure la valeur des biens et services finaux produits sur un territoire pendant une période donnée.",
            "Le coût d'opportunité est la valeur de la meilleure possibilité abandonnée lorsqu'on fait un choix.",
            "Dans un impôt progressif, le taux marginal augmente avec la tranche de revenu imposable; cela ne signifie pas que tout le revenu est taxé à ce taux."
        ],
        technology: [
            "Le clavier est un périphérique d'entrée conçu principalement pour saisir du texte et des commandes.",
            "Les cellules photovoltaïques convertissent une partie de l'énergie lumineuse reçue en énergie électrique.",
            "Un code QR encode des données sous forme de motifs que des lecteurs optiques, comme les appareils photo, peuvent décoder.",
            "Bluetooth est une technologie radio conçue pour les communications sans fil à courte portée entre appareils.",
            "Les clés USB utilisent généralement de la mémoire flash NAND, qui conserve les données sans alimentation.",
            "Le chiffrement transforme des données en texte illisible sans la clé de déchiffrement appropriée."
        ],
        sport: [
            "Au début d'un match selon les règles du football, une équipe aligne onze joueurs, gardien compris.",
            "Au tennis, les joueurs frappent une balle creuse recouverte de feutre par-dessus un filet.",
            "La Coupe du monde masculine de football de la FIFA se tient normalement tous les quatre ans.",
            "La distance officielle d'un marathon est de 42,195 kilomètres, fixée au début du XXe siècle.",
            "Le premier Tour de France cycliste a eu lieu en 1903, organisé par le journal « L'Auto ».",
            "Le décathlon réunit dix épreuves d'athlétisme réparties sur deux jours."
        ],
        art: [
            "Le piano produit le son lorsque ses touches actionnent des marteaux qui frappent des cordes.",
            "Claude Monet a peint « Impression, soleil levant »; le tableau a donné son nom à l'impressionnisme.",
            "Ludwig van Beethoven a composé sa Neuvième Symphonie, dont le dernier mouvement reprend l'« Ode à la joie ».",
            "Dans le modèle traditionnel des pigments enseigné en peinture, on distingue généralement trois couleurs primaires : rouge, jaune et bleu.",
            "Dans le tempérament égal occidental, une octave est divisée en douze demi-tons égaux.",
            "Le clair-obscur désigne l'emploi de forts contrastes entre zones éclairées et zones sombres pour modeler les formes."
        ],
        languages: [
            "Le mot anglais « cat » se traduit en français par « chat ».",
            "« Hello » est une salutation anglaise dont l'équivalent français courant est « bonjour ».",
            "Le pluriel irrégulier usuel de « un cheval » est « des chevaux ».",
            "« Blanche » est un adjectif féminin singulier qui s'accorde avec le nom féminin « maison ».",
            "En espagnol, le subjonctif apparaît fréquemment dans des propositions qui expriment souhait, doute ou émotion.",
            "Le latin classique distingue généralement six cas : nominatif, vocatif, accusatif, génitif, datif et ablatif."
        ],
        cinema: [
            "Le réalisateur dirige la mise en scène et coordonne les choix artistiques du tournage, en collaboration avec les équipes du film.",
            "« Toy Story », sorti en 1995, est le premier long-métrage entièrement réalisé en animation par ordinateur par Pixar.",
            "George Lucas a créé la saga « Star Wars » et réalisé le premier film sorti en 1977.",
            "Le film « Casablanca » se déroule principalement dans la ville marocaine de Casablanca, même si la plupart des scènes furent tournées en studio.",
            "« Le Chanteur de jazz » (1927) est souvent décrit comme le premier long-métrage parlant à grand succès; il mêle dialogues parlés et séquences musicales.",
            "Le Festival de Cannes se déroule dans la ville de Cannes, sur la Côte d'Azur."
        ],
        logic: [
            "La suite double chaque terme : 2, 4, 8, 16, puis 32.",
            "La question demande combien de pommes tu as prises : tu en as donc deux, même si le panier en contenait trois.",
            "Dans la géométrie euclidienne, la somme des trois angles intérieurs d'un triangle vaut 180°.",
            "La règle donnée consiste à doubler le terme précédent : 24 × 2 = 48.",
            "Tout Zorb est bleu et aucun objet bleu n'est carré; il s'ensuit qu'aucun Zorb ne peut être carré.",
            "À 3 h 15, la grande aiguille est à 90° et la petite à 97,5°; l'écart minimal est donc 7,5°."
        ]
    };

    const additionalQuestionExplanations = {
        culture: [
            "Le yen est la monnaie officielle du Japon; son code international est JPY.",
            "Un hexagone est un polygone à six côtés; le préfixe grec « hexa- » signifie six.",
            "La baleine bleue est le plus grand animal vivant connu, et non seulement le plus grand mammifère.",
            "Lisbonne est la capitale du Portugal et se trouve à l'embouchure du Tage.",
            "Le mercure est un métal liquide aux températures ambiantes habituelles; il se solidifie vers −39 °C.",
            "Au basketball, chaque équipe aligne cinq joueurs sur le terrain à la fois selon les règles usuelles."
        ],
        mathematics: [
            "15 % correspond à 0,15; 0,15 × 80 donne 12.",
            "Le périmètre d'un carré est quatre fois la longueur de son côté : 4 × 7 = 28 cm.",
            "En divisant le numérateur et le dénominateur de 18/24 par 6, on obtient 3/4.",
            "La moyenne arithmétique est la somme divisée par le nombre de valeurs : (4 + 8 + 12) / 3 = 8.",
            "La puissance 2⁵ signifie 2 × 2 × 2 × 2 × 2, soit 32.",
            "Une baisse de 20 % sur 50 € vaut 10 €; le prix après réduction est donc 40 €."
        ],
        computer: [
            "Un SSD est un stockage non volatil : il conserve les fichiers sans alimentation électrique.",
            "USB signifie « Universal Serial Bus », une norme qui relie des périphériques et transporte des données et de l'alimentation.",
            "SMTP, « Simple Mail Transfer Protocol », est le protocole couramment utilisé pour envoyer des courriels.",
            "La RAM conserve temporairement les données et instructions nécessaires aux programmes en cours; son contenu est généralement perdu à l'arrêt.",
            "Le système binaire représente les nombres avec deux chiffres, 0 et 1.",
            "Une sauvegarde est une copie séparée des données qui permet de les récupérer après une perte ou une panne."
        ],
        programming: [
            "En JavaScript, `const` empêche de réassigner la variable; si elle contient un objet, ses propriétés peuvent toutefois rester modifiables.",
            "`JSON.parse()` lit une chaîne au format JSON et la convertit en valeur JavaScript, par exemple un objet ou un tableau.",
            "`return` termine l'exécution de la fonction et transmet sa valeur de retour à l'appelant.",
            "Un commit Git enregistre un instantané des changements suivis dans l'historique du dépôt.",
            "Un dictionnaire associe des clés à des valeurs; en JavaScript, les objets et `Map` servent couramment à ce type d'association.",
            "`Array.map()` applique une fonction à chaque élément et renvoie un nouveau tableau des résultats."
        ],
        science: [
            "La gravitation attire les corps ayant une masse; l'attraction du Soleil contribue à maintenir les planètes sur leurs orbites.",
            "La vaporisation désigne le passage de l'état liquide à l'état gazeux, par évaporation ou ébullition.",
            "Les reins filtrent le sang, régulent notamment l'eau et les sels, et produisent l'urine.",
            "La fréquence compte les répétitions d'un phénomène par seconde; son unité SI est le hertz (Hz).",
            "Saturne possède le système d'anneaux le plus visible, composé surtout de particules de glace et de roche.",
            "Le noyau est la région centrale de l'atome; il contient les protons et, sauf pour l'hydrogène-1, des neutrons."
        ],
        physics: [
            "Dans le vide, la lumière se déplace à environ 299 792 km/s, arrondis à 300 000 km/s.",
            "Le son est une vibration mécanique et nécessite un milieu matériel; il ne se propage donc pas dans le vide.",
            "Le watt (W) mesure la puissance, c'est-à-dire le débit de transfert ou de conversion d'énergie.",
            "L'énergie cinétique vaut ½mv²; doubler la vitesse multiplie v², donc cette énergie, par quatre.",
            "Une lentille divergente corrige généralement la myopie en faisant diverger les rayons avant leur entrée dans l'œil.",
            "Le joule (J) est l'unité SI de l'énergie; le watt mesure plutôt une énergie par unité de temps."
        ],
        chemistry: [
            "Une molécule de dioxyde de carbone contient un atome de carbone et deux atomes d'oxygène : CO₂.",
            "Dans la définition usuelle en solution aqueuse, un pH inférieur à 7 indique une solution acide.",
            "Les ions carbonate réagissent avec les acides en produisant notamment du dioxyde de carbone, reconnaissable à son effervescence.",
            "Au est le symbole de l'or, issu du nom latin « aurum ».",
            "Le proton se trouve dans le noyau et porte une charge électrique positive; le neutron est neutre.",
            "La sublimation est le passage direct de l'état solide à l'état gazeux, sans étape liquide."
        ],
        biology: [
            "La plupart des cellules somatiques humaines possèdent 46 chromosomes, organisés en 23 paires; les gamètes en ont 23.",
            "Les veines ramènent généralement le sang vers le cœur; les veines pulmonaires font exception à la règle simplifiée de l'oxygénation.",
            "Un herbivore se nourrit principalement de végétaux; le terme décrit un régime alimentaire.",
            "La peau peut fabriquer de la vitamine D sous l'effet des UVB; celle-ci participe notamment au métabolisme du calcium.",
            "Le pancréas sécrète l'insuline, hormone qui aide à réguler la concentration de glucose dans le sang.",
            "Le métabolisme regroupe les réactions chimiques de l'organisme, dont celles qui transforment nutriments et énergie."
        ],
        history: [
            "Auguste, anciennement Octavien, est généralement considéré comme le premier empereur romain; il prend le titre en 27 av. J.-C.",
            "La démocratie athénienne antique permettait à certains citoyens masculins de participer directement; femmes, esclaves et étrangers en étaient exclus.",
            "En 1492, Christophe Colomb atteint les Caraïbes lors d'un voyage pour la couronne espagnole; des peuples autochtones y vivaient déjà.",
            "Le mur de Berlin, symbole de la division de la ville pendant la guerre froide, s'ouvre le 9 novembre 1989.",
            "Cléopâtre VII, dernière souveraine de l'Égypte ptolémaïque, fut liée politiquement à Jules César puis à Marc Antoine.",
            "La Révolution française commence en 1789, notamment avec la réunion des États généraux et les événements de l'été."
        ],
        geography: [
            "Ottawa, située en Ontario près de la frontière du Québec, est la capitale fédérale du Canada.",
            "La Seine traverse Paris; elle se jette dans la Manche près du Havre.",
            "Le Pacifique est le plus vaste océan de la planète, couvrant environ un tiers de sa surface.",
            "La péninsule italienne est souvent décrite comme ayant la forme d'une botte sur une carte.",
            "Le Kilimandjaro se trouve en Tanzanie, en Afrique de l'Est; c'est le plus haut sommet du continent.",
            "Rabat est la capitale du Maroc; Casablanca est sa ville la plus peuplée."
        ],
        astronomy: [
            "Mercure est la planète la plus proche du Soleil; son orbite est à l'intérieur de celle de Vénus.",
            "Un transit astronomique se produit lorsqu'un astre passe devant un autre depuis le point de vue de l'observateur.",
            "Le système solaire se trouve dans la Voie lactée, une galaxie spirale barrée.",
            "Jupiter est la planète la plus massive et la plus grande du système solaire.",
            "Neil Armstrong a posé le pied sur la Lune le 21 juillet 1969, heure UTC, pendant Apollo 11.",
            "Les aurores polaires apparaissent quand des particules chargées du Soleil interagissent avec l'atmosphère près des pôles."
        ],
        literature: [
            "Antoine de Saint-Exupéry a écrit et illustré « Le Petit Prince », publié en 1943.",
            "J. K. Rowling est l'autrice des sept romans de la série « Harry Potter ».",
            "« Le Cid » de Corneille fut publié en 1637 comme tragi-comédie; l'œuvre a ensuite été remaniée et discutée comme tragédie.",
            "George Orwell a publié « 1984 » en 1949; le roman décrit une société totalitaire fictive.",
            "Arthur Rimbaud a écrit le poème « Le Dormeur du val », composé en 1870.",
            "L'antagoniste est le personnage ou la force qui s'oppose aux objectifs du protagoniste."
        ],
        philosophy: [
            "Le stoïcisme enseigne notamment à distinguer ce qui dépend de nous et à travailler sur nos jugements et nos passions.",
            "Aristote a fondé à Athènes l'école philosophique appelée le Lycée, où il enseignait à ses élèves.",
            "René Descartes expose le doute méthodique et le « cogito » dans ses « Méditations métaphysiques ».",
            "La formule « l'homme est un loup pour l'homme » est souvent associée à Thomas Hobbes et à sa conception de l'état de nature.",
            "Karl Marx a écrit « Le Capital », ouvrage de critique de l'économie politique publié à partir de 1867.",
            "La logique étudie les formes d'inférence et les conditions dans lesquelles un raisonnement est valide."
        ],
        economics: [
            "Un budget est équilibré lorsque le total des recettes est égal au total des dépenses pour la période considérée.",
            "Un monopole est une situation où un seul vendeur fournit le marché pertinent, sans concurrence directe équivalente.",
            "À autres conditions égales, une hausse des taux renchérit les emprunts à taux variable ou les nouveaux crédits.",
            "Le commerce international désigne les échanges de biens et de services entre pays.",
            "Diversifier consiste à répartir les placements entre plusieurs actifs afin de ne pas dépendre d'un seul investissement.",
            "Au sens statistique courant, un chômeur est sans emploi, disponible et en recherche active selon la définition retenue."
        ],
        technology: [
            "Un thermomètre mesure la température en utilisant une propriété physique qui varie avec celle-ci.",
            "Dans une éolienne, le générateur convertit la rotation mécanique en énergie électrique par induction électromagnétique.",
            "Le GPS calcule une position à partir de signaux horaires transmis par plusieurs satellites de navigation.",
            "Un microphone transforme les variations de pression sonore en signal électrique.",
            "Une batterie stocke l'énergie sous forme chimique et la convertit en énergie électrique lorsqu'elle alimente un circuit.",
            "Une centrale hydroélectrique exploite l'énergie de l'eau en mouvement ou en chute pour entraîner une turbine."
        ],
        sport: [
            "Le badminton se joue avec un volant, projectile léger dont la jupe ralentit fortement le vol.",
            "Un panier marqué depuis l'extérieur de la ligne des trois points vaut trois points selon les règles usuelles.",
            "Le judo moderne a été fondé au Japon par Jigoro Kano à la fin du XIXe siècle.",
            "Wimbledon se joue traditionnellement sur gazon; c'est l'un des quatre tournois du Grand Chelem.",
            "Michael Phelps a remporté 23 médailles d'or olympiques, record individuel en natation.",
            "Au tennis, « love » signifie zéro dans le décompte des points; son origine étymologique reste discutée."
        ],
        art: [
            "Vincent van Gogh a peint « La Nuit étoilée » en 1889 pendant son séjour à Saint-Rémy-de-Provence.",
            "Le violon est un instrument à cordes frottées; l'archet met les cordes en vibration.",
            "Un piano moderne standard possède généralement 88 touches : 52 blanches et 36 noires.",
            "Claude Monet est une figure majeure de l'impressionnisme; le nom du mouvement vient de son tableau « Impression, soleil levant ».",
            "Le xylophone est un instrument à percussion composé de lames accordées que l'on frappe avec des mailloches.",
            "L'origami est l'art japonais du pliage du papier pour former des figures, généralement sans découpage."
        ],
        languages: [
            "Le portugais est la langue officielle du Brésil; il s'y est développé avec des usages propres au pays.",
            "« Heureuse » est la forme féminine singulière de l'adjectif « heureux ».",
            "En espagnol, « gracias » signifie « merci » et sert à exprimer la gratitude.",
            "Dans « Nous avons terminé », « nous » est le sujet grammatical qui accomplit l'action.",
            "Le japonais utilise notamment hiragana et katakana, deux syllabaires, en plus des kanji.",
            "Le préfixe d'origine latine « bi- » signifie deux, comme dans « bilingue », qui parle deux langues."
        ],
        cinema: [
            "Simba est le lionceau qui devient roi dans le film d'animation Disney « Le Roi lion » (1994).",
            "Le vaisseau de Han Solo s'appelle le Faucon Millenium dans la version française de Star Wars.",
            "Mario est le personnage central de la franchise de jeux vidéo « Super Mario », créée par Nintendo.",
            "James Cameron a réalisé « Titanic », sorti en 1997.",
            "Sherlock Holmes est le détective fictif créé par Arthur Conan Doyle; sa première apparition date de 1887.",
            "« Vice-Versa » (titre original « Inside Out ») met en scène les émotions Joie, Tristesse, Colère, Peur et Dégoût."
        ],
        logic: [
            "Si chaque Lum est un Tar et chaque Tar un Miv, l'inclusion est transitive : tout Lum est donc aussi un Miv.",
            "13 est premier : ses seuls diviseurs positifs sont 1 et 13; il suit 11 parmi les nombres premiers.",
            "En dépassant la personne qui est deuxième, on prend sa place; on se retrouve donc en deuxième position.",
            "De 1 à 100, le chiffre 9 apparaît dix fois à l'unité et dix fois à la dizaine, soit vingt occurrences.",
            "Un cube a six faces; trois cubes séparés ont donc 3 × 6 = 18 faces au total.",
            "Après deux journées, l'escargot monte de 3 m puis redescend de 2 m chaque nuit, atteignant 3 m; le troisième jour, il atteint 5 m et sort avant de glisser."
        ]
    };

    Object.entries(additionalQuestions).forEach(([domain, entries]) => {
        entries.push(...moreQuestions[domain]);
        const explanations = originalQuestionExplanations[domain].concat(
            additionalQuestionExplanations[domain]
        );
        if (!explanations || explanations.length !== entries.length) {
            throw new Error("Nombre d'explications incorrect pour les questions supplémentaires de " + domain + ".");
        }
        additionalQuestionExplanations[domain] = explanations;
    });

    Object.entries(additionalQuestions).forEach(([domain, entries]) => {
        entries.forEach((entry, index) => {
            const difficulty = ["easy", "medium", "hard"][
                Math.min(2, Math.floor(index / (entries.length / 3)))
            ];
            const [text, correctAnswer, ...incorrectAnswers] = entry;
            const explanation = additionalQuestionExplanations[domain][index];
            const answers = [correctAnswer, ...incorrectAnswers];

            questionBank[domain][difficulty].push([
                text,
                answers,
                0,
                [
                    "Indice : mobilise les notions de " + domainNames[domain] + ".",
                    "Repère le concept clé demandé dans l'énoncé.",
                    "La bonne réponse est : " + correctAnswer + "."
                ],
                explanation
            ]);
        });
    });

    Object.entries(questionBank).forEach(([domain, difficulties]) => {
        Object.entries(difficulties).forEach(([difficulty, questions]) => {
            if (questions.some(question =>
                typeof question[4] !== "string" || !question[4].trim()
            )) {
                throw new Error(
                    "Une question n'a pas d'explication factuelle : " +
                    domain + " (" + difficulty + ")."
                );
            }
        });
    });


    // =================================================
    // 4. VARIABLES DU JEU
    // =================================================

    let selectedDifficulty = null;

    let questions = [];
    let currentQuestionIndex = 0;
    let activeLevelRun = null;

    let score = 0;
    let timeLeft = 15;

    let timer = null;
    let hintIndex = 0;

    let answered = false;
    let activeChallenge = null;
    let attemptedPlayers = new Set();
    let buzzedPlayerIndex = null;
    let onlineRoom = null;
    let onlineRoomState = null;
    let onlineRoomUnsubscribe = null;
    let onlineQuestionIndex = -1;
    let selectedOnlineDifficulty = "easy";
    let selectedLevel = 1;
    let currentAccountUid = null;
    let progressSaveQueue = Promise.resolve();
    const questionsPerLevel = 10;
    const plannedLevelCount = 60;
    const difficultyKeys = ["easy", "medium", "hard"];
    const difficultyDurations = { easy: 15, medium: 20, hard: 25 };

    function getQuestionDurationSeconds(difficulty) {
        return difficultyDurations[difficulty] || difficultyDurations.easy;
    }

    function createEmptyProgress() {
        return {
            version: 1,
            matchRewards: {},
            totalWins: 0,
            difficulties: {
                easy: { completedLevels: 0, totalXp: 0, activeRun: null },
                medium: { completedLevels: 0, totalXp: 0, activeRun: null },
                hard: { completedLevels: 0, totalXp: 0, activeRun: null }
            }
        };
    }

    function normalizeProgress(value) {
        const progress = createEmptyProgress();
        if (!value || typeof value !== "object" || !value.difficulties) {
            return progress;
        }

        progress.totalWins = Math.max(
            0,
            Number.isSafeInteger(value.totalWins) ? value.totalWins : 0
        );
        if (value.matchRewards && typeof value.matchRewards === "object") {
            Object.entries(value.matchRewards).forEach(([roomCode, amount]) => {
                if (/^[A-Z0-9]{8}$/.test(roomCode) &&
                    [300, 650, 1000].includes(amount)) {
                    progress.matchRewards[roomCode] = amount;
                }
            });
        }

        difficultyKeys.forEach(difficulty => {
            const saved = value.difficulties[difficulty];
            if (!saved || typeof saved !== "object") {
                return;
            }

            const availableLevels = getAvailableLevelCount(difficulty);
            progress.difficulties[difficulty].completedLevels = Math.min(
                availableLevels,
                Math.max(0, Number.isInteger(saved.completedLevels) ? saved.completedLevels : 0)
            );
            progress.difficulties[difficulty].totalXp =
                Math.max(0, Number.isFinite(saved.totalXp) ? saved.totalXp : 0);

            const run = saved.activeRun;
            if (
                run &&
                run.difficulty === difficulty &&
                Number.isInteger(run.level) &&
                run.level > 0 &&
                run.level <= availableLevels &&
                Array.isArray(run.questions) &&
                run.questions.length === questionsPerLevel &&
                Number.isInteger(run.questionIndex) &&
                run.questionIndex >= 0 &&
                run.questionIndex < questionsPerLevel &&
                Number.isFinite(run.score)
            ) {
                progress.difficulties[difficulty].activeRun = {
                    difficulty,
                    level: run.level,
                    questions: run.questions,
                    questionIndex: run.questionIndex,
                    score: Math.max(0, run.score),
                    answered: Boolean(run.answered),
                    feedback: typeof run.feedback === "string" ? run.feedback : "",
                    answerIndex: Number.isInteger(run.answerIndex) ? run.answerIndex : null,
                    answerWasCorrect: Boolean(run.answerWasCorrect)
                };
            }
        });

        return progress;
    }

    function progressStorageKey(uid = currentAccountUid) {
        if (uid) {
            return "nexiqverse.quiz-progress.v1." + uid;
        }
        const profileKey = playerProfile && playerProfile.name
            ? encodeURIComponent(playerProfile.name.trim().toLowerCase())
            : "guest";
        return "nexiqverse.quiz-progress.v1.profile." + profileKey;
    }

    function loadStoredProgress(uid = currentAccountUid) {
        try {
            const saved = localStorage.getItem(progressStorageKey(uid));
            return saved ? normalizeProgress(JSON.parse(saved)) : createEmptyProgress();
        } catch (error) {
            setAccountStatus(
                "La progression locale n’a pas pu être lue : " + error.message,
                true
            );
            return createEmptyProgress();
        }
    }

    let playerProgress = loadStoredProgress(null);

    function setAccountStatus(message, isError = false) {
        if (!accountStatus) {
            return;
        }
        accountStatus.textContent = message;
        accountStatus.style.color = isError ? "#f87171" : "";
    }

    function isValidProfilePhoto(photo) {
        return typeof photo === "string" &&
            photo.length <= 1000000 &&
            /^data:image\/(?:jpeg|png|webp);base64,/.test(photo);
    }

    function renderAvatar(elementId, profile) {
        const element = document.getElementById(elementId);
        element.textContent = "";
        if (isValidProfilePhoto(profile.photo)) {
            const image = document.createElement("img");
            image.src = profile.photo;
            image.alt = "Photo de " + profile.name;
            element.appendChild(image);
        } else {
            element.textContent = profile.avatar;
        }
    }

    function renderProfilePhotoPreview(photo, avatar) {
        const hasPhoto = isValidProfilePhoto(photo);
        profilePhotoPreview.hidden = !hasPhoto;
        profilePhotoFallback.hidden = hasPhoto;
        profilePhotoFallback.textContent = avatar;
        if (hasPhoto) {
            profilePhotoPreview.src = photo;
        } else {
            profilePhotoPreview.removeAttribute("src");
        }
        removeProfilePhotoButton.hidden = !hasPhoto;
    }

    function resizeProfilePhoto(file) {
        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
            return Promise.reject(
                new Error("Choisis une image JPG, PNG ou WEBP.")
            );
        }
        if (file.size > 10 * 1024 * 1024) {
            return Promise.reject(
                new Error("La photo doit faire moins de 10 Mo avant redimensionnement.")
            );
        }

        const imageUrl = URL.createObjectURL(file);
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => {
                try {
                    const scale = Math.min(1, 512 / Math.max(image.width, image.height));
                    const canvas = document.createElement("canvas");
                    canvas.width = Math.max(1, Math.round(image.width * scale));
                    canvas.height = Math.max(1, Math.round(image.height * scale));
                    const context = canvas.getContext("2d");
                    if (!context) {
                        throw new Error("Impossible de préparer cette image.");
                    }
                    context.drawImage(image, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL("image/jpeg", 0.82));
                } catch (error) {
                    reject(new Error("La photo n’a pas pu être traitée : " + error.message));
                } finally {
                    URL.revokeObjectURL(imageUrl);
                }
            };
            image.onerror = () => {
                URL.revokeObjectURL(imageUrl);
                reject(new Error("Impossible d’ouvrir ce fichier image."));
            };
            image.src = imageUrl;
        });
    }

    function applyPlayerProfile(profile) {
        playerProfile = profile;
        document.getElementById("hero-player-name").textContent = profile.name;
        document.getElementById("ranking-player-name").textContent = profile.name;
        document.getElementById("profile-player-name").textContent = profile.name;
        document.getElementById("profile-player-handle").textContent =
            "@" + profile.name.replace(/\s+/g, "_");
        renderAvatar("hero-player-avatar", profile);
        renderAvatar("ranking-player-avatar", profile);
        renderAvatar("profile-player-avatar", profile);
        document.getElementById("ranking-list").setAttribute(
            "aria-label",
            "Classement de " + profile.name
        );
        multiplayerPlayerName.value = profile.name;
        updatePlayerScoreDisplay();
    }

    function getPlayerTotalXp() {
        return difficultyKeys.reduce((total, difficulty) => {
            const progress = playerProgress.difficulties[difficulty];
            return total + progress.totalXp +
                (progress.activeRun ? progress.activeRun.score : 0);
        }, 0);
    }

    function renderBuzzerButtons(names) {
        const existingNames = Array.from(buzzerButtonContainer.children).map(button =>
            button.querySelector("span").textContent
        );
        if (existingNames.length !== names.length ||
            names.some((name, index) => name !== existingNames[index])) {
            buzzerButtonContainer.replaceChildren();
            names.forEach((name, index) => {
                const button = document.createElement("button");
                button.className = "buzzer-button";
                button.dataset.player = String(index);
                const icon = document.createElement("i");
                icon.className = "fas fa-bell";
                icon.setAttribute("aria-hidden", "true");
                const label = document.createElement("span");
                label.textContent = name;
                const caption = document.createElement("small");
                caption.textContent = "BUZZER";
                button.append(icon, label, caption);
                buzzerButtonContainer.append(button);
            });
        }
        buzzerButtons = Array.from(
            buzzerButtonContainer.querySelectorAll(".buzzer-button")
        );
    }

    function updatePlayerScoreDisplay() {
        const totalXp = getPlayerTotalXp();
        const playerLevel = Math.floor(totalXp / 1000);
        const xpIntoLevel = totalXp % 1000;
        const formattedXp = totalXp.toLocaleString("fr-FR");
        heroPlayerLevel.textContent = "Niveau " + playerLevel;
        profilePlayerLevel.textContent = "Niveau " + playerLevel;
        heroPlayerXp.textContent = totalXp + " XP";
        rankingPlayerXp.textContent = formattedXp;
        profilePlayerXp.textContent = totalXp + " XP";
        profilePlayerPoints.textContent = formattedXp;
        profilePlayerWins.textContent = playerProgress.totalWins;
        xpTracks.forEach(track => {
            const fill = track.querySelector("span");
            const progress = playerLevel === 0 && totalXp === 0
                ? 0
                : xpIntoLevel / 10;
            fill.style.width = progress + "%";
            track.setAttribute("aria-valuenow", String(Math.round(progress)));
            track.setAttribute(
                "aria-valuetext",
                xpIntoLevel + " XP sur 1000 pour le niveau suivant"
            );
        });
    }

    function deleteCurrentProfile() {
        if (!playerProfile || !confirm("Supprimer définitivement le profil « " +
            playerProfile.name + " » ?")) {
            return;
        }

        const profileKey = "nexiqverse.quiz-progress.v1.profile." +
            encodeURIComponent(playerProfile.name.trim().toLowerCase());
        localStorage.removeItem(profileKey);
        localStorage.removeItem("nexiqverse.player-profile.v1");

        playerProfile = null;
        playerProgress = createEmptyProgress();
        document.getElementById("hero-player-name").textContent = "Joueur";
        document.getElementById("ranking-player-name").textContent = "Joueur";
        document.getElementById("profile-player-name").textContent = "Joueur";
        document.getElementById("profile-player-handle").textContent = "Nom à définir";
        document.getElementById("profile-player-level").textContent = "Niveau 0";
        document.getElementById("profile-player-xp").textContent = "0 XP";
        document.getElementById("profile-player-points").textContent = "0";
        document.getElementById("profile-player-wins").textContent = "0";
        updateDifficultyProgress();
        openProfileSetup();
        profileSetupStatus.textContent = "Profil supprimé.";
    }

    function openProfileSetup() {
        profileSetupTitle.textContent = playerProfile
            ? "MODIFIE TON PROFIL JOUEUR"
            : "CRÉE TON PROFIL JOUEUR";
        profileDisplayName.value = playerProfile ? playerProfile.name : "";
        profileAvatarChoice.value = playerProfile ? playerProfile.avatar : "🐺";
        profilePhotoUpload.value = "";
        pendingProfilePhoto = null;
        renderProfilePhotoPreview(
            playerProfile ? playerProfile.photo : "",
            profileAvatarChoice.value
        );
        profileSetupStatus.textContent = "";
        profileSetupOverlay.hidden = false;
        profileDisplayName.focus();
    }

    function getDifficultyQuestionPool(difficulty) {
        return Object.values(questionBank)
            .flatMap(levels => levels[difficulty] || []);
    }

    function getAvailableLevelCount(difficulty) {
        return Math.min(
            plannedLevelCount,
            Math.floor(getDifficultyQuestionPool(difficulty).length / questionsPerLevel)
        );
    }

    function updateDifficultyProgress() {
        difficultyProgressLabels.forEach(label => {
            const difficulty = label.dataset.progressFor;
            const saved = playerProgress.difficulties[difficulty];
            const available = getAvailableLevelCount(difficulty);
            const nextLevel = Math.min(saved.completedLevels + 1, available);
            label.textContent = saved.completedLevels >= available
                ? available + " niveaux terminés · " + saved.totalXp + " XP"
                : "Niveau " + nextLevel + " / " + available +
                    " · " + saved.totalXp + " XP";
        });

        const availableCounts = difficultyKeys.map(getAvailableLevelCount);
        const minimumAvailable = Math.min(...availableCounts);
        levelAvailabilityNote.textContent =
            minimumAvailable + " niveaux jouables par difficulté pour l’instant " +
            "(" + questionsPerLevel + " questions chacun). " +
            plannedLevelCount + " niveaux sont prévus.";
    }

    function setAccountProgressReady(ready) {
        difficultyButtons.forEach(button => {
            button.disabled = !ready;
        });
    }

    function persistProgress() {
        const snapshot = JSON.parse(JSON.stringify(playerProgress));
        try {
            localStorage.setItem(progressStorageKey(), JSON.stringify(snapshot));
        } catch (error) {
            setAccountStatus(
                "La progression n’a pas pu être sauvegardée sur cet appareil : " +
                    error.message,
                true
            );
        }

        updateDifficultyProgress();
        updatePlayerScoreDisplay();
        if (!currentAccountUid || !window.GrandquizMultiplayer.isConfigured()) {
            return;
        }

        const uid = currentAccountUid;
        progressSaveQueue = progressSaveQueue
            .then(() => window.GrandquizMultiplayer.saveAccountProgress(uid, snapshot))
            .then(() => setAccountStatus("Progression synchronisée avec ton compte."))
            .catch(error => {
                setAccountStatus(
                    "Synchronisation avec le compte impossible : " + error.message,
                    true
                );
            });
    }

    function initializeAccountControls() {
        const firebase = window.GrandquizMultiplayer;
        if (!firebase || !firebase.isConfigured()) {
            setAccountProgressReady(true);
            signInButton.disabled = true;
            createAccountButton.disabled = true;
            signOutButton.hidden = true;
            setAccountStatus(
                "Progression enregistrée sur cet appareil. Le compte en ligne est indisponible pour le moment."
            );
            updateDifficultyProgress();
            return;
        }

        setAccountProgressReady(false);
        try {
            firebase.observeAccount(async user => {
            if (!user || user.isAnonymous) {
                currentAccountUid = null;
                playerProgress = loadStoredProgress(null);
                accountPassword.value = "";
                signOutButton.hidden = true;
                signInButton.hidden = false;
                createAccountButton.hidden = false;
                setAccountStatus("Mode invité : progression sauvegardée sur cet appareil.");
                updateDifficultyProgress();
                setAccountProgressReady(true);
                return;
            }

            currentAccountUid = user.uid;
            setAccountProgressReady(false);
            accountEmail.value = user.email || "";
            accountPassword.value = "";
            signInButton.hidden = true;
            createAccountButton.hidden = true;
            signOutButton.hidden = false;

            try {
                const saved = await firebase.getAccountProgress(user.uid);
                const accountCache = localStorage.getItem(progressStorageKey(user.uid));
                const guestCache = localStorage.getItem(progressStorageKey(null));
                playerProgress = saved
                    ? normalizeProgress(saved)
                    : accountCache
                        ? loadStoredProgress(user.uid)
                        : loadStoredProgress(null);
                setAccountStatus(
                    saved
                        ? "Compte connecté. Progression récupérée."
                        : guestCache
                            ? "Compte connecté. Progression locale transférée vers ce compte."
                            : "Compte connecté. Une nouvelle progression va être créée."
                );
                persistProgress();
            } catch (error) {
                setAccountStatus(
                    "Impossible de charger la progression du compte : " +
                        error.message,
                    true
                );
            } finally {
                setAccountProgressReady(true);
            }
            updateDifficultyProgress();
            }, error => {
                setAccountStatus("Erreur d’authentification : " + error.message, true);
                setAccountProgressReady(true);
            });
        } catch (error) {
            setAccountStatus("Authentification indisponible : " + error.message, true);
            setAccountProgressReady(true);
        }

        createAccountButton.addEventListener("click", async () => {
            const email = accountEmail.value.trim();
            const password = accountPassword.value;
            if (!email || password.length < 6) {
                setAccountStatus(
                    "Entre une adresse e-mail et un mot de passe d’au moins 6 caractères.",
                    true
                );
                return;
            }

            createAccountButton.disabled = true;
            try {
                await firebase.createAccount(email, password);
                setAccountStatus("Compte créé. Synchronisation de la progression…");
            } catch (error) {
                setAccountStatus("Création du compte impossible : " + error.message, true);
            } finally {
                createAccountButton.disabled = false;
            }
        });

        signInButton.addEventListener("click", async () => {
            const email = accountEmail.value.trim();
            const password = accountPassword.value;
            if (!email || !password) {
                setAccountStatus("Entre ton adresse e-mail et ton mot de passe.", true);
                return;
            }

            signInButton.disabled = true;
            try {
                await firebase.signInAccount(email, password);
                setAccountStatus("Connexion réussie. Récupération de la progression…");
            } catch (error) {
                setAccountStatus("Connexion impossible : " + error.message, true);
            } finally {
                signInButton.disabled = false;
            }
        });

        signOutButton.addEventListener("click", async () => {
            signOutButton.disabled = true;
            try {
                await firebase.signOutAccount();
                setAccountStatus("Déconnecté. La progression locale reste disponible.");
            } catch (error) {
                setAccountStatus("Déconnexion impossible : " + error.message, true);
            } finally {
                signOutButton.disabled = false;
            }
        });

        updateDifficultyProgress();
    }

    initializeAccountControls();


    // =================================================
    // 5. FONCTIONS DE NAVIGATION
    // =================================================

    function goToSection(sectionId) {

        const section = document.getElementById(sectionId);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }


    function showOnlyQuizScreen(screenToShow) {

        const screens = [
            difficultyScreen,
            challengeSetup,
            questionScreen,
            resultScreen
        ];

        screens.forEach(screen => {
            if (screen) {
                screen.hidden = true;
            }
        });

        if (screenToShow) {
            screenToShow.hidden = false;
        }
    }


    function stopTimer() {

        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }

    }

    function closeOnlineRoom() {
        stopTimer();
        if (onlineRoomUnsubscribe) {
            onlineRoomUnsubscribe();
            onlineRoomUnsubscribe = null;
        }
        onlineRoom = null;
        onlineRoomState = null;
        onlineQuestionIndex = -1;
    }

    function showMultiplayerError(error) {
        multiplayerError.textContent =
            error && error.message
                ? error.message
                : "La connexion multijoueur a échoué. Vérifie ta connexion et réessaie.";
        multiplayerError.hidden = false;
    }

    const onlineDifficultyLabels = {
        easy: "facile",
        medium: "moyen",
        hard: "difficile"
    };

    function selectOnlineDifficulty(difficulty, disabled = false) {
        selectedOnlineDifficulty = difficulty;
        onlineDifficultyButtons.forEach(button => {
            const isSelected = button.dataset.difficulty === difficulty;
            button.classList.toggle("selected", isSelected);
            button.setAttribute("aria-pressed", String(isSelected));
            button.disabled = disabled;
        });
        onlineDifficultyStatus.textContent =
            "Difficulté du niveau : " +
            (onlineDifficultyLabels[difficulty] || "facile") + ".";
    }

    function updateOnlinePlayers(state) {
        const order = state.playerOrder || [];
        const players = state.players || {};
        const isTeamChallenge = activeChallenge.mode !== "duel";
        const teamCount = isTeamChallenge
            ? Math.max(2, Math.min(4, Number(state.teamCount) || 2))
            : 2;
        const getTeamIndex = uid => {
            const player = players[uid];
            return player && Number.isInteger(player.team) &&
                player.team >= 0 && player.team < teamCount
                ? player.team
                : Math.max(0, order.indexOf(uid)) % teamCount;
        };
        if (isTeamChallenge) {
            const teamMembers = Array.from({ length: teamCount }, (_, team) =>
                order
                    .filter(uid => getTeamIndex(uid) === team)
                    .map(uid => players[uid].name || "Joueur")
            );
            activeChallenge.playerNames = teamMembers.map((members, index) =>
                "Équipe " + (index + 1) +
                (members.length ? " (" + members.join(", ") + ")" : "")
            );
            activeChallenge.scores = Array.from({ length: teamCount }, (_, team) =>
                Number.isFinite(state.teamScores && state.teamScores[team])
                    ? state.teamScores[team]
                    : order
                        .filter(uid => getTeamIndex(uid) === team)
                        .reduce((total, uid) => total + (players[uid].score || 0), 0)
            );
        } else {
            activeChallenge.playerNames = order.map(uid => players[uid].name || "Joueur");
            activeChallenge.scores = order.map(uid => players[uid].score || 0);
        }
        activeChallenge.currentLevel = (state.levelIndex || 0) + 1;
        activeChallenge.levelCount = state.levelCount || 3;
        activeChallenge.selectedDifficulty =
            state.selectedDifficulty || activeChallenge.selectedDifficulty;
        activeChallenge.usedQuestions = state.usedQuestions || [];
        renderBuzzerButtons(activeChallenge.playerNames);
        quizScore.textContent = activeChallenge.scores.join(" – ");
    }

    function renderOnlineQuestion(state) {
        if (!onlineRoom || !activeChallenge) {
            return;
        }

        const order = state.playerOrder || [];
        const attempts = state.attempts || [];
        const players = state.players || {};
        const teamCount = Math.max(2, Math.min(4, Number(state.teamCount) || 2));
        const getTeamIndex = uid => {
            const player = players[uid];
            return player && Number.isInteger(player.team) &&
                player.team >= 0 && player.team < teamCount
                ? player.team
                : Math.max(0, order.indexOf(uid)) % teamCount;
        };
        const isTeamChallenge = activeChallenge.mode !== "duel";
        const localPlayerIndex = isTeamChallenge
            ? getTeamIndex(onlineRoom.uid)
            : order.indexOf(onlineRoom.uid);
        const questionStatus = state.questionStatus;
        const buzzedIndex = state.buzzedUid
            ? (isTeamChallenge
                ? getTeamIndex(state.buzzedUid)
                : order.indexOf(state.buzzedUid))
            : -1;

        attemptedPlayers = new Set(
            attempts.map(uid => isTeamChallenge
                ? getTeamIndex(uid)
                : order.indexOf(uid)
            ).filter(index => index >= 0)
        );
        buzzedPlayerIndex = buzzedIndex >= 0 ? buzzedIndex : null;
        buzzerButtons.forEach((button, index) => {
            button.disabled =
                questionStatus !== "open" ||
                index !== localPlayerIndex ||
                attemptedPlayers.has(index);
        });

        if (questionStatus === "answering") {
            const isMyAnswer = state.buzzedUid === onlineRoom.uid;
            buzzerAnswerForm.hidden = !isMyAnswer;
            buzzerStatus.textContent = isMyAnswer
                ? "Tu as la main ! Écris ta réponse avant la fin du chrono."
                : activeChallenge.playerNames[buzzedIndex] + " est en train de répondre.";
            return;
        }

        buzzerAnswerForm.hidden = true;
        if (questionStatus === "resolved") {
            answered = true;
            stopTimer();
            buzzerStatus.textContent = state.resultMessage || "Question terminée.";
            const question = questions[currentQuestionIndex];
            feedback.textContent = getQuestionAnswerFeedback(
                question,
                Boolean(state.resultMessage && state.resultMessage.startsWith("Bonne réponse"))
            );
            feedback.style.color = "#ffd700";
            finishQuestion();
            nextQuestionButton.disabled = onlineRoom.uid !== state.hostUid;
            if (onlineRoom.uid !== state.hostUid) {
                nextQuestionButton.textContent = "EN ATTENTE DE L’HÔTE";
            }
            return;
        }

        buzzerStatus.textContent =
            state.resultMessage ||
            "Appuie sur ton buzzer dès que tu connais la réponse.";
        if (state.resultMessage) {
            const question = questions[currentQuestionIndex];
            feedback.textContent = state.resultMessage.indexOf("incorrecte") !== -1
                ? state.resultMessage + " " + getQuestionAnswerFeedback(question, false)
                : state.resultMessage;
            feedback.style.color = "#f59e0b";
        }
    }

    function handleOnlineRoomChange(state) {
        if (!onlineRoom || !activeChallenge) {
            return;
        }

        onlineRoomState = state;
        if (activeChallenge.mode !== state.mode) {
            activeChallenge.mode = state.mode;
            const modeTitles = {
                duel: "DUEL EN LIGNE",
                competition: "COMPÉTITION EN LIGNE",
                tournament: "TOURNOI EN LIGNE"
            };
            const title = modeTitles[state.mode] || "PARTIE EN LIGNE";
            activeChallenge.title = title;
            quizSectionHeading.textContent = title;
            challengeSetupTitle.textContent = title;
        }
        updateOnlinePlayers(state);

        if (state.status === "waiting") {
            challengeSetup.hidden = false;
            roomConnectControls.hidden = true;
            roomLobby.hidden = false;
            levelProgression.hidden = true;
            roomCodeDisplay.textContent = onlineRoom.code;
            const playerCount = (state.playerOrder || []).length;
            const isDuel = activeChallenge.mode === "duel";
            const minimumPlayers = isDuel ? 2 : 4;
            const players = state.players || {};
            const playerOrder = state.playerOrder || [];
            const teamCount = Math.max(2, Math.min(4, Number(state.teamCount) || 2));
            const playersMessage = isDuel
                ? playerCount + " / 2 joueurs"
                : playerCount + " joueur(s) · équipes de 2 à 4 joueurs" +
                    (activeChallenge.mode === "tournament"
                        ? " · 2 à 4 équipes"
                        : " · 2 équipes");
            roomTeamRoster.hidden = isDuel;
            if (!isDuel) {
                const teamNames = Array.from({ length: teamCount }, (_, team) => {
                    const names = playerOrder
                        .filter((uid, index) => {
                            const assignedTeam = players[uid] &&
                                Number.isInteger(players[uid].team)
                                ? players[uid].team
                                : index % teamCount;
                            return assignedTeam === team;
                        })
                        .map(uid => players[uid].name || "Joueur");
                    return "Équipe " + (team + 1) + " : " +
                        (names.length ? names.join(", ") : "en attente");
                });
                roomTeamRoster.textContent = teamNames.join(" · ");
            }
            const counts = Array.from({ length: teamCount }, (_, team) =>
                playerOrder.filter((uid, index) => {
                    const assignedTeam = players[uid] &&
                        Number.isInteger(players[uid].team)
                        ? players[uid].team
                        : index % teamCount;
                    return assignedTeam === team;
                }).length
            );
            const validTeamSizes = !isDuel && counts.every(count => count >= 2 && count <= 4);
            roomLobbyStatus.textContent = playerCount < minimumPlayers
                ? playersMessage + " — en attente d’autres joueurs…"
                : isDuel || validTeamSizes
                    ? playersMessage + " — l’hôte peut lancer la partie."
                    : playersMessage + " — il faut au moins 2 joueurs dans chaque équipe.";
            selectOnlineDifficulty(
                state.selectedDifficulty || "easy",
                onlineRoom.uid !== state.hostUid
            );
            startOnlineGameButton.hidden =
                onlineRoom.uid !== state.hostUid ||
                (isDuel
                    ? playerCount !== 2
                    : !validTeamSizes || playerCount < minimumPlayers);
            return;
        }

        if (state.status === "levelComplete") {
            showOnlyQuizScreen(challengeSetup);
            challengeSetupTitle.textContent =
                "NIVEAU " + (state.levelIndex + 2) + " À PRÉPARER";
            roomConnectControls.hidden = true;
            roomLobby.hidden = true;
            levelProgression.hidden = false;
            const isHost = onlineRoom.uid === state.hostUid;
            selectOnlineDifficulty(
                state.nextDifficulty || state.selectedDifficulty || "easy",
                !isHost
            );
            levelProgressionStatus.textContent = isHost
                ? "Niveau " + (state.levelIndex + 1) +
                    " terminé ! Choisis la difficulté du niveau " +
                    (state.levelIndex + 2) + "."
                : "Niveau " + (state.levelIndex + 1) +
                    " terminé. L’hôte choisit la difficulté du niveau suivant.";
            startNextLevelButton.hidden = !isHost;
            return;
        }

        if (state.status === "playing") {
            challengeSetup.hidden = true;
            levelProgression.hidden = true;
            challengeModeBanner.hidden = false;
            challengeModeBanner.textContent =
                "Niveau " + activeChallenge.currentLevel + " / " +
                activeChallenge.levelCount + " · Difficulté " +
                (onlineDifficultyLabels[state.selectedDifficulty] || "facile") +
                " · questions de toutes les catégories.";
            questions = state.questions || questions;
            if (onlineQuestionIndex !== state.questionIndex) {
                onlineQuestionIndex = state.questionIndex;
                currentQuestionIndex = state.questionIndex;
                showOnlyQuizScreen(questionScreen);
                displayQuestion();
            }
            renderOnlineQuestion(state);
            return;
        }

        if (state.status === "finished" && resultScreen.hidden) {
            answered = true;
            endQuiz();
        }
    }

    function watchOnlineRoom(room) {
        onlineRoom = room;
        onlineRoomUnsubscribe = window.GrandquizMultiplayer.listen(
            room.code,
            handleOnlineRoomChange,
            showMultiplayerError
        );
    }


    // =================================================
    // 6. OUVRIR QUIZVERSE
    // =================================================

    function openQuizverse() {

        closeOnlineRoom();
        activeChallenge = null;
        challengeModeBanner.hidden = true;
        challengeResultSummary.hidden = true;
        challengeSetup.hidden = true;
        buzzerPanel.hidden = true;
        levelResumePanel.hidden = true;
        levelResultSummary.hidden = true;
        quizSectionHeading.textContent = "QUIZVERSE";
        quizResultTitle.textContent = "QUIZ TERMINÉ !";

        const quizSection = document.getElementById("quizverse-game");

        quizSection.hidden = false;

        showOnlyQuizScreen(difficultyScreen);

        goToSection("quizverse-game");

        resetGame();
    }


    if (quizButton) {
        quizButton.addEventListener("click", openQuizverse);
    }


    // =================================================
    // 7. CHOISIR LA DIFFICULTÉ
    // =================================================

    difficultyButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedDifficulty = button.dataset.difficulty;

            showLevelResumeOptions();

        });

    });

    function showLevelResumeOptions() {
        const saved = playerProgress.difficulties[selectedDifficulty];
        const availableLevels = getAvailableLevelCount(selectedDifficulty);
        if (availableLevels === 0) {
            levelResumePanel.hidden = false;
            levelResumeStatus.textContent =
                "Aucun niveau complet n’est disponible pour cette difficulté.";
            continueLevelButton.disabled = true;
            return;
        }

        const activeRun = saved.activeRun;
        const nextLevel = saved.completedLevels + 1;
        levelResumePanel.hidden = Boolean(
            !activeRun && saved.completedLevels === 0
        );

        if (levelResumePanel.hidden) {
            startQuiz(null, 1);
            return;
        }

        if (activeRun) {
            levelResumeStatus.textContent =
                "Partie en cours : niveau " + activeRun.level + " / " +
                availableLevels + ", question " +
                (activeRun.questionIndex + 1) + " / " + questionsPerLevel +
                ", " + activeRun.score + " XP gagnés dans ce niveau.";
            continueLevelButton.textContent = "CONTINUER LA PARTIE";
            continueLevelButton.disabled = false;
        } else if (nextLevel <= availableLevels) {
            levelResumeStatus.textContent =
                "Tu as terminé " + saved.completedLevels + " niveau(x). " +
                "Continuer au niveau " + nextLevel + " avec " +
                saved.totalXp + " XP cumulés ?";
            continueLevelButton.textContent = "CONTINUER AU NIVEAU " + nextLevel;
            continueLevelButton.disabled = false;
        } else {
            levelResumeStatus.textContent =
                "Tu as terminé les " + availableLevels +
                " niveaux actuellement disponibles (" + saved.totalXp +
                " XP). Les autres niveaux ne sont pas encore remplis de questions.";
            continueLevelButton.textContent = "TOUS LES NIVEAUX DISPONIBLES SONT TERMINÉS";
            continueLevelButton.disabled = true;
        }

        restartProgressionButton.textContent = "RECOMMENCER AU NIVEAU 1";
    }

    continueLevelButton.addEventListener("click", () => {
        const saved = playerProgress.difficulties[selectedDifficulty];
        const activeRun = saved.activeRun;
        levelResumePanel.hidden = true;
        if (activeRun) {
            startQuiz(activeRun.questions, activeRun.level, activeRun);
        } else {
            startQuiz(null, saved.completedLevels + 1);
        }
    });

    restartProgressionButton.addEventListener("click", () => {
        if (!window.confirm(
            "Recommencer cette difficulté effacera ses niveaux terminés et ses XP. Continuer ?"
        )) {
            return;
        }

        playerProgress.difficulties[selectedDifficulty] = {
            completedLevels: 0,
            totalXp: 0,
            activeRun: null
        };
        persistProgress();
        levelResumePanel.hidden = true;
        startQuiz(null, 1);
    });


    // =================================================
    // 8. MÉLANGER LES QUESTIONS
    // =================================================

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];

        }

        return shuffled;
    }

    function getLevelQuestions(difficulty, level) {
        const pool = getDifficultyQuestionPool(difficulty);
        const start = (level - 1) * questionsPerLevel;
        const levelQuestions = pool.slice(start, start + questionsPerLevel);
        if (levelQuestions.length !== questionsPerLevel) {
            throw new Error(
                "Les questions de ce niveau ne sont pas encore disponibles."
            );
        }
        return shuffleArray(levelQuestions);
    }

    function createChallengeLevelQuestions(difficulty, usedQuestionTexts = []) {
        const used = new Set(usedQuestionTexts);
        const domains = shuffleArray(Object.entries(questionBank))
            .map(([name, levels]) => ({
                name,
                questions: shuffleArray(
                    (levels[difficulty] || []).filter(question => !used.has(question[0]))
                ),
                previouslyUsed: Object.values(levels)
                    .flat()
                    .some(question => used.has(question[0]))
            }))
            .filter(domain => domain.questions.length > 0);

        const questionsPerLevel = activeChallenge.questionsPerLevel || 15;
        if (domains.length < questionsPerLevel) {
            throw new Error("Il ne reste pas assez de questions pour ce niveau.");
        }

        const variedDomains = [
            ...shuffleArray(domains.filter(domain => !domain.previouslyUsed)),
            ...shuffleArray(domains.filter(domain => domain.previouslyUsed))
        ];
        return variedDomains
            .slice(0, questionsPerLevel)
            .map(domain => domain.questions[0]);
    }


    // =================================================
    // 9. DÉMARRER UNE PARTIE
    // =================================================

    function startQuiz(questionSet = null, level = 1, resumeState = null) {
        selectedLevel = level;
        try {
            questions = questionSet
                ? [...questionSet]
                : getLevelQuestions(selectedDifficulty, selectedLevel);
        } catch (error) {
            levelResumePanel.hidden = false;
            levelResumeStatus.textContent = error.message;
            return;
        }

        if (questions.length !== questionsPerLevel) {
            levelResumePanel.hidden = false;
            levelResumeStatus.textContent =
                "Un niveau doit contenir exactement " + questionsPerLevel +
                " questions. Les données sauvegardées sont invalides.";
            return;
        }

        currentQuestionIndex = resumeState ? resumeState.questionIndex : 0;
        score = resumeState ? resumeState.score : 0;
        activeLevelRun = {
            difficulty: selectedDifficulty,
            level: selectedLevel,
            questions,
            questionIndex: currentQuestionIndex,
            score,
            answered: Boolean(resumeState && resumeState.answered),
            feedback: resumeState ? resumeState.feedback : "",
            answerIndex: resumeState ? resumeState.answerIndex : null,
            answerWasCorrect: Boolean(resumeState && resumeState.answerWasCorrect)
        };
        playerProgress.difficulties[selectedDifficulty].activeRun = activeLevelRun;

        quizScore.textContent = score;
        showOnlyQuizScreen(questionScreen);
        challengeSetup.hidden = true;
        displayQuestion(resumeState);
    }


    function startChallenge(mode) {

        const currentPlayerName = playerProfile ? playerProfile.name : "Joueur 1";
        const challengeModes = {
            duel: {
                title: "DUEL EN LIGNE",
                playerNames: [currentPlayerName, "Joueur 2"],
                questionsPerLevel: 15
            },
            competition: {
                title: "COMPÉTITION EN LIGNE",
                playerNames: [currentPlayerName, "Joueur 2"],
                questionsPerLevel: 15
            },
            tournament: {
                title: "TOURNOI EN LIGNE",
                playerNames: [currentPlayerName, "Joueur 2"],
                questionsPerLevel: 15
            }
        };
        const challenge = challengeModes[mode];

        if (!challenge) {
            return;
        }

        closeOnlineRoom();
        resetGame();
        activeChallenge = {
            ...challenge,
            mode,
            online: true,
            scores: [0, 0],
            currentLevel: 1,
            levelCount: 3,
            selectedDifficulty: "easy",
            usedQuestions: []
        };
        selectedOnlineDifficulty = "easy";

        document.getElementById("quizverse-game").hidden = false;
        quizSectionHeading.textContent = challenge.title;
        challengeSetupTitle.textContent = challenge.title;
        selectOnlineDifficulty("easy");
        challengeModeBanner.hidden = true;
        challengeResultSummary.hidden = true;
        buzzerPanel.hidden = true;
        quizResultTitle.textContent = "QUIZ TERMINÉ !";
        showOnlyQuizScreen(null);
        challengeSetup.hidden = false;
        roomConnectControls.hidden = false;
        createRoomButton.hidden = false;
        joinRoomButton.hidden = false;
        joinRoomCode.disabled = false;
        multiplayerPlayerName.disabled = false;
        roomLobby.hidden = true;
        multiplayerError.hidden = true;
        levelProgression.hidden = true;
        startNextLevelButton.hidden = true;
        multiplayerConfigHelp.hidden =
            window.GrandquizMultiplayer.isConfigured();
        goToSection("quizverse-game");

    }

    function enteredPlayerName() {
        const name = multiplayerPlayerName.value.trim().slice(0, 24);
        if (!name) {
            multiplayerPlayerName.setCustomValidity("Entre ton nom de joueur.");
            multiplayerPlayerName.reportValidity();
            return "";
        }
        multiplayerPlayerName.setCustomValidity("");
        return name;
    }

    onlineDifficultyButtons.forEach(button => {
        button.addEventListener("click", async () => {
            if (button.disabled) {
                return;
            }

            const difficulty = button.dataset.difficulty;
            selectOnlineDifficulty(difficulty);
            if (!onlineRoom || !onlineRoom.isHost) {
                return;
            }

            try {
                const committed = await window.GrandquizMultiplayer.updateDifficulty(
                    onlineRoom.code,
                    onlineRoom.uid,
                    difficulty
                );
                if (!committed) {
                    showMultiplayerError(
                        new Error("La difficulté n’a pas pu être mise à jour.")
                    );
                }
            } catch (error) {
                showMultiplayerError(error);
            }
        });
    });

    createRoomButton.addEventListener("click", async () => {
        const playerName = enteredPlayerName();
        if (!playerName) {
            return;
        }

        multiplayerError.hidden = true;
        try {
            const room = await window.GrandquizMultiplayer.createRoom(
                activeChallenge.mode,
                playerName,
                selectedOnlineDifficulty
            );
            activeChallenge.playerNames[0] = playerName;
            watchOnlineRoom(room);
            roomConnectControls.hidden = true;
            createRoomButton.hidden = true;
            joinRoomButton.hidden = true;
            joinRoomCode.disabled = true;
            multiplayerPlayerName.disabled = true;
            roomLobby.hidden = false;
            roomCodeDisplay.textContent = room.code;
            roomLobbyStatus.textContent = activeChallenge.mode === "duel"
                ? "En attente du deuxième joueur…"
                : "En attente d’au moins quatre joueurs pour former deux équipes.";
        } catch (error) {
            showMultiplayerError(error);
        }
    });

    joinRoomButton.addEventListener("click", async () => {
        const playerName = enteredPlayerName();
        if (!playerName) {
            return;
        }

        const code = joinRoomCode.value.trim().toUpperCase();
        if (!/^[A-Z0-9]{8}$/.test(code)) {
            joinRoomCode.setCustomValidity("Entre le code de salle à 8 caractères.");
            joinRoomCode.reportValidity();
            return;
        }

        joinRoomCode.setCustomValidity("");
        multiplayerError.hidden = true;
        try {
            const room = await window.GrandquizMultiplayer.joinRoom(
                code,
                playerName
            );
            watchOnlineRoom(room);
            roomConnectControls.hidden = true;
            createRoomButton.hidden = true;
            joinRoomButton.hidden = true;
            joinRoomCode.disabled = true;
            multiplayerPlayerName.disabled = true;
            roomLobby.hidden = false;
            roomCodeDisplay.textContent = room.code;
            roomLobbyStatus.textContent = "Connecté à la salle. En attente du lancement par l’hôte…";
        } catch (error) {
            showMultiplayerError(error);
        }
    });

    startOnlineGameButton.addEventListener("click", async () => {
        if (!onlineRoom || !activeChallenge) {
            return;
        }

        multiplayerError.hidden = true;
        try {
            const questionsForLevel = createChallengeLevelQuestions(
                selectedOnlineDifficulty,
                activeChallenge.usedQuestions
            );
            await window.GrandquizMultiplayer.startRoom(
                onlineRoom.code,
                onlineRoom.uid,
                selectedOnlineDifficulty,
                questionsForLevel
            );
        } catch (error) {
            showMultiplayerError(error);
        }
    });

    startNextLevelButton.addEventListener("click", async () => {
        if (!onlineRoom || !activeChallenge) {
            return;
        }

        multiplayerError.hidden = true;
        try {
            const questionsForLevel = createChallengeLevelQuestions(
                selectedOnlineDifficulty,
                activeChallenge.usedQuestions
            );
            await window.GrandquizMultiplayer.startNextLevel(
                onlineRoom.code,
                onlineRoom.uid,
                selectedOnlineDifficulty,
                questionsForLevel
            );
        } catch (error) {
            showMultiplayerError(error);
        }
    });


    // =================================================
    // 11. AFFICHER UNE QUESTION
    // =================================================

    function displayQuestion(resumeState = null) {

        stopTimer();
        challengeSetup.hidden = true;

        answered = Boolean(resumeState && resumeState.answered);
        hintIndex = 0;
        timeLeft = getQuestionDurationSeconds(
            activeChallenge ? activeChallenge.selectedDifficulty : selectedDifficulty
        );

        const question = questions[currentQuestionIndex];
        if (activeLevelRun && !activeChallenge && !resumeState) {
            activeLevelRun.questionIndex = currentQuestionIndex;
            activeLevelRun.answered = false;
            activeLevelRun.feedback = "";
            activeLevelRun.answerIndex = null;
            activeLevelRun.answerWasCorrect = false;
        }

        quizTopBar.hidden = false;
        quizProgressContainer.hidden = false;
        questionCard.hidden = false;

        if (activeChallenge && activeChallenge.mode === "tournament") {
            challengeModeBanner.textContent =
                "TOURNOI GRANDQUIZ · Niveau " +
                activeChallenge.currentLevel + " / " +
                activeChallenge.levelCount + " · 15 questions par niveau.";
        } else if (activeChallenge && activeChallenge.online) {
            challengeModeBanner.textContent =
                activeChallenge.title + " · Niveau " +
                activeChallenge.currentLevel + " / " +
                activeChallenge.levelCount + " · 15 questions par niveau.";
        }

        questionNumber.textContent = activeChallenge
            ? "Question " + (currentQuestionIndex + 1) + " / " + questions.length
            : "Niveau " + selectedLevel + " / " +
                getAvailableLevelCount(selectedDifficulty) + " · Question " +
                (currentQuestionIndex + 1) + " / " + questionsPerLevel;

        quizTimer.textContent = timeLeft;

        questionText.textContent = question[0];

        feedback.textContent = "";

        answersContainer.innerHTML = "";
        answersContainer.hidden = Boolean(activeChallenge);
        buzzerPanel.hidden = !activeChallenge;
        hintButton.hidden = Boolean(activeChallenge);

        hintBox.hidden = true;

        hintText.textContent = "";

        nextQuestionButton.hidden = true;
        nextQuestionButton.disabled = false;
        if (
            activeChallenge && activeChallenge.online &&
            currentQuestionIndex === questions.length - 1 &&
            activeChallenge.currentLevel < activeChallenge.levelCount
        ) {
            nextQuestionButton.textContent =
                "TERMINER LE NIVEAU " + activeChallenge.currentLevel;
        } else {
            nextQuestionButton.textContent =
                currentQuestionIndex === questions.length - 1
                    ? "VOIR LES RÉSULTATS"
                    : "QUESTION SUIVANTE";
        }

        hintButton.disabled = false;

        hintButton.style.opacity = "1";

        hintBox.dataset.revealed = "false";

        revealAnswerButton.disabled = false;

        nextHintButton.disabled = false;

        progressBar.style.width =
            (currentQuestionIndex / questions.length * 100) + "%";

        if (activeChallenge) {
            attemptedPlayers = new Set();
            buzzedPlayerIndex = null;
            renderBuzzerButtons(activeChallenge.playerNames);
            buzzerStatus.textContent = "Appuyez sur votre buzzer pour répondre.";
            buzzerAnswerForm.hidden = true;
            buzzerAnswerInput.value = "";
            buzzerButtons.forEach(button => {
                button.disabled = Boolean(activeChallenge.online);
            });
            quizScore.textContent =
                (activeChallenge.scores[0] || 0) + " – " +
                (activeChallenge.scores[1] || 0);
        } else {
            quizScore.textContent = score;
        }

        // Mélange des réponses sans perdre la bonne réponse.

        const correctAnswer = question[2];

        const answerObjects = question[1].map((answer, index) => ({
            text: answer,
            correct: index === correctAnswer,
            answerIndex: index
        }));

        const shuffledAnswers = shuffleArray(answerObjects);


        shuffledAnswers.forEach(answer => {

            const button = document.createElement("button");

            button.className = "answer-button";

            button.textContent = answer.text;

            button.dataset.correct = answer.correct;
            button.dataset.answerIndex = answer.answerIndex;

            button.addEventListener("click", () => {

                checkAnswer(button, answer.correct);

            });

            answersContainer.appendChild(button);

        });


        if (resumeState && resumeState.answered) {
            stopTimer();
            showCorrectAnswer();
            if (resumeState.answerIndex !== null && !resumeState.answerWasCorrect) {
                const selectedAnswer = answersContainer.querySelector(
                    '[data-answer-index="' + resumeState.answerIndex + '"]'
                );
                if (selectedAnswer) {
                    selectedAnswer.classList.add("incorrect");
                }
            }
            feedback.textContent =
                resumeState.feedback || "Question déjà terminée. Passe à la suivante.";
            feedback.style.color = resumeState.answerWasCorrect ? "#22c55e" : "#f59e0b";
            finishQuestion();
        } else {
            startTimer();
            if (activeLevelRun && !activeChallenge) {
                activeLevelRun.questionIndex = currentQuestionIndex;
                persistProgress();
            }
        }

    }

    function revealChallengeAnswer(message) {

        answered = true;
        stopTimer();
        buzzerAnswerForm.hidden = true;
        buzzerStatus.textContent = message;
        feedback.textContent = getQuestionAnswerFeedback(
            questions[currentQuestionIndex],
            message.startsWith("Bonne réponse")
        );
        feedback.style.color = "#ffd700";
        buzzerButtons.forEach(button => {
            button.disabled = true;
        });
        finishQuestion();

    }

    buzzerButtonContainer.addEventListener("click", event => {
        const button = event.target.closest(".buzzer-button");
        if (!button || !buzzerButtonContainer.contains(button)) {
            return;
        }

        const playerIndex = Number(button.dataset.player);
        if (!activeChallenge || answered || buzzedPlayerIndex !== null ||
            attemptedPlayers.has(playerIndex)) {
            return;
        }

        if (activeChallenge.online) {
            if (!onlineRoom || onlineRoomState.questionStatus !== "open") {
                return;
            }
            window.GrandquizMultiplayer.buzz(
                onlineRoom.code,
                onlineRoom.uid
            ).then(committed => {
                if (!committed) {
                    buzzerStatus.textContent =
                        "Le buzzer a déjà été pris ou le temps est écoulé.";
                }
            }).catch(showMultiplayerError);
            return;
        }

        buzzedPlayerIndex = playerIndex;
        buzzerButtons.forEach(buzzer => {
            buzzer.disabled = true;
        });
        buzzerAnswerForm.hidden = false;
        buzzerStatus.textContent =
            activeChallenge.playerNames[playerIndex] + " a la main ! Écris ta réponse.";
        buzzerAnswerInput.value = "";
        buzzerAnswerInput.focus();
    });

    buzzerAnswerForm.addEventListener("submit", async event => {

        event.preventDefault();

        if (!activeChallenge || answered || buzzedPlayerIndex === null) {
            return;
        }

        const answer = buzzerAnswerInput.value.trim()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, " ");
        const correctAnswer = questions[currentQuestionIndex][1][questions[currentQuestionIndex][2]]
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, " ");
        const playerIndex = buzzedPlayerIndex;

        if (activeChallenge.online) {
            if (!onlineRoom) {
                return;
            }
            buzzerAnswerForm.hidden = true;
            try {
                const committed = await window.GrandquizMultiplayer.submitAnswer(
                    onlineRoom.code,
                    onlineRoom.uid,
                    answer === correctAnswer
                );
                if (!committed) {
                    buzzerStatus.textContent =
                        "La réponse n’a pas été prise en compte : vérifie le chrono et réessaie si le buzzer est encore ouvert.";
                }
            } catch (error) {
                buzzerAnswerForm.hidden = false;
                showMultiplayerError(error);
            }
            return;
        }

        attemptedPlayers.add(playerIndex);
        buzzedPlayerIndex = null;
        buzzerAnswerForm.hidden = true;

        if (answer === correctAnswer) {
            activeChallenge.scores[playerIndex] += 100;
            quizScore.textContent =
                (activeChallenge.scores[0] || 0) + " – " +
                (activeChallenge.scores[1] || 0);
            revealChallengeAnswer(
                "Bonne réponse ! +100 XP pour " + activeChallenge.playerNames[playerIndex] + "."
            );
            return;
        }

        const nextPlayerIndex = playerIndex === 0 ? 1 : 0;

        if (attemptedPlayers.has(nextPlayerIndex)) {
            revealChallengeAnswer("Les deux joueurs ont tenté leur chance.");
            return;
        }

        buzzerButtons[nextPlayerIndex].disabled = false;
        buzzerStatus.textContent =
            "Réponse incorrecte ! " + activeChallenge.playerNames[nextPlayerIndex] +
            ", appuie sur ton buzzer pour tenter à ton tour.";
        feedback.textContent =
            "Réponse incorrecte : l'adversaire peut répondre. " +
            getQuestionAnswerFeedback(
                questions[currentQuestionIndex],
                false
            );
        feedback.style.color = "#f59e0b";

    });


    // =================================================
    // 12. CHRONOMÈTRE
    // =================================================

    function startTimer() {

        stopTimer();

        const duration = getQuestionDurationSeconds(
            activeChallenge ? activeChallenge.selectedDifficulty : selectedDifficulty
        );
        timeLeft = duration;

        quizTimer.textContent = timeLeft;

        if (activeChallenge && activeChallenge.online && onlineRoom) {
            const updateOnlineTimer = () => {
                const startedAt = onlineRoomState && onlineRoomState.questionStartedAt;
                if (!startedAt) {
                    return;
                }

                timeLeft = Math.max(
                    0,
                    Math.ceil(duration - (
                        window.GrandquizMultiplayer.serverNow() - startedAt
                    ) / 1000)
                );
                quizTimer.textContent = timeLeft;

                if (timeLeft <= 0) {
                    stopTimer();
                    window.GrandquizMultiplayer.resolveTimeout(
                        onlineRoom.code
                    ).catch(showMultiplayerError);
                }
            };

            updateOnlineTimer();
            timer = setInterval(updateOnlineTimer, 200);
            return;
        }

        timer = setInterval(() => {

            timeLeft--;

            quizTimer.textContent = timeLeft;

            if (timeLeft <= 0) {

                stopTimer();

                if (!answered) {

                    if (activeChallenge) {
                        revealChallengeAnswer("Temps écoulé !");
                        return;
                    }

                    answered = true;

                    feedback.textContent = getQuestionAnswerFeedback(
                        questions[currentQuestionIndex],
                        false,
                        null,
                        "⏰ Temps écoulé."
                    );

                    feedback.style.color = "#f59e0b";
                    if (activeLevelRun) {
                        activeLevelRun.answerIndex = null;
                        activeLevelRun.answerWasCorrect = false;
                    }

                    showCorrectAnswer();

                    finishQuestion();

                }

            }

        }, 1000);

    }


    // =================================================
    // 13. VÉRIFIER LA RÉPONSE
    // =================================================

    function checkAnswer(button, isCorrect) {

        if (answered) {
            return;
        }

        answered = true;

        stopTimer();
        const question = questions[currentQuestionIndex];
        const selectedAnswerIndex = Number(button.dataset.answerIndex);

        const allAnswers =
            answersContainer.querySelectorAll(".answer-button");

        allAnswers.forEach(answerButton => {

            answerButton.disabled = true;

            if (answerButton.dataset.correct === "true") {
                answerButton.classList.add("correct");
            }

        });


        if (isCorrect) {

            score += 100;

            quizScore.textContent = score;

            feedback.textContent =
                "🎉 Excellente réponse ! +100 XP. " +
                getQuestionAnswerFeedback(question, true);

            feedback.style.color = "#22c55e";
            if (activeLevelRun) {
                activeLevelRun.answerWasCorrect = true;
                activeLevelRun.answerIndex = Number(button.dataset.answerIndex);
            }

        } else {

            button.classList.add("incorrect");

            feedback.textContent = getQuestionAnswerFeedback(
                question,
                false,
                selectedAnswerIndex
            );

            feedback.style.color = "#f59e0b";
            if (activeLevelRun) {
                activeLevelRun.answerWasCorrect = false;
                activeLevelRun.answerIndex = Number(button.dataset.answerIndex);
            }
        }

        finishQuestion();

    }

    function getQuestionExplanation(question) {
        const savedExplanation =
            typeof question[4] === "string" ? question[4].trim() : "";
        if (savedExplanation) {
            return savedExplanation;
        }

        throw new Error("Cette question ne possède pas d'explication factuelle.");
    }

    function getQuestionAnswerFeedback(
        question,
        isCorrect,
        selectedAnswerIndex = null,
        prefix = ""
    ) {
        const correctAnswer = question[1][question[2]];
        const selectedAnswer = Number.isInteger(selectedAnswerIndex)
            ? question[1][selectedAnswerIndex]
            : "";
        const result = isCorrect
            ? "Bonne réponse."
            : selectedAnswer
                ? "« " + selectedAnswer + " » est incorrecte."
                : "Voici la bonne réponse.";
        return (prefix ? prefix + " " : "") + result +
            " La bonne réponse est : " + correctAnswer +
            ". Explication : " + getQuestionExplanation(question);
    }


    // =================================================
    // 14. AFFICHER LA BONNE RÉPONSE
    // =================================================

    function showCorrectAnswer() {

        const allAnswers =
            answersContainer.querySelectorAll(".answer-button");

        allAnswers.forEach(button => {

            button.disabled = true;

            if (button.dataset.correct === "true") {

                button.classList.add("correct");

            }

        });

    }


    // =================================================
    // 15. TERMINER UNE QUESTION
    // =================================================

    function finishQuestion() {

        nextQuestionButton.hidden = false;
        if (activeChallenge && activeChallenge.online && onlineRoomState) {
            nextQuestionButton.disabled =
                onlineRoom.uid !== onlineRoomState.hostUid;
            if (nextQuestionButton.disabled) {
                nextQuestionButton.textContent = "EN ATTENTE DE L’HÔTE";
            }
        }
        if (activeChallenge) {
            buzzerButtons.forEach(button => {
                button.disabled = true;
            });
            buzzerAnswerForm.hidden = true;
        }

        const progress =
            ((currentQuestionIndex + 1) / questions.length) * 100;

        progressBar.style.width = progress + "%";

        if (activeLevelRun && !activeChallenge) {
            activeLevelRun.questionIndex = currentQuestionIndex;
            activeLevelRun.score = score;
            activeLevelRun.answered = answered;
            activeLevelRun.feedback = feedback.textContent;
            playerProgress.difficulties[selectedDifficulty].activeRun =
                activeLevelRun;
            persistProgress();
        }

    }


    // =================================================
    // 16. PASSER À LA QUESTION SUIVANTE
    // =================================================

    nextQuestionButton.addEventListener("click", () => {

        if (activeChallenge && activeChallenge.online) {
            if (!onlineRoom) {
                return;
            }
            window.GrandquizMultiplayer.nextQuestion(onlineRoom.code)
                .then(committed => {
                    if (!committed) {
                        showMultiplayerError(
                            new Error("La question n’est pas encore terminée.")
                        );
                    }
                })
                .catch(showMultiplayerError);
            return;
        }

        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {

            displayQuestion();

        } else {

            endQuiz();

        }

    });

    // =================================================
    // 17. SYSTÈME D'INDICES 💡
    // =================================================

    hintButton.addEventListener("click", () => {

        if (answered) {
            return;
        }

        hintBox.hidden = false;

        if (hintIndex === 0) {

            showHint();

        }

    });


    function showHint() {

        const question = questions[currentQuestionIndex];

        const hints = question[3];

        if (hintIndex < hints.length) {

            hintText.textContent =
                "💡 Indice " + (hintIndex + 1) + " : " +
                hints[hintIndex];

            hintIndex++;

        }


        if (hintIndex >= hints.length) {

            nextHintButton.textContent = "Tous les indices affichés";

            nextHintButton.disabled = true;

        }

    }


    nextHintButton.addEventListener("click", () => {

        if (answered) {
            return;
        }

        showHint();

    });


    // =================================================
    // 18. RÉVÉLER LA RÉPONSE
    // =================================================

    revealAnswerButton.addEventListener("click", () => {

        if (answered) {
            return;
        }

        answered = true;

        stopTimer();

        const question = questions[currentQuestionIndex];

        feedback.textContent = getQuestionAnswerFeedback(
            question,
            false,
            null,
            "🔓 Réponse révélée."
        );

        feedback.style.color = "#ffd700";
        if (activeLevelRun) {
            activeLevelRun.answerIndex = null;
            activeLevelRun.answerWasCorrect = false;
        }

        showCorrectAnswer();

        finishQuestion();

    });


    // =================================================
    // 19. TERMINER LE QUIZ
    // =================================================

    function grantOnlineMatchXp(state) {
        if (!onlineRoom || !state.players || !state.players[onlineRoom.uid]) {
            return 0;
        }
        const award = state.players[onlineRoom.uid].matchXpAward;
        if (![300, 650, 1000].includes(award)) {
            return 0;
        }
        if (playerProgress.matchRewards[onlineRoom.code]) {
            return playerProgress.matchRewards[onlineRoom.code];
        }

        playerProgress.matchRewards[onlineRoom.code] = award;
        if (award === 1000) {
            playerProgress.totalWins += 1;
        }
        const difficulty = difficultyKeys.includes(activeChallenge.selectedDifficulty)
            ? activeChallenge.selectedDifficulty
            : "easy";
        playerProgress.difficulties[difficulty].totalXp += award;
        persistProgress();
        return award;
    }

    function endQuiz() {

        stopTimer();

        showOnlyQuizScreen(resultScreen);

        challengeResultSummary.hidden = !activeChallenge;
        levelResultSummary.hidden = Boolean(activeChallenge);
        quizResultTitle.textContent = activeChallenge
            ? activeChallenge.mode === "duel"
                ? "DUEL TERMINÉ !"
                : activeChallenge.mode === "tournament"
                    ? "TOURNOI TERMINÉ !"
                    : "DÉFI TERMINÉ !"
            : "QUIZ TERMINÉ !";

        if (activeChallenge) {
            const highScore = Math.max(...activeChallenge.scores);
            const winningTeams = activeChallenge.scores
                .map((teamScore, index) => teamScore === highScore ? index : -1)
                .filter(index => index !== -1);
            const result = winningTeams.length === activeChallenge.scores.length
                ? "Égalité !"
                : winningTeams.map(index => activeChallenge.playerNames[index]).join(" et ") +
                    " remporte(nt) la partie !";
            const earnedMatchXp = activeChallenge.online && onlineRoomState &&
                onlineRoomState.status === "finished"
                ? grantOnlineMatchXp(onlineRoomState)
                : 0;

            finalScore.textContent = activeChallenge.scores.join(" – ");
            challengeResultSummary.textContent =
                activeChallenge.playerNames.map((name, index) =>
                    name + " : " + activeChallenge.scores[index] + " points"
                ).join(" · ") + ". " + result +
                (earnedMatchXp
                    ? " Prime de fin de match : " + earnedMatchXp + " XP."
                    : "") +
                (activeChallenge.mode === "tournament"
                    ? " Le tournoi comporte trois niveaux de quinze questions."
                    : "");
        } else {
            const difficultyProgress = playerProgress.difficulties[selectedDifficulty];
            const wasNewLevel = selectedLevel > difficultyProgress.completedLevels;
            if (wasNewLevel) {
                difficultyProgress.completedLevels = selectedLevel;
                difficultyProgress.totalXp += score;
            }
            difficultyProgress.activeRun = null;
            activeLevelRun = null;
            persistProgress();

            const availableLevels = getAvailableLevelCount(selectedDifficulty);
            finalScore.textContent = "+" + score + " XP";
            if (selectedLevel < availableLevels) {
                levelResultSummary.textContent =
                    "Niveau " + selectedLevel + " terminé : " + score +
                    " XP gagnés. Total pour cette difficulté : " +
                    difficultyProgress.totalXp + " XP. Veux-tu commencer le niveau " +
                    (selectedLevel + 1) + " ?";
                restartButton.textContent =
                    "COMMENCER LE NIVEAU " + (selectedLevel + 1);
                restartButton.dataset.levelAction = "next";
            } else {
                levelResultSummary.textContent =
                    "Niveau " + selectedLevel + " terminé : " + score +
                    " XP gagnés. Tu as terminé les " + availableLevels +
                    " niveaux actuellement disponibles. Il manque des questions pour atteindre les " +
                    plannedLevelCount + " niveaux prévus.";
                restartButton.textContent = "RECOMMENCER AU NIVEAU 1";
                restartButton.dataset.levelAction = "restart";
            }

        }

        progressBar.style.width = "100%";

    }


    // =================================================
    // 20. RECOMMENCER
    // =================================================

    restartButton.addEventListener("click", () => {

        if (activeChallenge) {

            startChallenge(activeChallenge.mode);

        } else if (selectedDifficulty) {
            if (restartButton.dataset.levelAction === "next") {
                startQuiz(null, selectedLevel + 1);
            } else if (restartButton.dataset.levelAction === "restart") {
                if (!window.confirm(
                    "Recommencer effacera la progression de cette difficulté. Continuer ?"
                )) {
                    return;
                }
                playerProgress.difficulties[selectedDifficulty] = {
                    completedLevels: 0,
                    totalXp: 0,
                    activeRun: null
                };
                persistProgress();
                startQuiz(null, 1);
            } else {
                showLevelResumeOptions();
            }

        } else {

            showOnlyQuizScreen(difficultyScreen);

        }

    });


    // =================================================
    // 21. RETOUR AUX DOMAINES
    // =================================================

    backToGamesFromDifficultyButton.addEventListener("click", () => {
        document.getElementById("quizverse-game").hidden = true;
        goToSection("games");
    });


    // =================================================
    // 22. RETOUR AUX JEUX
    // =================================================

    backToGamesButton.addEventListener("click", () => {

        closeOnlineRoom();

        document.getElementById("quizverse-game").hidden = true;

        goToSection("games");

    });


    // =================================================
    // 23. BOUTONS DE NAVIGATION
    // =================================================

    if (playButton) {

        playButton.addEventListener("click", () => {
            goToSection("games");
        });

    }


    if (exploreButton) {

        exploreButton.addEventListener("click", () => {
            goToSection("games");
        });

    }


    if (duelButton) {

        duelButton.addEventListener("click", () => {

            startChallenge("duel");

        });

    }


    if (tournamentButton) {

        tournamentButton.addEventListener("click", () => {

            startChallenge("tournament");

        });

    }


    if (competitionButton) {

        competitionButton.addEventListener("click", () => {

            startChallenge("competition");

        });

    }


    if (competitionSectionButton) {

        competitionSectionButton.addEventListener("click", () => {

            startChallenge("competition");

        });

    }

    if (tournamentSectionButton) {

        tournamentSectionButton.addEventListener("click", () => {

            startChallenge("tournament");

        });

    }


    // =================================================
    // 24. PROFIL
    // =================================================

    if (profileButton) {

        profileButton.addEventListener("click", () => {

            goToSection("profile");

        });

    }


    if (editProfileButton) {
        editProfileButton.addEventListener("click", () => {
            openProfileSetup();
        });
    }
    if (deleteProfileButton) {
        deleteProfileButton.addEventListener("click", deleteCurrentProfile);
    }

    profileAvatarChoice.addEventListener("change", () => {
        if (pendingProfilePhoto === "" ||
            (pendingProfilePhoto === null &&
                !(playerProfile && isValidProfilePhoto(playerProfile.photo)))) {
            renderProfilePhotoPreview("", profileAvatarChoice.value);
        }
    });

    profilePhotoUpload.addEventListener("change", async () => {
        const file = profilePhotoUpload.files && profilePhotoUpload.files[0];
        if (!file) {
            return;
        }

        profilePhotoUpload.disabled = true;
        profileSaveButton.disabled = true;
        profileSetupStatus.textContent = "Préparation de la photo…";
        try {
            pendingProfilePhoto = await resizeProfilePhoto(file);
            renderProfilePhotoPreview(pendingProfilePhoto, profileAvatarChoice.value);
            profileSetupStatus.textContent = "";
        } catch (error) {
            profilePhotoUpload.value = "";
            profileSetupStatus.textContent = error.message;
        } finally {
            profilePhotoUpload.disabled = false;
            profileSaveButton.disabled = false;
        }
    });

    removeProfilePhotoButton.addEventListener("click", () => {
        pendingProfilePhoto = "";
        profilePhotoUpload.value = "";
        renderProfilePhotoPreview("", profileAvatarChoice.value);
        profileSetupStatus.textContent = "";
    });

    profileSetupForm.addEventListener("submit", async event => {
        event.preventDefault();
        if (profilePhotoUpload.disabled) {
            profileSetupStatus.textContent = "Attends la fin du traitement de la photo.";
            return;
        }
        const name = profileDisplayName.value.trim().slice(0, 24);
        if (!name) {
            profileSetupStatus.textContent = "Entre un nom ou un pseudonyme.";
            return;
        }

        const profile = {
            name,
            avatar: profileAvatarChoice.value,
            photo: pendingProfilePhoto === null
                ? (playerProfile && isValidProfilePhoto(playerProfile.photo)
                    ? playerProfile.photo
                    : "")
                : pendingProfilePhoto
        };
        try {
            localStorage.setItem("nexiqverse.player-profile.v1", JSON.stringify(profile));
        } catch (error) {
            profileSetupStatus.textContent =
                "Profil non sauvegardé sur cet appareil : " + error.message;
            return;
        }

        applyPlayerProfile(profile);
        playerProgress = loadStoredProgress(null);
        updateDifficultyProgress();
        persistProgress();
        profileSetupOverlay.hidden = true;
    });


    // =================================================
    // 25. LANGUE
    // =================================================

    if (languageButton) {

        languageButton.addEventListener("click", () => {

            goToSection("settings");

        });

    }


    if (languageSelect) {

        languageSelect.addEventListener("change", () => {

            const language = languageSelect.value;

            document.documentElement.lang = language;

            if (language === "en") {

                alert("English selected. Full translation is not available yet.");

            } else {

                alert("Langue française sélectionnée.");

            }

        });

    }


    // =================================================
    // 26. RÉINITIALISER LE JEU
    // =================================================

    function resetGame() {

        stopTimer();

        selectedDifficulty = null;
        selectedLevel = 1;
        activeLevelRun = null;
        levelResumePanel.hidden = true;
        levelResultSummary.hidden = true;

        currentQuestionIndex = 0;
        score = 0;
        attemptedPlayers = new Set();
        buzzedPlayerIndex = null;

        quizScore.textContent = "0";

        quizTimer.textContent = getQuestionDurationSeconds(
            activeChallenge ? activeChallenge.selectedDifficulty : selectedDifficulty
        );

        progressBar.style.width = "0%";

    }


    // =================================================
    // 27. ÉCRAN DE DÉMARRAGE
    // =================================================

    try {
        const savedProfile = localStorage.getItem("nexiqverse.player-profile.v1");
        if (savedProfile) {
            const profile = JSON.parse(savedProfile);
            if (profile && typeof profile.name === "string" &&
                profile.name.trim().toLowerCase() === "moi") {
                localStorage.removeItem("nexiqverse.player-profile.v1");
                localStorage.removeItem("nexiqverse.quiz-progress.v1.profile.moi");
                openProfileSetup();
                profileSetupStatus.textContent = "Le profil « moi » a été supprimé.";
            } else
            if (
                profile &&
                typeof profile.name === "string" &&
                profile.name.trim() &&
                typeof profile.avatar === "string"
            ) {
                applyPlayerProfile({
                    name: profile.name.trim().slice(0, 24),
                    avatar: profile.avatar,
                    photo: isValidProfilePhoto(profile.photo) ? profile.photo : ""
                });
                playerProgress = loadStoredProgress(null);
                updateDifficultyProgress();
            } else {
                openProfileSetup();
                profileSetupStatus.textContent =
                    "Le profil enregistré est invalide. Renseigne tes informations à nouveau.";
            }
        } else {
            openProfileSetup();
        }
    } catch (error) {
        openProfileSetup();
        profileSetupStatus.textContent =
            "Impossible de lire le profil enregistré : " + error.message;
    }

    if (splashScreen) {

        setTimeout(() => {

            splashScreen.style.opacity = "0";
            splashScreen.style.transition = "opacity 0.7s ease";

            setTimeout(() => {

                splashScreen.style.display = "none";

            }, 700);

        }, 1200);

    }


    // =================================================
    // 28. INITIALISATION
    // =================================================

    if (difficultyScreen) {
        showOnlyQuizScreen(difficultyScreen);
    }

    console.log("GRANDQUIZ est prêt !");

    console.log("Questions de 20 domaines chargées.");

    console.log("360 questions chargées.");

    console.log("Le système d'indices est opérationnel.");

});