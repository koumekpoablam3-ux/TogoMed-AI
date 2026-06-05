import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, symptomes, type, resultat, confiance, gravite, recommandation } = body;

    if (!userId || !symptomes || !type || !resultat || !recommandation) {
      return NextResponse.json(
        { success: false, error: 'Champs requis manquants.' },
        { status: 400 }
      );
    }

    // Verify user exists
    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Utilisateur non trouvé.' },
        { status: 404 }
      );
    }

    const diagnostic = await db.diagnostic.create({
      data: {
        userId,
        symptomes: typeof symptomes === 'string' ? symptomes : JSON.stringify(symptomes),
        type,
        resultat,
        confiance: typeof confiance === 'number' ? confiance : 50,
        gravite: gravite || 'moderee',
        recommandation,
      },
    });

    return NextResponse.json({
      success: true,
      diagnostic,
    });
  } catch (error) {
    console.error('Diagnostic creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur interne du serveur.' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'userId est requis.' },
        { status: 400 }
      );
    }

    const diagnostics = await db.diagnostic.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    });

    return NextResponse.json({
      success: true,
      diagnostics,
    });
  } catch (error) {
    console.error('Diagnostic fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur interne du serveur.' },
      { status: 500 }
    );
  }
}
