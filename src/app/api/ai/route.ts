import { NextRequest, NextResponse } from 'next/server';
import { analyzeSymptoms, analyzePhoto } from '@/lib/diagnostic-engine';

// ─── Chat pattern matching for common medical questions (French) ───

interface ChatPattern {
  keywords: string[];
  response: string;
}

const medicalChatPatterns: ChatPattern[] = [
  {
    keywords: ['paludisme', 'malaria', 'malariae', 'palu'],
    response:
      "Le paludisme est une maladie grave causée par un parasite transmis par les moustiques Anophèles. Symptômes courants : fièvre élevée, frissons, maux de tête, douleurs musculaires, nausées. Au Togo, le paludisme est endémique. Il est essentiel de consulter un centre de santé pour un Test de Diagnostic Rapide (TDR). Le traitement repose sur les ACT (Combinaisons Thérapeutiques à base d'Artémisinine). En prévention : utilisation de moustiquaires imprégnées, repellents, et prophylaxie.",
  },
  {
    keywords: ['fièvre', 'fievre', 'température', 'chaud', 'transpire'],
    response:
      "La fièvre (température corporelle supérieure à 38°C) est un symptôme fréquent qui peut indiquer de nombreuses conditions. Causes courantes au Togo : paludisme, typhoïde, grippe, COVID-19, dengue. Mesures immédiates : buvez beaucoup d'eau, reposez-vous, prenez du paracétamol. Consultez un médecin si la fièvre dépasse 39°C, persiste plus de 3 jours, ou s'accompagne de symptômes graves. Ne prenez pas d'antibiotiques sans ordonnance médicale.",
  },
  {
    keywords: ['maux de tête', 'mal de tête', 'céphalée', 'tête', 'migraine'],
    response:
      "Les maux de tête sont très fréquents. Causes possibles : déshydratation, tension, sinusite, paludisme, hypertension. Conseils : reposez-vous dans un endroit calme, buvez de l'eau, appliquez une compresse froide sur le front. Prenez du paracétamol si nécessaire. Consultez un médecin si les maux de tête sont intenses et inhabituels, persistent, ou s'accompagnent de vision trouble, confusion, ou raideur de la nuque.",
  },
  {
    keywords: ['grossesse', 'enceinte', 'enceinte', 'bébé', 'enfant', 'accouchement'],
    response:
      "Pendant la grossesse, il est important de consulter régulièrement un professionnel de santé. Consultations prénatales recommandées : au moins 4 consultations pendant la grossesse. Signes d'alerte : saignements, douleurs pelviennes intenses, fièvre, perte de liquide amniotique, absence de mouvements du bébé. Vaccinations à jour (tétanos), supplémentation en fer et acide folique. Évitez l'automédication. Les centres de santé maternelle au Togo offrent des consultations prénatales gratuites ou à faible coût.",
  },
  {
    keywords: ['diarrhée', 'diarrhee', 'selles', 'ventre', 'maux de ventre', 'vomit'],
    response:
      "La diarrhée peut être causée par des infections (bactéries, virus, parasites), une intoxication alimentaire, ou l'eau contaminée. Au Togo, la gastro-entérite et le choléra sont des risques réels. Traitement essentiel : réhydratation orale avec SRO (Sels de Réhydratation Orale). Buvez de l'eau traitée ou bouillie. Évitez les produits laitiers et les aliments gras. Consultez un médecin si la diarrhée dure plus de 3 jours, s'il y a du sang dans les selles, ou des signes de déshydratation sévère.",
  },
  {
    keywords: ['blessure', 'coupure', 'plaie', 'saignement', 'brûlure', 'brulure'],
    response:
      "Pour une blessure mineure : nettoyez à l'eau propre, appliquez un antiseptique, couvrez d'un pansement stérile. Pour les brûlures : passez sous l'eau froide pendant 15 minutes, ne percez pas les cloques. Consultez un médecin pour : plaies profondes, saignements qui ne s'arrêtent pas après 10 min de pression, brûlures étendues ou profondes, morsures animales, corps étranger incrusté. La vaccination antitétanique est importante. Rendez-vous dans un dispensaire ou un centre de santé le plus proche.",
  },
  {
    keywords: ['santé', 'sante', 'conseil', 'prévention', 'prevention', 'hygiène', 'bien-être', 'bien etre'],
    response:
      "Conseils de santé générale pour le Togo :\n\n1. Hydratation : Buvez au moins 2L d'eau traitée par jour.\n2. Alimentation : Mangez des fruits et légumes frais, lavés à l'eau potable.\n3. Sommeil : Visez 7-8 heures de sommeil par nuit.\n4. Exercice : 30 minutes d'activité physique modérée par jour.\n5. Vaccinations : Assurez-vous d'être à jour (fièvre jaune, tétanos, hépatite B).\n6. Paludisme : Utilisez des moustiquaires imprégnées d'insecticide.\n7. Lavage des mains : Fréquemment, surtout avant les repas et après les toilettes.\n8. Consultations régulières : Visitez un centre de santé pour des bilans de santé annuels.",
  },
  {
    keywords: ['urgence', '112', '117', 'ambulance', 'sos'],
    response:
      "En cas d'urgence médicale au Togo :\n\n- Numéro d'urgence : 117 (SAMU)\n- Ambulances privées sont disponibles à Lomé\n- CHU Campus et CHU Tokoin ont des services d'urgences 24h/24\n\nSignes d'urgence : difficultés respiratoires, douleur thoracique, perte de conscience, convulsions, saignements abondants, traumatisme grave.\n\nAllez directement au centre de santé le plus proche si possible.",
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

  return "Je suis l'assistant médical TogoMed AI. Je peux répondre à vos questions sur les maladies courantes au Togo (paludisme, dengue, typhoïde), les symptômes, la grossesse, les blessures, et les conseils de santé générale.\n\nPour un diagnostic précis, je vous recommande d'utiliser notre outil de diagnostic par symptômes ou de consulter un professionnel de santé.\n\nPosez-moi une question sur : paludisme, fièvre, maux de tête, grossesse, diarrhée, blessures, ou conseils de santé.";
}

// ─── Route handlers ───

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (!type || !data) {
      return NextResponse.json(
        { success: false, error: 'Type et données sont requis.' },
        { status: 400 }
      );
    }

    if (type === 'symptom') {
      // data should be: { symptoms: SymptomEntry[], freeText: string }
      const { symptoms, freeText } = data;
      const result = analyzeSymptoms(symptoms || [], freeText || '');
      return NextResponse.json({ success: true, result });
    }

    if (type === 'photo') {
      // data should be: { imageData: string }
      const { imageData } = data;
      if (!imageData) {
        return NextResponse.json(
          { success: false, error: 'Image data est requise.' },
          { status: 400 }
        );
      }
      const result = await analyzePhoto(imageData);
      return NextResponse.json({ success: true, result });
    }

    if (type === 'chat') {
      // data should be: { message: string }
      const { message } = data;
      if (!message) {
        return NextResponse.json(
          { success: false, error: 'Le message est requis.' },
          { status: 400 }
        );
      }
      const response = matchChatResponse(message);
      return NextResponse.json({ success: true, result: { response } });
    }

    return NextResponse.json(
      { success: false, error: `Type "${type}" non supporté. Types: symptom, photo, chat.` },
      { status: 400 }
    );
  } catch (error) {
    console.error('AI route error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur interne du serveur.' },
      { status: 500 }
    );
  }
}
