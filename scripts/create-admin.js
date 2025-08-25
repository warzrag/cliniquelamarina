import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createAdmin() {
  try {
    const email = 'admin@cliniquelamarina.fr';
    const password = 'admin123'; // Changez ce mot de passe !
    const name = 'Administrateur';

    // Vérifier si l'admin existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.log('Un utilisateur admin existe déjà avec cet email.');
      return;
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 12);

    // Créer l'utilisateur admin
    const admin = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: 'admin',
      },
    });

    console.log('Compte administrateur créé avec succès !');
    console.log('Email:', email);
    console.log('Mot de passe:', password);
    console.log('ID:', admin.id);
    console.log('\n⚠️  IMPORTANT: Changez le mot de passe après la première connexion !');
  } catch (error) {
    console.error('Erreur lors de la création du compte admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
