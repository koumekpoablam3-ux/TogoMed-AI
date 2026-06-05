import type { SymptomEntry, AIDiagnosticResult } from '@/types';

// ─── Disease database (common in Togo / West Africa) ────

interface DiseaseProfile {
  id: string;
  nom: string;
  symptomMatch: string[];
  baseConfidence: number;
  severity: 'faible' | 'moderee' | 'grave' | 'critique';
  recommendation: string;
}

const diseaseDatabase: DiseaseProfile[] = [
  {
    id: 'paludisme',
    nom: 'Paludisme (Malaria)',
    symptomMatch: ['fever', 'headache', 'fatigue', 'nausea', 'jointPain'],
    baseConfidence: 85,
    severity: 'grave',
    recommendation:
      "Le paludisme est très fréquent au Togo. Consultez rapidement un centre de santé pour un test de diagnostic rapide (TDR) et un traitement à base d'artémisinine. En attendant, restez hydraté et reposez-vous. Prenez du paracétamol pour la fièvre.",
  },
  {
    id: 'dengue',
    nom: 'Dengue',
    symptomMatch: ['fever', 'headache', 'jointPain', 'fatigue'],
    baseConfidence: 70,
    severity: 'grave',
    recommendation:
      "La dengue est transmise par les moustiques Aedes. Il n'y a pas de traitement antiviral spécifique — le traitement est symptomatique. Consultez un médecin pour confirmer par sérologie. Reposez-vous et buvez beaucoup d'eau.",
  },
  {
    id: 'typhoide',
    nom: 'Typhoïde',
    symptomMatch: ['fever', 'headache', 'fatigue', 'nausea'],
    baseConfidence: 65,
    severity: 'grave',
    recommendation:
      "La fièvre typhoïde est causée par Salmonella typhi, souvent via l'eau ou les aliments contaminés. Consultez un médecin pour une analyse sanguine. Le traitement repose sur des antibiotiques. Assurez-vous de boire de l'eau potable.",
  },
  {
    id: 'chikungunya',
    nom: 'Chikungunya',
    symptomMatch: ['fever', 'jointPain', 'headache', 'fatigue', 'nausea'],
    baseConfidence: 60,
    severity: 'moderee',
    recommendation:
      "Le Chikungunya provoque des douleurs articulaires intenses. Le traitement est principalement symptomatique (antalgiques, anti-inflammatoires). Reposez-vous et protégez-vous des moustiques pour éviter la propagation.",
  },
  {
    id: 'grippe',
    nom: 'Grippe (Influenza)',
    symptomMatch: ['fever', 'cough', 'headache', 'fatigue'],
    baseConfidence: 75,
    severity: 'moderee',
    recommendation:
      "La grippe est une infection virale courante. Reposez-vous, buvez beaucoup de liquides et prenez du paracétamol. Consultez un médecin si les symptômes persistent plus de 5 jours ou s'aggravent.",
  },
  {
    id: 'meningite',
    nom: 'Méningite',
    symptomMatch: ['fever', 'headache', 'fatigue'],
    baseConfidence: 55,
    severity: 'critique',
    recommendation:
      "La méningite est une urgence médicale. Consultez immédiatement un hôpital. Les symptômes incluent raideur de la nuque, photophobie et fièvre élevée. Un traitement antibiotique rapide est essentiel.",
  },
  {
    id: 'infection-urinaire',
    nom: 'Infection urinaire',
    symptomMatch: ['fever', 'fatigue', 'nausea'],
    baseConfidence: 50,
    severity: 'moderee',
    recommendation:
      "Les infections urinaires nécessitent un traitement antibiotique. Consultez un médecin pour un examen cytobactériologique des urines (ECBU). Buvez beaucoup d'eau pour aider à éliminer les bactéries.",
  },
  {
    id: 'gastro-enterite',
    nom: "Gastro-entérite",
    symptomMatch: ['nausea', 'fatigue'],
    baseConfidence: 60,
    severity: 'moderee',
    recommendation:
      "La gastro-entérite provoque nausées, vomissements et parfois diarrhée. Restez hydraté avec des solutions de réhydratation orale (SRO). Consultez un médecin en cas de déshydratation sévère ou de sang dans les selles.",
  },
  {
    id: 'covid19',
    nom: 'COVID-19',
    symptomMatch: ['fever', 'cough', 'headache', 'fatigue'],
    baseConfidence: 65,
    severity: 'moderee',
    recommendation:
      "Le COVID-19 peut présenter divers symptômes. Isolez-vous, portez un masque et consultez un centre de dépistage. Surveillez votre saturation en oxygène. Consultez un médecin si vous avez des difficultés respiratoires.",
  },
  {
    id: 'cholera',
    nom: 'Choléra',
    symptomMatch: ['nausea', 'fatigue'],
    baseConfidence: 45,
    severity: 'grave',
    recommendation:
      "Le choléra est une maladie diarrhéique grave. La réhydratation est le traitement principal. Consultez immédiatement un centre de santé. Utilisez uniquement de l'eau traitée ou bouillie pour la consommation.",
  },
];

// ─── Emergency keywords ─────────────────────────────────

const emergencyKeywords = [
  'difficulté respiratoire',
  'respiration difficile',
  'essoufflement',
  'convulsions',
  'crise',
  'saignement',
  'saigne',
  'douleur thoracique',
  'douleur poitrine',
  'perte de conscience',
  'évanouissement',
  'évanoui',
  'coma',
  'paralysie',
  'paralysé',
  'crampes douloureuses',
  'fièvre très élevée',
  'fièvre supérieure',
  'toux sang',
  'vomi sang',
  'sang selles',
  'saignement nez',
];

// ─── analyzeSymptoms ──────────────────────────────────

export function analyzeSymptoms(
  symptoms: SymptomEntry[],
  freeText: string
): AIDiagnosticResult {
  // 1. Collect active symptom IDs
  const activeSymptomIds = symptoms.filter((s) => s.value).map((s) => s.id);

  // 2. Check free text for emergency keywords
  const lowerFreeText = freeText.toLowerCase();
  for (const keyword of emergencyKeywords) {
    if (lowerFreeText.includes(keyword)) {
      return {
        maladie: 'Urgence médicale détectée',
        confiance: 95,
        gravite: 'critique',
        recommandation:
          "Vos symptômes indiquent une situation potentiellement grave. Veuillez consulter IMMÉDIATEMENT un professionnel de santé ou vous rendre aux urgences les plus proches. Appelez le 117 (urgence Togo) si nécessaire.",
        details:
          "Un mot-clé d'urgence a été détecté dans votre description. Ne tardez pas à consulter.",
      };
    }
  }

  // 3. Check selected symptoms against emergency patterns
  const selectedLabels = symptoms
    .filter((s) => s.value)
    .map((s) => s.label.toLowerCase());
  const emergencySymptomLabels = [
    'difficulté respiratoire',
    'convulsions',
    'fièvre très élevée',
    'saignement',
    'douleur thoracique',
    'perte de conscience',
  ];
  for (const emergencyLabel of emergencySymptomLabels) {
    if (selectedLabels.includes(emergencyLabel)) {
      return {
        maladie: 'Urgence médicale détectée',
        confiance: 95,
        gravite: 'critique',
        recommandation:
          "Vos symptômes indiquent une situation potentiellement grave. Veuillez consulter IMMÉDIATEMENT un professionnel de santé ou vous rendre aux urgences les plus proches. Appelez le 117 (urgence Togo) si nécessaire.",
        details: 'Un symptôme d\'urgence a été sélectionné. Ne tardez pas à consulter.',
      };
    }
  }

  // 4. If no symptoms selected and no free text, return no match
  if (activeSymptomIds.length === 0 && !freeText.trim()) {
    return {
      maladie: 'Pas de diagnostic',
      confiance: 0,
      gravite: 'faible',
      recommandation:
        'Veuillez sélectionner au moins un symptôme ou décrire vos symptômes pour obtenir un diagnostic.',
      details: 'Aucun symptôme fourni.',
    };
  }

  // 5. Match symptoms against disease database
  const matches: {
    disease: DiseaseProfile;
    score: number;
    matchedCount: number;
    totalMatch: number;
  }[] = [];

  for (const disease of diseaseDatabase) {
    const matchedSymptoms = activeSymptomIds.filter((id) =>
      disease.symptomMatch.includes(id)
    );
    if (matchedSymptoms.length > 0) {
      const matchRatio = matchedSymptoms.length / disease.symptomMatch.length;
      // Boost confidence for diseases with more matching symptoms
      const score = disease.baseConfidence * matchRatio + matchedSymptoms.length * 5;
      matches.push({
        disease,
        score: Math.min(score, 98),
        matchedCount: matchedSymptoms.length,
        totalMatch: disease.symptomMatch.length,
      });
    }
  }

  // 6. Also check free text for disease names
  for (const disease of diseaseDatabase) {
    if (lowerFreeText.includes(disease.nom.toLowerCase())) {
      const existing = matches.find((m) => m.disease.id === disease.id);
      if (existing) {
        existing.score = Math.min(existing.score + 10, 98);
      } else {
        matches.push({
          disease,
          score: disease.baseConfidence,
          matchedCount: 0,
          totalMatch: disease.symptomMatch.length,
        });
      }
    }
  }

  // 7. Sort by score descending and return best match
  matches.sort((a, b) => b.score - a.score);

  if (matches.length === 0) {
    // Generic result when no disease matches well
    return {
      maladie: 'Condition non identifiée',
      confiance: 30,
      gravite: 'moderee',
      recommandation:
        "Vos symptômes ne correspondent pas précisément à une maladie connue de notre base de données. Nous vous recommandons de consulter un professionnel de santé pour un diagnostic plus précis. Vous pouvez également essayer notre assistant IA pour plus d'informations.",
      details: `Symptômes signalés : ${activeSymptomIds.join(', ')}${freeText.trim() ? `. Description : ${freeText.trim()}` : ''}`,
    };
  }

  const bestMatch = matches[0];
  const differentialList = matches
    .slice(1, 3)
    .map((m) => `${m.disease.nom} (${Math.round(m.score)}%)`)
    .join(', ');

  return {
    maladie: bestMatch.disease.nom,
    confiance: Math.round(bestMatch.score),
    gravite: bestMatch.disease.severity,
    recommandation: bestMatch.disease.recommendation,
    details:
      differentialList.length > 0
        ? `Diagnostic différentiel possible : ${differentialList}`
        : undefined,
  };
}

// ─── analyzePhoto (mock — calls AI API in production) ───

export async function analyzePhoto(
  imageData: string
): Promise<AIDiagnosticResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Mock result for dermatological conditions
  // In production, this would send the image to the VLM API for analysis
  const mockResults: AIDiagnosticResult[] = [
    {
      maladie: 'Éruption cutanée bénigne',
      confiance: 72,
      gravite: 'faible',
      recommandation:
        "L'éruption cutanée semble bénigne. Appliquez une crème hydratante et évitez de gratter. Consultez un dermatologue si l'éruption persiste plus de 7 jours ou s'aggrave.",
      details:
        'Analyse visuelle par IA. Confirmation par un dermatologue recommandée.',
    },
    {
      maladie: 'Infection fongique cutanée',
      confiance: 65,
      gravite: 'moderee',
      recommandation:
        "Il semble s'agir d'une infection fongique. Consultez un médecin ou un pharmacien pour un traitement antifongique adapté. Maintenez la zone propre et sèche.",
      details:
        'Analyse visuelle par IA. Un examen clinique est recommandé pour confirmer.',
    },
    {
      maladie: 'Lésion cutanée suspecte',
      confiance: 78,
      gravite: 'moderee',
      recommandation:
        "La lésion observée nécessite une attention médicale. Prenez rendez-vous avec un dermatologue pour un examen approfondi et éventuellement une biopsie.",
      details:
        'Analyse visuelle par IA. Consultation médicale fortement recommandée.',
    },
  ];

  // Return a deterministic-ish mock based on image length
  const index = imageData.length % mockResults.length;
  return mockResults[index];
}
