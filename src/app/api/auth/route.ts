import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Simple hash function for demo purposes (NOT production-grade)
function simpleHash(password: string, salt: string): string {
  const combined = password + salt;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36) + salt.slice(0, 4);
}

function generateSalt(): string {
  return Math.random().toString(36).substring(2, 10);
}

function excludePassword<T extends { motDePasse: string }>(
  user: T
): Omit<T, 'motDePasse'> {
  const { motDePasse: _, ...userWithoutPassword } = user;
  void _;
  return userWithoutPassword;
}

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action') || '';
    const body = await request.json();
    const { email, password, nom, prenom, telephone } = body;

    if (!action || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Action, email et mot de passe sont requis.' },
        { status: 400 }
      );
    }

    if (action === 'register') {
      // Validate required fields for registration
      if (!nom || !prenom) {
        return NextResponse.json(
          { success: false, error: 'Le nom et le prénom sont requis.' },
          { status: 400 }
        );
      }

      // Check if email already exists
      const existingUser = await db.user.findUnique({
        where: { email: email.toLowerCase() },
      });

      if (existingUser) {
        return NextResponse.json(
          { success: false, error: 'Cet email est déjà utilisé.' },
          { status: 409 }
        );
      }

      // Create user with hashed password
      const rawSalt = generateSalt();
      const salt = rawSalt.slice(0, 4);
      const hashedPassword = simpleHash(password, salt);

      const user = await db.user.create({
        data: {
          email: email.toLowerCase(),
          motDePasse: hashedPassword,
          nom,
          prenom,
          telephone: telephone || null,
        },
      });

      return NextResponse.json({
        success: true,
        user: excludePassword(user),
      });
    }

    if (action === 'login') {
      // Find user by email
      const user = await db.user.findUnique({
        where: { email: email.toLowerCase() },
      });

      if (!user) {
        return NextResponse.json(
          { success: false, error: 'Email ou mot de passe incorrect.' },
          { status: 401 }
        );
      }

      // Verify password
      const salt = user.motDePasse.slice(-4);
      const hash = simpleHash(password, salt);

      if (hash !== user.motDePasse) {
        return NextResponse.json(
          { success: false, error: 'Email ou mot de passe incorrect.' },
          { status: 401 }
        );
      }

      return NextResponse.json({
        success: true,
        user: excludePassword(user),
      });
    }

    return NextResponse.json(
      { success: false, error: 'Action non reconnue. Utilisez "login" ou "register".' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur interne du serveur.' },
      { status: 500 }
    );
  }
}
