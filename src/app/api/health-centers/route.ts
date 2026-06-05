import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { healthCenters as mockHealthCenters } from '@/lib/health-centers-data';

export async function GET() {
  try {
    // Try to get centers from database first
    const centers = await db.healthCenter.findMany();

    // If database is empty, return mock data
    if (centers.length === 0) {
      return NextResponse.json({
        success: true,
        centers: mockHealthCenters,
      });
    }

    return NextResponse.json({
      success: true,
      centers,
    });
  } catch (error) {
    console.error('Health centers fetch error:', error);
    // Fallback to mock data on error
    return NextResponse.json({
      success: true,
      centers: mockHealthCenters,
    });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nom, adresse, latitude, longitude, telephone, type } = body;

    if (!nom || !adresse || latitude === undefined || longitude === undefined || !type) {
      return NextResponse.json(
        { success: false, error: 'Champs requis manquants.' },
        { status: 400 }
      );
    }

    const validTypes = ['hospital', 'clinique', 'pharmacie', 'dispensaire'];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { success: false, error: `Type invalide. Types acceptés: ${validTypes.join(', ')}` },
        { status: 400 }
      );
    }

    await db.healthCenter.create({
      data: {
        nom,
        adresse,
        latitude,
        longitude,
        telephone: telephone || null,
        type,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Health center creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur interne du serveur.' },
      { status: 500 }
    );
  }
}
