import { NextRequest, NextResponse } from 'next/server';
import { analyzeSymptoms, analyzePhoto } from '@/lib/diagnostic-engine';

// ─── Chat pattern matching for common medical questions ───

interface ChatPattern {
  keywords: string[];
  response: string;
}

const medicalChatPatterns: ChatPattern[] = [
  {
    keywords: ['paludisme', 'malaria', 'malariae', 'palu'],
    response:
      "**Paludisme (Malaria) au Togo**\n\nLe paludisme est la première cause de morbidité au Togo, particulièrement en saison des pluies (avril-octobre).\n\n**Symptômes principaux :**\n- Fièvre élevée intermittente (39-40°C)\n- Frissons et sueurs abondantes\n- Céphalées intenses, fatigue généralisée\n- Nausées, vomissements\n- Douleurs musculaires et articulaires\n\n**Diagnostic au Togo :**\n- **TDR** (Test de Diagnostic Rapide) — disponible partout, résultat en 15 min\n- Frottis sanguin au microscope dans les hôpitaux\n- Prise en charge **GRATUITE** pour enfants < 5 ans et femmes enceintes\n\n**Traitement :** ACT (Coartem) — première ligne\n\n**Prévention :**\n- Moustiquaires imprégnées d'insecticide\n- Traitement préventif (TPI) pour femmes enceintes\n- Destruction des gîtes larvaires\n\n**Structures :** CHU Sylvanus Olympio (Lomé) +228 22 11 11 11 | CHR Sokodé +228 44 22 22 22 | Hôpital Kara +228 66 33 33 33\n\n⚠️ En cas de fièvre élevée, consultez immédiatement. Le paludisme non traité peut être mortel.",
  },
  {
    keywords: ['fièvre', 'fievre', 'température', 'chaud', 'transpire'],
    response:
      "**Prise en charge de la fièvre au Togo**\n\n**Causes les plus fréquentes :**\n1. **Paludisme** (cause n°1, surtout saison des pluies)\n2. Infections respiratoires (grippe, bronchite)\n3. Typhoïde\n4. Dengue\n\n**Quand consulter en URGENCE :**\n- Fièvre > 39.5°C\n- Fièvre chez nourrisson < 3 mois\n- Convulsions\n- Fièvre persistante > 3 jours\n- Raideur de la nuque\n\n**Premiers gestes :**\n- Paracétamol 500mg-1g (max 4g/jour adulte)\n- Ne JAMAIS donner d'aspirine à un enfant\n- Hydratation abondante\n- Consulter pour un TDR paludisme (gratuit en centre public)\n\n⚠️ N'attendez pas : fievre élevée nécessite consultation rapide. SAMU : **117**",
  },
  {
    keywords: ['maux de tête', 'mal de tête', 'céphalée', 'migraine'],
    response:
      "**Maux de tête**\n\nCauses possibles au Togo :\n- Déshydratation (très fréquente)\n- Paludisme (toujours y penser)\n- Tension artérielle\n- Sinusite\n- Migraine\n\n**Que faire :**\n- Se reposer dans un endroit calme\n- Boire de l'eau\n- Compresse froide sur le front\n- Paracétamol si nécessaire\n\n**Consultez un médecin si :**\n- Maux de tête intenses et inhabituels\n- Persistants malgré traitement\n- Accompagnés de vision trouble ou confusion\n- Raideur de la nuque (suspect méningite)",
  },
  {
    keywords: ['grossesse', 'enceinte', 'accoucher', 'maternité', 'bébé', 'enfant'],
    response:
      "**Santé maternelle et infantile au Togo**\n\n**Grossesse :**\n- Minimum 4 consultations prénatales (CPN) — gratuites en structures publiques\n- TDR paludisme systématique à chaque CPN\n- Supplémentation fer + acide folique (gratuit)\n- Vaccination antitétanique\n\n**Signes d'alerte URGENCE :**\n- Saignements\n- Perte de liquide amniotique\n- Mouvements du bébé diminués\n- Contractions avant terme\n- Céphalées avec vision trouble\n\n**Enfant :**\n- Paludisme = 1ère cause mortalité < 5 ans\n- Prise en charge GRATUITE en structure publique\n- Vaccins PEV : BCG, DTC, Polio, Rougeole (9 mois), Fièvre Jaune (12 mois)\n\n📞 Urgence obstétricale : **SAMU 117**",
  },
  {
    keywords: ['diarrhée', 'diarrhee', 'selles', 'ventre', 'vomit', 'nausée'],
    response:
      "**Diarrhée et troubles digestifs au Togo**\n\n**Causes :**\n- Eau et aliments contaminés\n- Choléra (pendant les pluies)\n- Typhoïde\n- Gastro-entérite\n\n**Traitement essentiel :**\n- **SRO** (Sels de Réhydratation Orale) — PRIORITÉ ABSOLUE\n- Zinc\n- Allaitement maternel continu si bébé\n- Eau traitée ou bouillie\n\n**Éviter :** produits laitiers, aliments gras\n\n**Consultez si :**\n- Diarrhée > 3 jours\n- Sang dans les selles\n- Signes de déshydratation sévère\n\n⚠️ Le choléra est un risque réel au Togo pendant la saison des pluies. Prévention : eau potable, lavage des mains, hygiène alimentaire.",
  },
  {
    keywords: ['blessure', 'coupure', 'plaie', 'saignement', 'brûlure', 'brulure'],
    response:
      "**Blessures et brûlures**\n\n**Blessure mineure :**\n1. Nettoyez à l'eau propre\n2. Antiseptique\n3. Pansement stérile\n\n**Brûlure :**\n1. Eau froide pendant 15 minutes\n2. Ne percez PAS les cloques\n3. Ne mettez PAS de beurre ni dentifrice\n\n**Consultez en URGENCE si :**\n- Plaies profondes ou saignements > 10 min\n- Brûlures étendues ou profondes\n- Morsures animales\n- Corps étranger incrusté\n\nRendez-vous au centre de santé le plus proche. Vaccination antitétanique importante.",
  },
  {
    keywords: ['santé', 'sante', 'conseil', 'prévention', 'prevention', 'hygiène', 'bien-être'],
    response:
      "**Conseils de santé au Togo**\n\n1. **Hydratation** : 2L d'eau traitée par jour minimum\n2. **Alimentation** : Fruits/légumes frais, lavés à l'eau potable\n3. **Sommeil** : 7-8 heures par nuit\n4. **Exercice** : 30 min d'activité physique par jour\n5. **Vaccination** : À jour (fièvre jaune, tétanos, hépatite B)\n6. **Paludisme** : Moustiquaires imprégnées, consultation rapide en cas de fièvre\n7. **Lavage des mains** : Régulièrement, avant repas et après toilettes\n8. **Bilans de santé** : Au moins 1 fois par an",
  },
  {
    keywords: ['urgence', '112', '117', 'ambulance', 'sos', 'emergency'],
    response:
      "**Urgences médicales au Togo**\n\n**Numéros ESSENTIELS :**\n- 🚑 **SAMU : 117** (24h/24)\n- 🚔 **Police : 111**\n- 🚒 **Pompiers : 118**\n- 🏥 **CHU Sylvanus Olympio : +228 22 11 11 11**\n\n**Signes d'URGENCE VITALE — appelez le 117 :**\n- Difficulté respiratoire\n- Douleur thoracique\n- Perte de connaissance\n- Convulsions\n- Hémorragies\n- Choc allergique\n- Morsure de serpent\n\n**En attendant les secours :**\n1. Appelez le 117\n2. Allongez le patient (position latérale de sécurité)\n3. Ne donnez rien à boire ni à manger",
  },
  {
    keywords: ['vaccin', 'vaccination', 'vacciner', 'injection'],
    response:
      "**Vaccinations au Togo (PEV)**\n\n| Vaccin | Maladie | Âge |\n|---|---|---|\n| BCG | Tuberculose | Naissance |\n| DTC-HepB-Hib | Diphtérie, Tétanos, Coqueluche | 6, 10, 14 sem. |\n| VPO | Polio | 0, 6, 10, 14 sem. |\n| PCV13 | Pneumocoque | 6, 10, 14 sem. |\n| VAA | Rougeole | 9 mois |\n| FA | Fièvre Jaune | 12 mois |\n\n**Adultes** : Tétanos (rappel/10 ans), Fièvre Jaune (voyageurs), Hépatite B\n\n**Où** : Centres de Santé (gratuit enfants), CHU, campagnes nationales\n\nTous les vaccins du PEV sont GRATUITS en structure publique.",
  },
  {
    keywords: ['hôpital', 'hopital', 'centre de santé', 'lomé', 'lome', 'pharmac', 'clinique', 'trouver'],
    response:
      "**Structures de santé au Togo**\n\n**Lomé :**\n- CHU Sylvanus Olympio — +228 22 11 11 11 — 24h/24\n- Hôpital de Bè — +228 22 33 44 55 — 24h/24\n- Clinique Baptiste — +228 22 55 55 55 — 07h-22h\n\n**Autres régions :**\n- CHR Sokodé — +228 44 22 22 22\n- Hôpital Régional Kara — +228 66 33 33 33\n- CHR Atakpamé — +228 55 44 33 22\n- Hôpital Kpalimé — +228 77 11 22 33\n\n**Pharmacies (Lomé) :**\n- Pharmacie du Canal — 08h-22h\n- Pharmacie du Marché A — 07h-21h\n\n💡 Urgence ? CHU ou appelez le **SAMU 117**",
  },
  {
    keywords: ['dengue', 'choléra', 'cholera', 'typho', 'ebola', 'maladie', 'endém', 'épidém', 'épidem'],
    response:
      "**Maladies au Togo**\n\n**1. DENGUE** 🦟\n- Transmission : moustique Aedes (pique le JOUR)\n- Symptômes : fièvre brutale, douleurs articulaires, éruption\n- ⚠️ Antipaludéens INEFFICACES\n\n**2. CHOLÉRA** 💧\n- Transmission : eau et aliments contaminés\n- Symptômes : diarrhée profuse, déshydratation\n- Traitement : SRO\n\n**3. TYPHOÏDE** 🍽️\n- Transmission : eau et aliments\n- Symptômes : fièvre prolongée, maux de tête\n- Prévention : vaccination, hygiène\n\n**Prévention générale :**\n- Eau potable ou traitée\n- Lavage des mains régulier\n- Moustiquaires imprégnées\n- Éviter eaux stagnantes\n\n📞 Suspicion épidémique ? **SAMU 117**",
  },
];

function matchChatResponse(input: string): string {
  const lowerInput = input.toLowerCase();

  for (const pattern of medicalChatPatterns) {
    for (const keyword of pattern.keywords) {
      if (lowerInput.includes(keyword)) {
        return pattern.response;
      }
    }
  }

  // Default response
  return "Je suis TogoMed AI, votre assistant médical intelligent.\n\nJe peux répondre à vos questions sur :\n- 🦟 Paludisme, dengue, choléra\n- 🤒 Fièvre, maux de tête, douleurs\n- 🤰 Grossesse, santé infantile\n- 🏥 Structures de santé au Togo\n- 🆘 Urgences médicales\n- 💉 Vaccinations\n- 🩹 Blessures, brûlures\n\nPosez-moi une question spécifique pour obtenir une réponse détaillée.\n\n📞 En cas d'urgence : **SAMU 117**";
}

// ─── Route handlers ───

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, message, language } = body;
    const data = body.data;

    // Chat endpoint — accept both formats for compatibility
    if (type === 'chat') {
      const chatMessage = message || data?.message || '';
      if (!chatMessage) {
        return NextResponse.json({ response: 'Veuillez poser une question médicale.' });
      }
      const response = matchChatResponse(chatMessage);
      return NextResponse.json({ response });
    }

    // Symptom analysis endpoint
    if (type === 'symptom') {
      const { symptoms, freeText } = data || {};
      const result = analyzeSymptoms(symptoms || [], freeText || '');
      return NextResponse.json({ success: true, result });
    }

    // Photo analysis endpoint
    if (type === 'photo') {
      const imageData = data?.imageData;
      if (!imageData) {
        return NextResponse.json({ response: 'Image requise pour l\'analyse photo.' });
      }
      const result = await analyzePhoto(imageData);
      return NextResponse.json({ success: true, result });
    }

    return NextResponse.json({
      response: `Type "${type}" non supporté. Types disponibles : chat, symptom, photo.`,
    });
  } catch (error) {
    console.error('AI route error:', error);
    return NextResponse.json({
      response: 'Une erreur est survenue. Veuillez réessayer.',
    });
  }
}
