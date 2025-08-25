#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function runCommand(command, description, silent = false) {
  log(`\n📋 ${description}...`, colors.cyan);
  try {
    const output = execSync(command, {
      cwd: projectRoot,
      stdio: silent ? 'pipe' : 'inherit',
      encoding: 'utf8',
    });
    log(`✅ ${description} - Terminé`, colors.green);
    return { success: true, output };
  } catch (error) {
    log(`❌ ${description} - Échec`, colors.red);
    return { success: false, error };
  }
}

function analyzeCodeQuality() {
  log('\n' + '='.repeat(60), colors.bright);
  log('🧹 ANALYSE DE QUALITÉ DU CODE - CLEAN CODE & DRY', colors.bright + colors.magenta);
  log('='.repeat(60) + '\n', colors.bright);

  const steps = [
    {
      name: 'Analyse TypeScript',
      command: 'npx tsc --noEmit',
      description: 'Vérification des types TypeScript',
    },
    {
      name: 'Analyse ESLint',
      command: 'npx eslint . --ext .ts,.tsx,.js,.jsx --format stylish',
      description: 'Analyse des règles Clean Code avec ESLint',
    },
    {
      name: 'Détection de code dupliqué',
      command: 'npx jscpd .',
      description: 'Recherche de code dupliqué (principe DRY)',
    },
    {
      name: 'Analyse de complexité',
      command:
        'npx eslint . --ext .ts,.tsx,.js,.jsx --rule "complexity: [error, 5]" --format compact',
      description: 'Vérification de la complexité cyclomatique',
      silent: true,
    },
  ];

  const results = [];
  let hasErrors = false;

  for (const step of steps) {
    const result = runCommand(step.command, step.description, step.silent);
    results.push({ ...step, ...result });
    if (!result.success) {
      hasErrors = true;
    }
  }

  // Générer un rapport
  generateReport(results);

  return !hasErrors;
}

function fixCode() {
  log('\n' + '='.repeat(60), colors.bright);
  log('🔧 CORRECTION AUTOMATIQUE DU CODE', colors.bright + colors.cyan);
  log('='.repeat(60) + '\n', colors.bright);

  const steps = [
    {
      name: 'Formatage Prettier',
      command: 'npx prettier --write "**/*.{js,jsx,ts,tsx,json,css,md}"',
      description: 'Formatage du code avec Prettier',
    },
    {
      name: 'Correction ESLint',
      command: 'npx eslint . --ext .ts,.tsx,.js,.jsx --fix',
      description: 'Correction automatique avec ESLint',
    },
    {
      name: 'Organisation des imports',
      command: 'npx eslint . --ext .ts,.tsx,.js,.jsx --fix --rule "import/order: error"',
      description: 'Organisation des imports',
      silent: true,
    },
  ];

  for (const step of steps) {
    runCommand(step.command, step.description, step.silent);
  }
}

function generateReport(results) {
  const reportDir = path.join(projectRoot, 'code-quality-reports');

  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }

  const report = {
    timestamp: new Date().toISOString(),
    results: results.map((r) => ({
      name: r.name,
      description: r.description,
      success: r.success,
      errors: r.error ? r.error.message : null,
    })),
  };

  const reportPath = path.join(reportDir, `report-${Date.now()}.json`);
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

  log('\n' + '='.repeat(60), colors.bright);
  log("📊 RÉSUMÉ DE L'ANALYSE", colors.bright + colors.yellow);
  log('='.repeat(60), colors.bright);

  const successful = results.filter((r) => r.success).length;
  const failed = results.filter((r) => !r.success).length;

  log(`\n✅ Tests réussis: ${successful}`, colors.green);
  log(`❌ Tests échoués: ${failed}`, colors.red);
  log(`\n📁 Rapport sauvegardé dans: ${reportPath}`, colors.blue);

  if (failed > 0) {
    log('\n💡 Conseils pour améliorer le code:', colors.yellow);
    log('  1. Utilisez "npm run clean:fix" pour corriger automatiquement', colors.reset);
    log('  2. Divisez les fonctions trop longues', colors.reset);
    log('  3. Réduisez la complexité cyclomatique', colors.reset);
    log('  4. Éliminez le code dupliqué', colors.reset);
    log('  5. Suivez les conventions de nommage', colors.reset);
  }
}

function showHelp() {
  log('\n🧹 Clean Code Analyzer - Aide', colors.bright + colors.cyan);
  log('================================\n', colors.bright);
  log('Usage: npm run clean:[commande]\n', colors.yellow);
  log('Commandes disponibles:', colors.bright);
  log('  analyze  - Analyse le code sans modifications', colors.reset);
  log('  fix      - Corrige automatiquement les problèmes', colors.reset);
  log('  all      - Analyse puis corrige', colors.reset);
  log('  help     - Affiche cette aide', colors.reset);
  log('\nExemples:', colors.bright);
  log('  npm run clean:analyze', colors.green);
  log('  npm run clean:fix', colors.green);
  log('  npm run clean:all', colors.green);
}

// Main execution
const command = process.argv[2] || 'analyze';

switch (command) {
  case 'analyze':
    analyzeCodeQuality();
    break;
  case 'fix':
    fixCode();
    break;
  case 'all':
    const success = analyzeCodeQuality();
    if (!success) {
      log('\n🔧 Tentative de correction automatique...', colors.yellow);
      fixCode();
      log('\n🔄 Nouvelle analyse après corrections...', colors.yellow);
      analyzeCodeQuality();
    }
    break;
  case 'help':
    showHelp();
    break;
  default:
    log(`❌ Commande inconnue: ${command}`, colors.red);
    showHelp();
    process.exit(1);
}
