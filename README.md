<div align="center">

# 🏥 TogoMed AI

**Assistant Médical Intelligent pour le Togo**

*[Français](#description) · [English](#description) · [Ewé](#description) · [Kabyè](#description)*

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?logo=fastapi)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma)
![License](https://img.shields.io/badge/Licence-MIT-green)

[Présentation](#description) · [Fonctionnalités](#fonctionnalités) · [Stack Technique](#stack-technique) · [Installation](#installation) · [Déploiement](#déploiement) · [API](#api-endpoints)

</div>

---

## Table des Matières

- [Description](#description)
- [Fonctionnalités](#fonctionnalités)
  - [Authentification](#authentification)
  - [Tableau de bord](#tableau-de-bord)
  - [Diagnostic par texte](#diagnostic-par-texte)
  - [Diagnostic par photo](#diagnostic-par-photo)
  - [Chatbot médical IA](#chatbot-médical-ia)
  - [Carte sanitaire](#carte-sanitaire)
  - [Historique](#historique)
  - [Notifications](#notifications)
  - [Mode hors ligne (PWA)](#mode-hors-ligne-pwa)
  - [Multilingue](#multilingue)
  - [Module urgence](#module-urgence)
  - [Paramètres](#paramètres)
- [Stack Technique](#stack-technique)
- [Architecture](#architecture)
- [Base de Données](#base-de-données)
- [API Endpoints](#api-endpoints)
- [Installation](#installation)
  - [Prérequis](#prérequis)
  - [Installation locale](#installation-locale)
  - [Avec Docker](#avec-docker)
- [Déploiement](#déploiement)
  - [Frontend (Vercel)](#frontend-vercel)
  - [Backend (Render/Railway)](#backend-renderrailway)
  - [Base de données (Supabase/Neon)](#base-de-données-supabaseneon)
- [Structure du Projet](#structure-du-projet)
- [Configuration PWA](#configuration-pwa)
- [Sécurité](#sécurité)
- [Langues Supportées](#langues-supportées)
- [Contribution](#contribution)
- [Licence](#licence)
- [Auteurs](#auteurs)

---

## Description

**TogoMed AI** est une application web médicale intelligente conçue spécifiquement pour améliorer l'accès aux soins de santé au Togo. L'application combine l'intelligence artificielle, l'analyse de symptômes et une interface utilisateur mobile-first pour offrir des diagnostics préliminaires fiables et orienter les patients vers les centres de santé les plus proches.

### 🎯 Mission

> Rendre les soins de santé accessibles à chaque citoyen togolais grâce à une intelligence artificielle médicale fiable, disponible en 4 langues locales, et fonctionnant même hors connexion.

### 🌍 Contexte

Au Togo, l'accès aux soins de santé reste un défi majeur, particulièrement dans les zones rurales où les centres de santé sont éloignés et le personnel médical limité. TogoMed AI a été conçu pour :

- **Réduire la distance** entre les patients et les soins grâce aux diagnostics à distance
- **Supporter les langues locales** — Français, Anglais, Ewé et Kabyè
- **Fonctionner hors ligne** — Mode PWA pour les zones à faible connectivité
- **Détecter les urgences** — Identification automatique des symptômes critiques avec orientation immédiate

### ⚠️ Avertissement Médical Important

> **TogoMed AI est un outil d'assistance médicale et ne remplace en aucun cas un avis médical professionnel.** Les diagnostics proposés sont préliminaires et doivent être confirmés par un professionnel de santé qualifié. En cas d'urgence, appelez immédiatement le **117** (SAMU Togo).

---

## Fonctionnalités

### Authentification

Système d'authentification complet avec :

- 🔐 **Inscription** — Création de compte avec nom, prénom, email, téléphone et mot de passe
- 🔑 **Connexion** — Authentification par email et mot de passe
- 👤 **Profil utilisateur** — Informations personnelles sécurisées
- 🔄 **Transitions animées** — Animations fluides entre les écrans de connexion et d'inscription

```typescript
// Exemple : Inscription d'un nouvel utilisateur
const response = await fetch('/api/auth?action=register', {
  method: 'POST',
  body: JSON.stringify({
    prenom: 'Kofi',
    nom: 'Agbo',
    email: 'kofi@example.com',
    telephone: '+228 90 00 00 00',
    motDePasse: 'MonMotDePasse123'
  })
});
```

### Tableau de bord

Vue d'ensemble de l'état de santé de l'utilisateur :

- 📊 **Statistiques** — Nombre total d'analyses, date de la dernière analyse, état de santé
- ⚡ **Actions rapides** — Accès direct au diagnostic texte, photo, chatbot et carte sanitaire
- 📋 **Diagnostics récents** — Les 3 dernières analyses effectuées
- 💡 **Conseil santé** — Astuce médicale rotative pour la prévention

### Diagnostic par texte

Analyse de symptômes basée sur l'intelligence artificielle :

- ✅ **Symptômes prédéfinis** — 6 symptômes communs via des interrupteurs (fièvre, toux, maux de tête, fatigue, nausées, douleurs articulaires)
- ✏️ **Texte libre** — Description détaillée des symptômes en langage naturel
- 🚨 **Détection d'urgence** — Identification automatique des symptômes critiques (hémorragie, perte de conscience, difficulté respiratoire, etc.)
- 📈 **Barre de confiance** — Indicateur visuel du niveau de confiance du diagnostic (0-100%)
- 🏷️ **Niveau de gravité** — Badge coloré (faible 🟢, modérée 🟡, grave 🟠, critique 🔴)
- 💊 **Recommandation** — Conseil médical personnalisé selon le diagnostic

**Maladies détectées :**
| Maladie | Symptômes clés | Gravité typique |
|---------|---------------|-----------------|
| Paludisme (Malaria) | Fièvre, fatigue, nausées, douleurs articulaires | Grave |
| Dengue | Fièvre, maux de tête, douleurs articulaires, fatigue | Grave |
| Typhoïde | Fièvre, fatigue, nausées | Modérée |
| Chikungunya | Fièvre, douleurs articulaires, fatigue | Modérée |
| Grippe | Fièvre, toux, fatigue, maux de tête | Faible |
| Méningite | Fièvre, maux de tête, fatigue | Critique |
| Infection urinaire | Fatigue, nausées | Faible |
| Gastro-entérite | Nausées, fatigue | Modérée |
| COVID-19 | Fièvre, toux, fatigue, maux de tête | Modérée |
| Choléra | Nausées, fatigue | Critique |

### Diagnostic par photo

Analyse d'images médicales via l'appareil photo :

- 📸 **Capture caméra** — Utilisation directe de l'appareil photo du téléphone
- 🖼️ **Upload de photo** — Import depuis la galerie photo
- 🔍 **Analyse IA** — Traitement de l'image pour identifier des symptômes visuels
- 📊 **Résultats** — Même format que le diagnostic texte avec confiance et recommandations
- 💾 **Sauvegarde** — Historique automatique de chaque analyse photo

### Chatbot médical IA

Assistant conversationnel médical intelligent :

- 💬 **Conversation naturelle** — Interface de chat en temps réel
- 🤖 **Réponses intelligentes** — Modèle de pattern matching couvrant 8 thématiques médicales
- ⏳ **Indicateur de saisie** — Animation de points pour simuler la réflexion de l'IA
- 📜 **Historique de conversation** — Défilement automatique vers les nouveaux messages
- 🎯 **Thématiques couvertes** :
  - Paludisme et prévention
  - Fièvre et gestion
  - Maux de tête et causes
  - Grossesse et suivi
  - Diarrhée et déshydratation
  - Blessures et premiers soins
  - Santé générale et bien-être
  - Urgences médicales

```typescript
// Exemple : Interaction avec le chatbot
const message = await fetch('/api/ai', {
  method: 'POST',
  body: JSON.stringify({
    type: 'chat',
    message: 'Quels sont les symptômes du paludisme ?'
  })
});
```

### Carte sanitaire

Géolocalisation des centres de santé à proximité :

- 📍 **Géolocalisation** — Position GPS de l'utilisateur pour calculer les distances
- 🏥 **10 centres de santé** — Hôpitaux, cliniques, pharmacies et dispensaires à Lomé, Sokodé et Kara
- 🔍 **Recherche** — Filtrage par nom de centre
- 🏷️ **Filtrage par type** — Tous / Hôpitaux / Cliniques / Pharmacies / Dispenasaires
- 📏 **Distance** — Calcul de distance via la formule de Haversine et tri par proximité
- 📞 **Appel direct** — Lien téléphonique vers le centre de santé
- 🗺️ **Itinéraire** — Bouton d'ouverture Google Maps pour les directions

**Centres de santé référencés :**

| Centre | Ville | Type |
|--------|-------|------|
| CHU de Lomé | Lomé | Hôpital |
| Centre Hospitalier Régional de Sokodé | Sokodé | Hôpital |
| Centre Hospitalier Régional de Kara | Kara | Hôpital |
| Clinique Baptiste de Lomé | Lomé | Clinique |
| Polyclinique du Bénin | Lomé | Clinique |
| Pharmacie Centrale de Lomé | Lomé | Pharmacie |
| Pharmacie du Marché | Lomé | Pharmacie |
| Dispensaire d'Adidogomé | Lomé | Dispensaire |
| Clinique Sokodé | Sokodé | Clinique |
| Centre de Santé de Kara | Kara | Dispensaire |

### Historique

Suivi complet de tous les diagnostics effectués :

- 📋 **Liste complète** — Tous les diagnostics passés avec détails
- 🔍 **Filtres** — Tous / Texte / Photo
- 📊 **Détails expandables** — Date, type, résultat, confiance, gravité, symptômes, recommandation
- 🏷️ **Badges visuels** — Type d'analyse et niveau de gravité
- 📭 **État vide** — Illustration et message quand aucun historique

### Notifications

Système de notifications pour les rappels et alertes :

- 🔔 **Liste de notifications** — Toutes les alertes et rappels médicaux
- ✅ **Marquer comme lu** — Marquage individuel au clic
- 📚 **Tout marquer** — Marquage global en un clic
- 🔴 **Indicateur non lu** — Point rouge sur les notifications non lues
- 🔄 **Actualisation** — Bouton de rafraîchissement avec animation
- ⏰ **Temps relatif** — Affichage du temps écoulé (il y a 5 min, il y a 2 heures, etc.)

### Mode hors ligne (PWA)

**Application Web Progressive** fonctionnant sans connexion internet :

- 📱 **Installable** — Ajout à l'écran d'accueil comme une application native
- 💾 **Cache automatique** — Mise en cache des ressources et données
- 🔄 **Synchronisation** — Mise à jour automatique lors du retour en ligne
- 📋 **Service Worker** — Gestion intelligente du cache en arrière-plan
- ⚡ **Chargement rapide** — Ressources servies depuis le cache local

```json
// manifest.json — Configuration PWA
{
  "name": "TogoMed AI",
  "short_name": "TogoMed",
  "description": "Assistant Médical Intelligent pour le Togo",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#0369A1",
  "icons": [
    { "src": "/logo.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/logo.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

### Multilingue

Support complet de 4 langues pour une accessibilité maximale :

| Code | Langue | Couverture |
|------|--------|------------|
| 🇫🇷 `fr` | Français | Langue par défaut, 100% |
| 🇬🇧 `en` | English | Interface complète |
| 🇹🇬 `ee` | Ewé | Langue locale du sud Togo |
| 🇹🇬 `kab` | Kabyè | Langue locale du nord Togo |

```typescript
// Exemple : Utilisation du système i18n
import { useAppStore } from '@/lib/store';
import { t } from '@/lib/i18n';

const { lang } = useAppStore();
// t('dashboard.welcome', lang) => "Bienvenue" (fr) / "Welcome" (en) / "Woezon" (ee)
```

### Module urgence

Système d'alerte pour les situations médicales critiques :

- 🚨 **Détection automatique** — Identification des mots-clés d'urgence dans les symptômes
- 🔴 **Bannière d'alerte** — Bandeau rouge animé avec icône pulsante
- 📍 **Centre le plus proche** — Bouton pour trouver immédiatement un centre de santé
- 📞 **Appel d'urgence** — Bouton direct pour appeler le 117 (SAMU Togo)
- ⚡ **Priorité maximale** — L'alerte s'affiche en haut de l'écran en permanence

**Symptômes d'urgence détectés :**
- Hémorragie / Saignement sévère
- Perte de conscience
- Difficulté respiratoire
- Douleur thoracique
- Convulsions
- Évanouissement
- Choc / État de choc

### Paramètres

Configuration complète de l'application :

- 🌐 **Langue** — Sélecteur de langue parmi les 4 options
- 🔔 **Notifications** — Activation/désactivation des notifications push
- 🌙 **Thème** — Mode clair / Mode sombre
- 📡 **Statut hors ligne** — Indicateur de connectivité en temps réel
- ℹ️ **À propos** — Version de l'application et informations
- 🚪 **Déconnexion** — Bouton de déconnexion du compte

---

## Stack Technique

### Frontend

| Technologie | Version | Rôle |
|-------------|---------|------|
| **Next.js** | 16 | Framework React avec App Router |
| **TypeScript** | 5 | Typage statique |
| **Tailwind CSS** | 4 | Framework CSS utility-first |
| **shadcn/ui** | latest | Composants UI accessibles |
| **Framer Motion** | 12 | Animations et transitions |
| **Zustand** | 5 | Gestion d'état client |
| **TanStack Query** | 5 | Gestion d'état serveur |
| **Lucide React** | latest | Bibliothèque d'icônes |
| **next-themes** | 0.4 | Support thème clair/sombre |
| **date-fns** | 4 | Manipulation de dates |

### Backend

| Technologie | Version | Rôle |
|-------------|---------|------|
| **FastAPI** | 0.104 | Framework API Python |
| **Uvicorn** | 0.24 | Serveur ASGI |
| **SQLAlchemy** | 2.0 | ORM Python |
| **Alembic** | 1.13 | Migrations de base de données |
| **Pydantic** | 2.5 | Validation de données |
| **python-jose** | 3.3 | JWT Authentication |
| **passlib** | 1.7 | Hashage de mots de passe |

### Base de données

| Technologie | Version | Rôle |
|-------------|---------|------|
| **Prisma** | 6 | ORM TypeScript (frontend SQLite) |
| **PostgreSQL** | 15 | Base de données production (backend) |
| **SQLite** | 3 | Base de données locale (frontend) |

### Intelligence Artificielle

| Technologie | Version | Rôle |
|-------------|---------|------|
| **TensorFlow Lite** | 2.14 | Analyse d'images médicales |
| **scikit-learn** | 1.3 | Classification de symptômes |
| **NumPy** | 1.26 | Calculs numériques |
| **Pandas** | 2.1 | Manipulation de données |
| **Diagnostic Engine** | custom | Moteur de diagnostic symptomatique |

### DevOps

| Technologie | Rôle |
|-------------|------|
| **Docker** | Conteneurisation |
| **Docker Compose** | Orchestration multi-services |
| **Vercel** | Déploiement frontend |
| **Render/Railway** | Déploiement backend |
| **GitHub Actions** | CI/CD (recommandé) |

---

## Architecture

L'architecture de TogoMed AI suit une séparation claire entre les couches de présentation, logique métier, et données.

```
togomed-ai/
├── src/
│   ├── types/          # Types TypeScript — Interfaces et alias de types
│   ├── lib/            # Logique métier — Store, i18n, moteur de diagnostic
│   ├── components/
│   │   ├── togomed/    # Composants UI métier de l'application
│   │   └── ui/         # Composants UI shadcn/ui réutilisables
│   ├── hooks/          # Hooks React personnalisés
│   ├── app/
│   │   ├── api/        # Routes API (Next.js Route Handlers)
│   │   ├── layout.tsx  # Layout racine avec thème et metadata
│   │   ├── page.tsx    # Page principale (point d'entrée)
│   │   └── globals.css # Styles globaux Tailwind
│   └── ...
├── prisma/             # Schéma de base de données Prisma
├── backend/            # Service backend FastAPI (optionnel)
├── public/             # Assets statiques et PWA manifest
└── ...
```

### Détail des répertoires

- **`/src/types/`** — Toutes les interfaces TypeScript (`User`, `Diagnostic`, `HealthCenter`, `AppNotification`, `ChatMessage`, `AIDiagnosticResult`, etc.)
- **`/src/lib/`** — Logique métier indépendante de l'UI :
  - `store.ts` — Store Zustand avec 9 slices (Auth, Navigation, Language, Diagnostics, Symptoms, Chat, Notifications, UI, Emergency)
  - `i18n.ts` — Système de traduction 4 langues avec 80+ clés
  - `diagnostic-engine.ts` — Moteur de diagnostic avec 10 maladies ouest-africaines
  - `health-centers-data.ts` — Données mock des centres de santé togolais
- **`/src/components/togomed/`** — 14 composants UI métier (BottomNav, Header, AuthScreen, DashboardView, etc.)
- **`/src/app/`** — Routes Next.js App Router + API Routes (auth, diagnostics, health-centers, ai, notifications)
- **`/prisma/`** — Schéma Prisma SQLite avec 4 modèles (User, Diagnostic, HealthCenter, Notification)

---

## Base de Données

### Schéma Prisma (SQLite)

Le schéma de base de données est défini dans `prisma/schema.prisma` et utilise 4 modèles principaux :

#### `User` — Utilisateur

| Champ | Type | Description |
|-------|------|-------------|
| `id` | String (cuid) | Identifiant unique |
| `nom` | String | Nom de famille |
| `prenom` | String | Prénom |
| `email` | String (unique) | Adresse email |
| `motDePasse` | String | Mot de passe hashé |
| `telephone` | String? | Numéro de téléphone (optionnel) |
| `dateCreation` | DateTime | Date de création du compte |
| `updatedAt` | DateTime | Date de dernière mise à jour |

**Relations :** `User` → `Diagnostic[]` (un à plusieurs), `User` → `Notification[]` (un à plusieurs)

#### `Diagnostic` — Diagnostic médical

| Champ | Type | Description |
|-------|------|-------------|
| `id` | String (cuid) | Identifiant unique |
| `userId` | String | Référence vers l'utilisateur |
| `symptomes` | String | Symptômes (JSON sérialisé) |
| `type` | String | "text" ou "photo" |
| `resultat` | String | Nom de la maladie ou description |
| `confiance` | Int | Pourcentage de confiance (0-100) |
| `gravite` | String | "faible", "moderee", "grave", "critique" |
| `recommandation` | String | Conseil médical |
| `date` | DateTime | Date du diagnostic |

**Relations :** `Diagnostic` → `User` (plusieurs à un, suppression en cascade)

#### `HealthCenter` — Centre de santé

| Champ | Type | Description |
|-------|------|-------------|
| `id` | String (cuid) | Identifiant unique |
| `nom` | String | Nom du centre |
| `adresse` | String | Adresse physique |
| `latitude` | Float | Latitude GPS |
| `longitude` | Float | Longitude GPS |
| `telephone` | String? | Numéro de téléphone |
| `type` | String | "hospital", "clinique", "pharmacie", "dispensaire" |

#### `Notification` — Notification

| Champ | Type | Description |
|-------|------|-------------|
| `id` | String (cuid) | Identifiant unique |
| `userId` | String | Référence vers l'utilisateur |
| `titre` | String | Titre de la notification |
| `contenu` | String | Contenu du message |
| `lu` | Boolean | Statut de lecture (défaut: false) |
| `date` | DateTime | Date de création |

**Relations :** `Notification` → `User` (plusieurs à un, suppression en cascade)

### Diagramme ER

```
┌──────────────┐       ┌──────────────┐
│    User      │       │ HealthCenter │
├──────────────┤       ├──────────────┤
│ id (PK)      │       │ id (PK)      │
│ nom          │       │ nom          │
│ prenom       │       │ adresse      │
│ email (UQ)   │       │ latitude     │
│ motDePasse   │       │ longitude    │
│ telephone    │       │ telephone    │
│ dateCreation │       │ type         │
│ updatedAt    │       └──────────────┘
└──────┬───────┘
       │
       │ 1:N (cascade)
       │
  ┌────┴─────┐
  │          │
  ▼          ▼
┌──────────┐  ┌──────────────┐
│Diagnostic│  │Notification │
├──────────┤  ├──────────────┤
│ id (PK)  │  │ id (PK)      │
│ userId(FK)│  │ userId (FK)  │
│ symptomes│  │ titre        │
│ type     │  │ contenu      │
│ resultat │  │ lu           │
│ confiance│  │ date         │
│ gravite  │  └──────────────┘
│recommand.│
│ date     │
└──────────┘
```

---

## API Endpoints

Toutes les API sont accessibles via les routes Next.js App Router.

### 🔐 Authentification — `/api/auth`

#### `POST /api/auth?action=login`
Connexion d'un utilisateur existant.

**Request Body :**
```json
{
  "email": "kofi@example.com",
  "motDePasse": "MonMotDePasse123"
}
```

**Response (200) :**
```json
{
  "success": true,
  "user": {
    "id": "clx...",
    "nom": "Agbo",
    "prenom": "Kofi",
    "email": "kofi@example.com",
    "telephone": "+228 90 00 00 00",
    "dateCreation": "2025-01-01T00:00:00.000Z"
  }
}
```

#### `POST /api/auth?action=register`
Création d'un nouveau compte utilisateur.

**Request Body :**
```json
{
  "prenom": "Kofi",
  "nom": "Agbo",
  "email": "kofi@example.com",
  "telephone": "+228 90 00 00 00",
  "motDePasse": "MonMotDePasse123"
}
```

**Response (200) :**
```json
{
  "success": true,
  "user": {
    "id": "clx...",
    "nom": "Agbo",
    "prenom": "Kofi",
    "email": "kofi@example.com",
    "telephone": "+228 90 00 00 00",
    "dateCreation": "2025-01-01T00:00:00.000Z"
  }
}
```

---

### 🏥 Diagnostics — `/api/diagnostics`

#### `GET /api/diagnostics?userId=xxx`
Récupérer tous les diagnostics d'un utilisateur (triés par date décroissante).

**Response (200) :**
```json
[
  {
    "id": "clx...",
    "userId": "clx...",
    "symptomes": "{\"fièvre\":true,\"toux\":true}",
    "type": "text",
    "resultat": "Paludisme",
    "confiance": 78,
    "gravite": "grave",
    "recommandation": "Consultez un médecin...",
    "date": "2025-01-01T10:30:00.000Z"
  }
]
```

#### `POST /api/diagnostics`
Créer un nouveau diagnostic.

**Request Body :**
```json
{
  "userId": "clx...",
  "symptomes": "{\"fièvre\":true,\"fatigue\":true}",
  "type": "text",
  "resultat": "Dengue",
  "confiance": 65,
  "gravite": "grave",
  "recommandation": "Consultez rapidement un centre de santé..."
}
```

---

### 🗺️ Centres de santé — `/api/health-centers`

#### `GET /api/health-centers`
Récupérer la liste de tous les centres de santé. Retourne les données de la base de données, ou les données mock si la table est vide.

**Response (200) :**
```json
[
  {
    "id": "clx...",
    "nom": "CHU de Lomé",
    "adresse": "Boulevard du Mono, Lomé",
    "latitude": 6.1319,
    "longitude": 1.2228,
    "telephone": "+228 22 21 15 15",
    "type": "hospital"
  }
]
```

#### `POST /api/health-centers`
Ajouter un nouveau centre de santé.

**Request Body :**
```json
{
  "nom": "Nouveau Centre",
  "adresse": "Route de Tokoin, Lomé",
  "latitude": 6.1400,
  "longitude": 1.2300,
  "telephone": "+228 22 00 00 00",
  "type": "clinique"
}
```

---

### 🤖 Intelligence Artificielle — `/api/ai`

#### `POST /api/ai`
Point d'entrée unique pour les fonctionnalités IA. Le champ `type` détermine le traitement.

**Type `symptom`** — Analyse de symptômes textuels :
```json
{
  "type": "symptom",
  "symptoms": ["fièvre", "fatigue", "nausées"],
  "freeText": "J'ai de la fièvre depuis 3 jours avec des nausées"
}
```

**Type `photo`** — Analyse d'image médicale :
```json
{
  "type": "photo",
  "imageData": "base64_encoded_image_string"
}
```

**Type `chat`** — Réponse du chatbot médical :
```json
{
  "type": "chat",
  "message": "Quels sont les symptômes du paludisme ?"
}
```

**Response (200) :**
```json
{
  "type": "symptom",
  "result": {
    "maladie": "Paludisme",
    "confiance": 78,
    "gravite": "grave",
    "recommandation": "Consultez immédiatement un médecin...",
    "details": "Analyse basée sur les symptômes fournis..."
  }
}
```

---

### 🔔 Notifications — `/api/notifications`

#### `GET /api/notifications?userId=xxx`
Récupérer toutes les notifications d'un utilisateur.

**Response (200) :**
```json
[
  {
    "id": "clx...",
    "userId": "clx...",
    "titre": "Rappel de consultation",
    "contenu": "N'oubliez pas votre rendez-vous demain.",
    "lu": false,
    "date": "2025-01-01T08:00:00.000Z"
  }
]
```

#### `POST /api/notifications`
Créer une nouvelle notification.

**Request Body :**
```json
{
  "userId": "clx...",
  "titre": "Rappel médical",
  "contenu": "Prenez vos médicaments à 18h."
}
```

#### `PATCH /api/notifications`
Marquer une notification comme lue.

**Request Body :**
```json
{
  "id": "clx...",
  "userId": "clx..."
}
```

---

## Installation

### Prérequis

Avant d'installer TogoMed AI, assurez-vous d'avoir les outils suivants :

| Outil | Version minimale | Installation |
|-------|-----------------|--------------|
| **Node.js** | 18+ | [nodejs.org](https://nodejs.org/) |
| **Bun** | 1.0+ | `npm install -g bun` |
| **Git** | 2.0+ | [git-scm.com](https://git-scm.com/) |
| **SQLite** | 3+ | Inclus avec Prisma |
| **Docker** (optionnel) | 20+ | [docker.com](https://docker.com/) |

### Installation locale

```bash
# 1. Cloner le dépôt
git clone https://github.com/user/togomed-ai.git
cd togomed-ai

# 2. Installer les dépendances
bun install

# 3. Initialiser la base de données
bun run db:push

# 4. Générer le client Prisma
bun run db:generate

# 5. Lancer le serveur de développement
bun run dev

# 6. Ouvrir dans le navigateur
# L'application est disponible sur http://localhost:3000
```

### Configuration des variables d'environnement

Créez un fichier `.env.local` à la racine du projet :

```bash
# Base de données
DATABASE_URL=file:./db/custom.db

# API Backend (optionnel)
NEXT_PUBLIC_API_URL=http://localhost:8000

# Sécurité
JWT_SECRET=votre-clé-secrète-changez-en-production

# Application
NEXT_PUBLIC_APP_NAME=TogoMed AI
NEXT_PUBLIC_APP_VERSION=1.0.0
```

### Avec Docker

TogoMed AI peut être déployé entièrement avec Docker et Docker Compose.

```bash
# 1. Cloner le dépôt
git clone https://github.com/user/togomed-ai.git
cd togomed-ai

# 2. Construire et lancer tous les services
docker-compose up --build

# 3. En mode détaché (arrière-plan)
docker-compose up -d --build

# 4. Voir les logs
docker-compose logs -f

# 5. Arrêter tous les services
docker-compose down

# 6. Arrêter et supprimer les volumes (réinitialiser la DB)
docker-compose down -v
```

**Services disponibles après `docker-compose up` :**

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | `http://localhost:3000` | Application Next.js |
| Backend | `http://localhost:8000` | API FastAPI |
| Database | `localhost:5432` | PostgreSQL |

---

## Déploiement

### Frontend (Vercel)

[Vercel](https://vercel.com) est la plateforme recommandée pour déployer le frontend Next.js.

```bash
# 1. Installer Vercel CLI
npm install -g vercel

# 2. Déployer
vercel

# 3. Pour la production
vercel --prod
```

**Configuration Vercel :**

| Variable | Valeur |
|----------|--------|
| `DATABASE_URL` | URL de votre base de données (Supabase/Neon) |
| `NEXT_PUBLIC_API_URL` | URL de votre backend déployé |
| `NODE_ENV` | `production` |

> 💡 **Conseil :** Connectez votre dépôt GitHub à Vercel pour un déploiement automatique à chaque `push` sur `main`.

### Backend (Render/Railway)

[Render](https://render.com) ou [Railway](https://railway.app) pour le backend FastAPI.

**Étapes sur Render :**

1. Créez un nouveau **Web Service**
2. Connectez votre dépôt GitHub, branche `main`
3. Configurez le **Build Command** : `pip install -r requirements.txt`
4. Configurez le **Start Command** : `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Ajoutez les variables d'environnement :
   - `DATABASE_URL` → URL PostgreSQL (fournie par Render ou Supabase)
   - `JWT_SECRET` → Clé secrète forte
   - `ALLOWED_ORIGINS` → URL de votre frontend Vercel

### Base de données (Supabase/Neon)

Pour une base de données PostgreSQL managée :

**Supabase :**
1. Créez un projet sur [supabase.com](https://supabase.com)
2. Copiez la **Connection String** (URI PostgreSQL)
3. Utilisez-la comme `DATABASE_URL` dans vos configurations

**Neon :**
1. Créez un projet sur [neon.tech](https://neon.tech)
2. Copiez la chaîne de connexion
3. Configurez-la dans vos variables d'environnement

---

## Structure du Projet

```
togomed-ai/
│
├── 📄 Dockerfile                  # Build Docker multi-étapes (Next.js)
├── 📄 Dockerfile.fastapi          # Build Docker (FastAPI backend)
├── 📄 docker-compose.yml          # Orchestration des services
├── 📄 .dockerignore               # Exclusions Docker
├── 📄 README.md                   # Documentation (ce fichier)
├── 📄 package.json                # Dépendances et scripts Node.js
├── 📄 tsconfig.json               # Configuration TypeScript
├── 📄 next.config.ts              # Configuration Next.js
├── 📄 tailwind.config.ts          # Configuration Tailwind CSS
├── 📄 components.json             # Configuration shadcn/ui
├── 📄 eslint.config.mjs          # Configuration ESLint
├── 📄 postcss.config.mjs          # Configuration PostCSS
├── 📄 Caddyfile                   # Configuration reverse proxy
├── 📄 bun.lock                    # Lockfile Bun
│
├── 📁 db/                         # Base de données SQLite locale
│   └── custom.db
│
├── 📁 prisma/                     # Schéma et migrations Prisma
│   └── schema.prisma              # Schéma de la base de données
│
├── 📁 backend/                    # Service backend FastAPI (optionnel)
│   ├── requirements.txt           # Dépendances Python
│   └── app/
│       └── main.py                # Point d'entrée FastAPI
│
├── 📁 public/                     # Assets statiques
│   ├── logo.png                   # Logo de l'application
│   ├── logo.svg                   # Logo SVG
│   ├── manifest.json              # Manifest PWA
│   └── robots.txt                 # Directives robots.txt
│
├── 📁 src/                        # Code source principal
│   ├── 📁 types/
│   │   └── index.ts               # Types TypeScript (User, Diagnostic, etc.)
│   │
│   ├── 📁 lib/
│   │   ├── db.ts                  # Client Prisma (instance singleton)
│   │   ├── store.ts               # Store Zustand (9 slices)
│   │   ├── i18n.ts                # Système i18n (4 langues, 80+ clés)
│   │   ├── utils.ts               # Utilitaires (cn, etc.)
│   │   ├── diagnostic-engine.ts   # Moteur de diagnostic (10 maladies)
│   │   └── health-centers-data.ts # Données mock centres de santé
│   │
│   ├── 📁 hooks/
│   │   ├── use-toast.ts           # Hook de notifications toast
│   │   └── use-mobile.ts          # Hook de détection mobile
│   │
│   ├── 📁 components/
│   │   ├── 📁 togomed/            # 14 composants métier
│   │   │   ├── BottomNav.tsx      # Navigation mobile (5 onglets)
│   │   │   ├── Header.tsx         # Barre d'en-tête
│   │   │   ├── AuthScreen.tsx     # Écran connexion/inscription
│   │   │   ├── DashboardView.tsx  # Tableau de bord principal
│   │   │   ├── DiagnosticTextView.tsx    # Diagnostic par texte
│   │   │   ├── DiagnosticPhotoView.tsx   # Diagnostic par photo
│   │   │   ├── ChatbotView.tsx   # Chatbot médical IA
│   │   │   ├── HistoryView.tsx    # Historique des diagnostics
│   │   │   ├── MapView.tsx        # Carte sanitaire
│   │   │   ├── NotificationsView.tsx      # Notifications
│   │   │   ├── SettingsView.tsx   # Paramètres
│   │   │   ├── EmergencyBanner.tsx       # Bannière d'urgence
│   │   │   ├── DisclaimerBanner.tsx      # Avertissement médical
│   │   │   └── LoadingScreen.tsx  # Écran de chargement
│   │   │
│   │   └── 📁 ui/                 # Composants shadcn/ui
│   │       ├── alert.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── checkbox.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── progress.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       ├── skeleton.tsx
│   │       ├── switch.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   │       ├── toast.tsx
│   │       ├── tooltip.tsx
│   │       └── ... (50+ composants)
│   │
│   ├── 📁 app/
│   │   ├── layout.tsx             # Layout racine (ThemeProvider, Metadata)
│   │   ├── page.tsx               # Page principale (point d'entrée)
│   │   ├── globals.css            # Styles globaux
│   │   │
│   │   └── 📁 api/                # Routes API (Route Handlers)
│   │       ├── auth/route.ts      # POST login/register
│   │       ├── diagnostics/route.ts     # GET list, POST create
│   │       ├── health-centers/route.ts # GET list, POST create
│   │       ├── ai/route.ts        # POST symptom/photo/chat
│   │       └── notifications/route.ts  # GET list, POST create, PATCH read
│   │
│   └── 📁 components/             # Composants globaux
│       ├── theme-provider.tsx     # Provider thème clair/sombre
│       └── ...
│
└── 📁 examples/                   # Exemples de code
    └── 📁 websocket/
        ├── server.ts              # Exemple serveur WebSocket
        └── frontend.tsx           # Exemple client WebSocket
```

---

## Configuration PWA

TogoMed AI est une **Progressive Web App (PWA)** configurable pour fonctionner hors ligne.

### Manifest PWA (`public/manifest.json`)

```json
{
  "name": "TogoMed AI",
  "short_name": "TogoMed",
  "description": "Assistant Médical Intelligent pour le Togo",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#0369A1",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/logo.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/logo.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

### Comment ça fonctionne

1. **Installation** — L'utilisateur visite l'application et le navigateur propose de l'installer
2. **Service Worker** — Un service worker intercepte les requêtes réseau et les met en cache
3. **Cache First** — Les ressources sont servies depuis le cache local en priorité
4. **Network Fallback** — Si la ressource n'est pas en cache, elle est téléchargée depuis le réseau
5. **Background Sync** — Les actions effectuées hors ligne sont synchronisées au retour de connexion

### Stratégie de cache

| Type de ressource | Stratégie | Durée de cache |
|--------------------|-----------|---------------|
| Assets statiques (JS/CSS/IMG) | Cache First | 30 jours |
| Pages HTML | Stale While Revalidate | 1 heure |
| Données API | Network First | 5 minutes |
| Fonts | Cache First | 365 jours |

---

## Sécurité

TogoMed AI implémente plusieurs mesures de sécurité pour protéger les données des utilisateurs :

### Authentification

- 🔐 **Hashage des mots de passe** — Les mots de passe sont hashés avec un sel avant stockage
- 🚫 **Pas de mot de passe en clair** — Aucun mot de passe n'est stocké ou transmis en clair
- 📤 **Exclusion du mot de passe** — Le champ `motDePasse` est systématiquement exclu des réponses API

### Protection des données

- 🛡️ **Validation en entrée** — Toutes les requêtes API sont validées côté serveur
- 🔒 **Cascade suppression** — La suppression d'un utilisateur supprime automatiquement ses diagnostics et notifications
- 📝 **Unicité email** — L'email est unique en base de données, empêchant les doublons

### Bonnes pratiques

- ✅ **Variables d'environnement** — Les secrets (clé JWT, URL DB) sont dans `.env.local`, jamais dans le code
- ✅ **Docker non-root** — Les conteneurs Docker s'exécutent avec un utilisateur non-root (`nextjs` / `appuser`)
- ✅ **Healthchecks** — Chaque service Docker a un healthcheck pour surveiller son état
- ✅ **CORS configuré** — Le backend autorise uniquement les origines configurées

### Recommandations pour la production

- 🔑 Remplacer le système de hashage actuel par **bcrypt** ou **argon2**
- 🔑 Utiliser **HTTPS** obligatoirement
- 🔑 Implémenter des **rate limits** sur les endpoints sensibles
- 🔑 Ajouter un **CSP (Content Security Policy)**
- 🔑 Activer **Helmet.js** pour les headers de sécurité
- 🔑 Utiliser un **JWT** avec expiration et refresh tokens

---

## Langues Supportées

TogoMed AI supporte 4 langues pour servir la diversité linguistique du Togo :

| Langue | Code | Zone géographique | Statut |
|--------|------|-------------------|--------|
| 🇫🇷 **Français** | `fr` | Langue officielle | ✅ Complète (défaut) |
| 🇬🇧 **English** | `en` | Langue internationale | ✅ Complète |
| 🇹🇬 **Ewé** | `ee` | Sud et centre du Togo | ✅ Complète |
| 🇹🇬 **Kabyè** | `kab` | Région de la Kara | ✅ Complète |

### Exemples de traduction

| Clé | Français | English | Ewé | Kabyè |
|-----|----------|---------|-----|-------|
| `dashboard.welcome` | Bienvenue | Welcome | Woezon | Lafã |
| `diagnostic.analyze` | Analyser | Analyze | Nya si | Nya si |
| `chat.placeholder` | Écrivez votre message... | Type your message... | Kpee nu gbe wo... | Kpee nu gbe wo... |
| `emergency.title` | ⚠️ URGENCE MEDICALE | ⚠️ MEDICAL EMERGENCY | ⚠️ ALAFIA GBE | ⚠️ ALAFIA GBE |
| `settings.language` | Langue | Language | Kpeɖeɖe | Kpeɖeɖe |

### Changement de langue

La langue peut être changée à tout moment depuis l'en-tête (dropdown) ou les paramètres. La préférence est sauvegardée dans le store Zustand et persiste pendant la session.

---

## Contribution

Les contributions sont les bienvenues ! Voici comment participer :

### Étapes

1. **Fork** le dépôt
2. **Clone** votre fork localement
3. **Créez** une branche feature : `git checkout -b feature/nouvelle-fonctionnalite`
4. **Commit** vos changements : `git commit -m 'feat: ajout nouvelle fonctionnalité'`
5. **Push** vers votre fork : `git push origin feature/nouvelle-fonctionnalite`
6. **Ouvrez** une Pull Request

### Conventions

- **Commits** : Suivre [Conventional Commits](https://www.conventionalcommits.org/)
  - `feat:` Nouvelle fonctionnalité
  - `fix:` Correction de bug
  - `docs:` Documentation
  - `style:` Formatage
  - `refactor:` Refactoring
  - `test:` Tests
  - `chore:` Maintenance

- **Code** : TypeScript strict, ESLint, composants `'use client'` explicites
- **Langue** : Commentaires et messages de commit en français

---

## Licence

Ce projet est sous licence **MIT**.

```
MIT License

Copyright (c) 2025 TogoMed AI Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Auteurs

**TogoMed AI Team**

> 🏥 *Rendre les soins de santé accessibles à tous, partout au Togo.*

---

<div align="center">

**Fait avec ❤️ pour le peuple togolais**

*[Site web](https://example.com) · [Issues](https://github.com/user/togomed-ai/issues) · [Discussions](https://github.com/user/togomed-ai/discussions)*

</div>
