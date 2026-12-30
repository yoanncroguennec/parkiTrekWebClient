import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { prisma } from '@/src/libs/prisma/prisma';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.redirect(`${origin}/auth/error`);
  }

  try {
    const cookieStore = await cookies();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          },
        },
      },
    );

    // Échange du code contre une session
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error('Erreur confirmation Supabase :', error);
      return NextResponse.redirect(`${origin}/auth/error`);
    }

    // Récupération de l'utilisateur
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user?.email) {
      console.error('Utilisateur Supabase introuvable :', userError);
      return NextResponse.redirect(`${origin}/auth/error`);
    }

    // Récupération des métadonnées
    const metadata = user.user_metadata;

    const firstName = metadata.firstName;
    const lastName = metadata.lastName;
    const nameDepartmentId = metadata.nameDepartmentId;

    if (
      typeof firstName !== 'string' ||
      typeof lastName !== 'string' ||
      typeof nameDepartmentId !== 'string'
    ) {
      console.error('Métadonnées utilisateur invalides.');
      return NextResponse.redirect(`${origin}/auth/error`);
    }

    // Vérification du département
    const department = await prisma.department.findUnique({
      where: { id: nameDepartmentId },
      select: { id: true },
    });

    if (!department) {
      console.error('Département introuvable :', nameDepartmentId);
      return NextResponse.redirect(`${origin}/auth/error`);
    }

    // Création ou récupération de l'utilisateur Prisma
    // Vérification d'un utilisateur existant par UUID ou email
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ id: user.id }, { email: user.email }],
      },
      select: {
        id: true,
        email: true,
      },
    });

    // Un compte existe déjà
    if (existingUser) {
      if (existingUser.id !== user.id) {
        console.error(
          'Conflit : cette adresse email est déjà associée à un autre compte Prisma.',
        );
        return NextResponse.redirect(`${origin}/auth/error`);
      }

      return NextResponse.redirect(`${origin}/fr`);
    }

    // Aucun compte trouvé : création
    await prisma.user.create({
      data: {
        id: user.id,
        email: user.email,
        firstName,
        lastName,
        nameDepartmentId: department.id,
      },
    });

    return NextResponse.redirect(`${origin}/fr`);
  } catch (error) {
    console.error('Erreur callback :', error);
    return NextResponse.redirect(`${origin}/auth/error`);
  }
}
