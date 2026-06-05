import type { Language } from '@/types';

export const translations: Record<Language, Record<string, string>> = {
  fr: {
    // App
    'app.name': 'TogoMed AI',
    'app.tagline': 'Diagnostic intelligent pour tous',
    'app.disclaimer':
      "Cette analyse est fournie par une intelligence artificielle à titre indicatif et ne remplace pas l'avis d'un professionnel de santé.",

    // Navigation
    'nav.dashboard': 'Tableau de bord',
    'nav.diagnostic': 'Diagnostic',
    'nav.history': 'Historique',
    'nav.map': 'Carte sanitaire',
    'nav.chatbot': 'Assistant IA',
    'nav.notifications': 'Notifications',
    'nav.settings': 'Paramètres',

    // Auth
    'auth.login': 'Connexion',
    'auth.register': 'Inscription',
    'auth.email': 'Adresse e-mail',
    'auth.password': 'Mot de passe',
    'auth.name': 'Nom',
    'auth.firstname': 'Prénom',
    'auth.phone': 'Téléphone',
    'auth.loginBtn': 'Se connecter',
    'auth.registerBtn': "S'inscrire",
    'auth.logout': 'Déconnexion',
    'auth.forgotPassword': 'Mot de passe oublié ?',
    'auth.noAccount': "Pas de compte ? Inscrivez-vous",
    'auth.hasAccount': 'Déjà un compte ? Connectez-vous',

    // Dashboard
    'dashboard.welcome': 'Bienvenue',
    'dashboard.analyses': 'Analyses',
    'dashboard.totalAnalyses': 'Total des analyses',
    'dashboard.lastAnalysis': 'Dernière analyse',
    'dashboard.recentHistory': 'Historique récent',
    'dashboard.quickActions': 'Actions rapides',
    'dashboard.healthTips': 'Conseils santé',

    // Diagnostic
    'diagnostic.title': 'Diagnostic médical',
    'diagnostic.textTitle': 'Diagnostic par symptômes',
    'diagnostic.photoTitle': 'Diagnostic par photo',
    'diagnostic.symptoms': 'Symptômes',
    'diagnostic.fever': 'Fièvre',
    'diagnostic.cough': 'Toux',
    'diagnostic.headache': 'Maux de tête',
    'diagnostic.fatigue': 'Fatigue',
    'diagnostic.nausea': 'Nausées',
    'diagnostic.jointPain': 'Douleurs articulaires',
    'diagnostic.freeSymptoms': 'Décrivez vos autres symptômes...',
    'diagnostic.analyze': 'Analyser',
    'diagnostic.result': 'Résultat',
    'diagnostic.confidence': 'Confiance',
    'diagnostic.severity': 'Gravité',
    'diagnostic.recommendation': 'Recommandation',
    'diagnostic.low': 'Faible',
    'diagnostic.moderate': 'Modérée',
    'diagnostic.severe': 'Grave',
    'diagnostic.critical': 'Critique',

    // Photo
    'photo.takePhoto': 'Prendre une photo',
    'photo.importPhoto': 'Importer une photo',
    'photo.analyzing': 'Analyse en cours...',
    'photo.instructions':
      "Prenez ou importez une photo de la zone concernée (peau, plaie, éruption, etc.)",

    // Chatbot
    'chatbot.title': 'Assistant médical IA',
    'chatbot.placeholder': 'Écrivez votre question de santé...',
    'chatbot.send': 'Envoyer',
    'chatbot.welcome':
      "Bonjour ! Je suis votre assistant médical IA. Comment puis-je vous aider aujourd'hui ? Posez-moi vos questions sur la santé, les symptômes ou les traitements.",

    // History
    'history.title': 'Historique des analyses',
    'history.empty': 'Aucune analyse effectuée pour le moment.',
    'history.date': 'Date',
    'history.type': 'Type',
    'history.result': 'Résultat',

    // Map
    'map.title': 'Carte des centres de santé',
    'map.search': 'Rechercher un centre de santé...',
    'map.hospitals': 'Hôpitaux',
    'map.clinics': 'Cliniques',
    'map.pharmacies': 'Pharmacies',
    'map.distance': 'Distance',
    'map.estimate': 'Estimation',
    'map.contact': 'Contacter',

    // Settings
    'settings.title': 'Paramètres',
    'settings.language': 'Langue',
    'settings.notifications': 'Notifications',
    'settings.offline': 'Mode hors ligne',
    'settings.theme': 'Thème',
    'settings.about': 'À propos',

    // Emergency
    'emergency.title': 'URGENCE MÉDICALE',
    'emergency.warning': '⚠️ Attention — Urgence détectée !',
    'emergency.message':
      "Vos symptômes indiquent une situation potentiellement grave. Veuillez consulter immédiatement un professionnel de santé ou appeler les urgences.",
    'emergency.findNearby': 'Trouver un centre nearby',

    // Notification
    'notification.title': 'Notifications',
    'notification.empty': 'Aucune notification.',
    'notification.markRead': 'Marquer comme lu',

    // Profile
    'profile.title': 'Mon profil',
    'profile.editProfile': 'Modifier le profil',
    'profile.changePassword': 'Changer le mot de passe',
    'profile.save': 'Enregistrer',

    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Une erreur est survenue',
    'common.success': 'Opération réussie',
    'common.cancel': 'Annuler',
    'common.confirm': 'Confirmer',
    'common.save': 'Enregistrer',
    'common.back': 'Retour',
    'common.next': 'Suivant',
    'common.search': 'Rechercher',

    // Severity
    'severity.faible': 'Faible',
    'severity.moderee': 'Modérée',
    'severity.grave': 'Grave',
    'severity.critique': 'Critique',
  },

  en: {
    // App
    'app.name': 'TogoMed AI',
    'app.tagline': 'Smart diagnosis for everyone',
    'app.disclaimer':
      'This analysis is provided by artificial intelligence for informational purposes only and does not replace the advice of a healthcare professional.',

    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.diagnostic': 'Diagnostic',
    'nav.history': 'History',
    'nav.map': 'Health Map',
    'nav.chatbot': 'AI Assistant',
    'nav.notifications': 'Notifications',
    'nav.settings': 'Settings',

    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email address',
    'auth.password': 'Password',
    'auth.name': 'Last name',
    'auth.firstname': 'First name',
    'auth.phone': 'Phone',
    'auth.loginBtn': 'Log in',
    'auth.registerBtn': 'Sign up',
    'auth.logout': 'Log out',
    'auth.forgotPassword': 'Forgot password?',
    'auth.noAccount': "Don't have an account? Sign up",
    'auth.hasAccount': 'Already have an account? Log in',

    // Dashboard
    'dashboard.welcome': 'Welcome',
    'dashboard.analyses': 'Analyses',
    'dashboard.totalAnalyses': 'Total analyses',
    'dashboard.lastAnalysis': 'Last analysis',
    'dashboard.recentHistory': 'Recent history',
    'dashboard.quickActions': 'Quick actions',
    'dashboard.healthTips': 'Health tips',

    // Diagnostic
    'diagnostic.title': 'Medical diagnosis',
    'diagnostic.textTitle': 'Symptom-based diagnosis',
    'diagnostic.photoTitle': 'Photo-based diagnosis',
    'diagnostic.symptoms': 'Symptoms',
    'diagnostic.fever': 'Fever',
    'diagnostic.cough': 'Cough',
    'diagnostic.headache': 'Headache',
    'diagnostic.fatigue': 'Fatigue',
    'diagnostic.nausea': 'Nausea',
    'diagnostic.jointPain': 'Joint pain',
    'diagnostic.freeSymptoms': 'Describe your other symptoms...',
    'diagnostic.analyze': 'Analyze',
    'diagnostic.result': 'Result',
    'diagnostic.confidence': 'Confidence',
    'diagnostic.severity': 'Severity',
    'diagnostic.recommendation': 'Recommendation',
    'diagnostic.low': 'Low',
    'diagnostic.moderate': 'Moderate',
    'diagnostic.severe': 'Severe',
    'diagnostic.critical': 'Critical',

    // Photo
    'photo.takePhoto': 'Take a photo',
    'photo.importPhoto': 'Import a photo',
    'photo.analyzing': 'Analyzing...',
    'photo.instructions':
      'Take or import a photo of the affected area (skin, wound, rash, etc.)',

    // Chatbot
    'chatbot.title': 'AI Medical Assistant',
    'chatbot.placeholder': 'Type your health question...',
    'chatbot.send': 'Send',
    'chatbot.welcome':
      "Hello! I'm your AI medical assistant. How can I help you today? Ask me about health, symptoms, or treatments.",

    // History
    'history.title': 'Analysis history',
    'history.empty': 'No analyses performed yet.',
    'history.date': 'Date',
    'history.type': 'Type',
    'history.result': 'Result',

    // Map
    'map.title': 'Health centers map',
    'map.search': 'Search for a health center...',
    'map.hospitals': 'Hospitals',
    'map.clinics': 'Clinics',
    'map.pharmacies': 'Pharmacies',
    'map.distance': 'Distance',
    'map.estimate': 'Estimate',
    'map.contact': 'Contact',

    // Settings
    'settings.title': 'Settings',
    'settings.language': 'Language',
    'settings.notifications': 'Notifications',
    'settings.offline': 'Offline mode',
    'settings.theme': 'Theme',
    'settings.about': 'About',

    // Emergency
    'emergency.title': 'MEDICAL EMERGENCY',
    'emergency.warning': '⚠️ Warning — Emergency detected!',
    'emergency.message':
      'Your symptoms indicate a potentially serious condition. Please see a healthcare professional immediately or call emergency services.',
    'emergency.findNearby': 'Find a nearby center',

    // Notification
    'notification.title': 'Notifications',
    'notification.empty': 'No notifications.',
    'notification.markRead': 'Mark as read',

    // Profile
    'profile.title': 'My profile',
    'profile.editProfile': 'Edit profile',
    'profile.changePassword': 'Change password',
    'profile.save': 'Save',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.success': 'Operation successful',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.save': 'Save',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.search': 'Search',

    // Severity
    'severity.faible': 'Low',
    'severity.moderee': 'Moderate',
    'severity.grave': 'Severe',
    'severity.critique': 'Critical',
  },

  ee: {
    // App (Ewé language — Togo)
    'app.name': 'TogoMed AI',
    'app.tagline': 'Ame nye wo dome amedzro',
    'app.disclaimer':
      'Ame sia nye ame xexeame ɖe ŋuti ɖo ɖo ɖo, eye ateŋu aɖe alesi na akɔɖuƒe ƒe dɔlaɖoɖo xexeame la ɖo alɔ.',

    // Navigation
    'nav.dashboard': 'Aƒeƒoƒo',
    'nav.diagnostic': 'Ame',
    'nav.history': 'Agbalẽ',
    'nav.map': 'Xexeame katá',
    'nav.chatbot': 'AI Dɔwɔla',
    'nav.notifications': 'Numle',
    'nav.settings': 'Se ƒe se',

    // Auth
    'auth.login': 'Kpɔ',
    'auth.register': 'Ði',
    'auth.email': 'E-mail',
    'auth.password': 'Mɔ si ɖe ŋu',
    'auth.name': ' ŋkɔ',
    'auth.firstname': ' ŋkɔ',
    'auth.phone': 'Telefon',
    'auth.loginBtn': 'Va yi',
    'auth.registerBtn': 'Ði ɖe',
    'auth.logout': 'Dzo',
    'auth.forgotPassword': 'Mɔ sia ɖe ŋu wu le ?',
    'auth.noAccount': 'Nye account ? Ði ɖe',
    'auth.hasAccount': 'Nyé account ? Kpɔ',

    // Dashboard
    'dashboard.welcome': 'Nye na wo wɔa',
    'dashboard.analyses': 'Ame',
    'dashboard.totalAnalyses': 'Ame ƒe agbɔ',
    'dashboard.lastAnalysis': 'Ame si va yi',
    'dashboard.recentHistory': 'Agbalẽ si le afima',
    'dashboard.quickActions': 'Se ƒe se',
    'dashboard.healthTips': 'Xexeame ƒe se',

    // Diagnostic
    'diagnostic.title': 'Amedzro ƒe ame',
    'diagnostic.textTitle': 'Ame si nye se ƒe se',
    'diagnostic.photoTitle': 'Ame si nye foto ƒe se',
    'diagnostic.symptoms': 'Se',
    'diagnostic.fever': 'Anyi gble',
    'diagnostic.cough': 'Se',
    'diagnostic.headache': 'Fifia',
    'diagnostic.fatigue': 'Akpa',
    'diagnostic.nausea': 'Se',
    'diagnostic.jointPain': 'ƒe se',
    'diagnostic.freeSymptoms': 'Kpe ɖe se ahewo...',
    'diagnostic.analyze': 'Se',
    'diagnostic.result': 'Se',
    'diagnostic.confidence': 'Se',
    'diagnostic.severity': 'Se',
    'diagnostic.recommendation': 'Se',
    'diagnostic.low': 'Keké',
    'diagnostic.moderate': 'Va yi',
    'diagnostic.severe': 'Se',
    'diagnostic.critical': 'Se',

    // Photo
    'photo.takePhoto': 'Xla foto',
    'photo.importPhoto': 'De foto yi',
    'photo.analyzing': 'Se ɖo ɖo...',
    'photo.instructions': 'Xla to dato foto nye anyi si le ŋu (se, ƒe, etc.)',

    // Chatbot
    'chatbot.title': 'AI Amedzro',
    'chatbot.placeholder': 'Kpe ɖe xexeame ƒe se...',
    'chatbot.send': 'Xle',
    'chatbot.welcome':
      'Nye na wo wɔa! nye wo AI amedzro. Enye na nè se ake wo dome ?',

    // History
    'history.title': 'Ame ƒe agbalẽ',
    'history.empty': 'Ame mede o.',
    'history.date': 'Se',
    'history.type': 'Se',
    'history.result': 'Se',

    // Map
    'map.title': 'Xexeame ƒe katá',
    'map.search': 'Kpe ɖe xexeame ƒe dɔwɔla...',
    'map.hospitals': 'Xexeame ƒe dɔwɔla',
    'map.clinics': 'Dɔwɔla',
    'map.pharmacies': 'Dɔwɔla',
    'map.distance': 'Se',
    'map.estimate': 'Se',
    'map.contact': 'Kpe',

    // Settings
    'settings.title': 'Se ƒe se',
    'settings.language': 'Gbe',
    'settings.notifications': 'Numle',
    'settings.offline': 'Mode si me nyé o',
    'settings.theme': 'Se',
    'settings.about': 'Ne ŋuti',

    // Emergency
    'emergency.title': 'XEXEAME ƒe SE',
    'emergency.warning': '⚠️ Se — Xexeame ƒe se !',
    'emergency.message':
      'Se ahewo nye se sia nye se. Kpe ɖe dɔwɔla ƒe dɔlaɖoɖo xexeame sia.',
    'emergency.findNearby': 'Kpe ɖe xexeame ƒe dɔwɔla',

    // Notification
    'notification.title': 'Numle',
    'notification.empty': 'Numle mede o.',
    'notification.markRead': 'Se ɖe',

    // Profile
    'profile.title': 'Nye ŋkɔ',
    'profile.editProfile': 'Trɔ ŋkɔ',
    'profile.changePassword': 'Trɔ mɔ sia ɖe ŋu',
    'profile.save': 'Xe',

    // Common
    'common.loading': 'Se ɖo ɖo...',
    'common.error': 'Se wu',
    'common.success': 'Se va',
    'common.cancel': 'Dzo',
    'common.confirm': 'Se',
    'common.save': 'Xe',
    'common.back': 'Va yi',
    'common.next': 'Va yi',
    'common.search': 'Kpe',

    // Severity
    'severity.faible': 'Keké',
    'severity.moderee': 'Va yi',
    'severity.grave': 'Se',
    'severity.critique': 'Se',
  },

  kab: {
    // App (Kabyè language — Togo)
    'app.name': 'TogoMed AI',
    'app.tagline': 'Pzan kpekpekpɛ le wɔŋɔ sɔŋ la',
    'app.disclaimer':
      'Siaa nyɛ e ɖɛ ŋma ɖɛ nɛ kɩtɔŋ ɛnɛ sɔŋ la yɛlɛ, wɔŋɔ nɛ kɛtɛŋ sɔŋ ɛnɛ nyɛ e naŋ sege lɛm ɔ',

    // Navigation
    'nav.dashboard': 'Ka bɔndɔ lɛm',
    'nav.diagnostic': 'Kulã kpee',
    'nav.history': 'A kpee yel',
    'nav.map': 'Pwɛl kpeŋa',
    'nav.chatbot': 'AI sɔŋ kɛtɛŋ',
    'nav.notifications': 'Tɔɔ tɔn kpee',
    'nav.settings': 'Tɔm pee lɛm',

    // Auth
    'auth.login': 'Kpɛ',
    'auth.register': 'Da la',
    'auth.email': 'E-mail kpee lɛm',
    'auth.password': 'Wɔŋɔ nɛ kɛtɛŋ',
    'auth.name': 'Bɛɛ lɛm',
    'auth.firstname': 'Bɛɛ kaa lɛm',
    'auth.phone': 'Cɛl kaa',
    'auth.loginBtn': 'Kpɛ ɔ',
    'auth.registerBtn': 'Da la ɔ',
    'auth.logout': 'Kpalɛ',
    'auth.forgotPassword': 'Wɔŋɔ nɛ kɛtɛŋ nyɛ?',
    'auth.noAccount': 'Ka yel ɔ? Da la',
    'auth.hasAccount': 'Yel ɔ? Kpɛ',

    // Dashboard
    'dashboard.welcome': 'Akpe la le wɔŋɔ',
    'dashboard.analyses': 'Pzan kpekpekpɛ',
    'dashboard.totalAnalyses': 'Pzan kpekpekpɛ kaa gbɔŋ',
    'dashboard.lastAnalysis': 'Pzan kpekpekpɛ kulã',
    'dashboard.recentHistory': 'A kpee yel sɛŋ',
    'dashboard.quickActions': 'Pzan kpee lɛm sɛŋ',
    'dashboard.healthTips': 'Pwɛl kpee',

    // Diagnostic
    'diagnostic.title': 'Pzan kpekpekpɛ',
    'diagnostic.textTitle': 'Kpee kulã kpekpekpɛ',
    'diagnostic.photoTitle': 'Foto kulã kpekpekpɛ',
    'diagnostic.symptoms': 'Kpee lɛm',
    'diagnostic.fever': 'Sɛn kpee',
    'diagnostic.cough': 'Kaa kpee',
    'diagnostic.headache': 'Kpel kpee',
    'diagnostic.fatigue': 'Kal kpee',
    'diagnostic.nausea': 'Bɔ kpee',
    'diagnostic.jointPain': 'Lɛ kpee',
    'diagnostic.freeSymptoms': 'Pzan kpee...',
    'diagnostic.analyze': 'Pzan ɔ',
    'diagnostic.result': 'Sia',
    'diagnostic.confidence': 'Sɔŋ lɛm',
    'diagnostic.severity': 'Kpee',
    'diagnostic.recommendation': 'Sɔŋ kpee',
    'diagnostic.low': 'Kaa',
    'diagnostic.moderate': 'Bɔndɔ',
    'diagnostic.severe': 'Kpee',
    'diagnostic.critical': 'Pzan',

    // Photo
    'photo.takePhoto': 'Foto lɛm',
    'photo.importPhoto': 'Foto kpee',
    'photo.analyzing': 'Pzan ɔ sɛŋ...',
    'photo.instructions': 'Foto kpee le nyu kpee sɛŋ (sɛn, kpɛl, etc.)',

    // Chatbot
    'chatbot.title': 'AI Pzan sɔŋ kɛtɛŋ',
    'chatbot.placeholder': 'Pzan kpee le pwɛl lɛm...',
    'chatbot.send': 'Xla ɔ',
    'chatbot.welcome':
      'Akpe la le wɔŋɔ! nye AI pzan sɔŋ kɛtɛŋ. Enɛ sɔŋ ɔ le wɔŋɔ?',

    // History
    'history.title': 'Pzan kpekpekpɛ a kpee yel',
    'history.empty': 'Pzan kpekpekpɛ kaa nyɛ o.',
    'history.date': 'Nɛn kpee',
    'history.type': 'Kpee',
    'history.result': 'Sia',

    // Map
    'map.title': 'Pwɛl kpeŋa pwan',
    'map.search': 'Kpee le pwɛl kpeŋa...',
    'map.hospitals': 'Pwɛl kpeŋa pwan',
    'map.clinics': 'Sɔŋ pwan',
    'map.pharmacies': 'Sɔŋ pwan',
    'map.distance': 'Kpee',
    'map.estimate': 'Sia',
    'map.contact': 'Kpe',

    // Settings
    'settings.title': 'Tɔm pee lɛm',
    'settings.language': 'Gbe',
    'settings.notifications': 'Tɔɔ tɔn kpee',
    'settings.offline': 'Mode nyɛ',
    'settings.theme': 'Sɛn lɛm',
    'settings.about': 'Ne ŋuti',

    // Emergency
    'emergency.title': 'XEXEAME KPEE',
    'emergency.warning': '⚠️ Kpe — Xexeame kpee !',
    'emergency.message':
      'Kpee ahewo nye kpee sia nye kpee. Kpe ɖe sɔŋ kɛtɛŋ sɛŋ.',
    'emergency.findNearby': 'Kpe ɖe pwɛl kpeŋa',

    // Notification
    'notification.title': 'Tɔɔ tɔn kpee',
    'notification.empty': 'Tɔɔ tɔn kpee nyɛ o.',
    'notification.markRead': 'Se ɖe',

    // Profile
    'profile.title': 'Nye bɛɛ lɛm',
    'profile.editProfile': 'Trɔ bɛɛ lɛm',
    'profile.changePassword': 'Trɔ wɔŋɔ nɛ kɛtɛŋ',
    'profile.save': 'Xe',

    // Common
    'common.loading': 'Kpekpekpɛ ɔ sɛŋ...',
    'common.error': 'Sia wu',
    'common.success': 'Sia va',
    'common.cancel': 'Kpalɛ',
    'common.confirm': 'Se',
    'common.save': 'Xe',
    'common.back': 'Va yi',
    'common.next': 'Va yi',
    'common.search': 'Kpe',

    // Severity
    'severity.faible': 'Kaa',
    'severity.moderee': 'Bɔndɔ',
    'severity.grave': 'Kpee',
    'severity.critique': 'Pzan',
  },
};
