# 🧹 Guide Clean Code & DRY

## 📋 Commandes Disponibles

### Analyse et Correction Automatique

```bash
# Afficher l'aide
npm run clean

# Analyser le code (sans modifications)
npm run clean:analyze

# Corriger automatiquement les problèmes
npm run clean:fix

# Analyser puis corriger
npm run clean:all

# Commande raccourcie pour une analyse complète
npm run quality
```

### Commandes Spécifiques

```bash
# Vérification des types TypeScript
npm run typecheck

# Analyse ESLint
npm run lint

# Correction ESLint
npm run lint:fix

# Formatage avec Prettier
npm run format

# Vérifier le formatage
npm run format:check

# Détecter le code dupliqué
npm run duplicate
```

## 🎯 Principes Clean Code Appliqués

### 1. **DRY (Don't Repeat Yourself)**

- Détection automatique du code dupliqué
- Seuil : 5 lignes minimum, 50 tokens
- Rapport généré dans `code-quality-reports/`

### 2. **Complexité Réduite**

- Complexité cyclomatique max : 10
- Profondeur max d'imbrication : 3
- Callbacks imbriqués max : 3

### 3. **Fonctions Courtes**

- Max 50 lignes par fonction
- Max 4 paramètres par fonction
- Max 300 lignes par fichier

### 4. **Nommage Explicite**

- Variables et fonctions en camelCase
- Composants React en PascalCase
- Constantes en UPPER_SNAKE_CASE

### 5. **Organisation du Code**

- Imports ordonnés et groupés
- Un seul export par défaut par fichier
- Pas de code mort

## 📊 Règles ESLint Actives

### Qualité du Code

- ✅ `max-lines`: 300 lignes max par fichier
- ✅ `max-lines-per-function`: 50 lignes max par fonction
- ✅ `complexity`: Complexité cyclomatique max de 10
- ✅ `max-depth`: Profondeur d'imbrication max de 3
- ✅ `max-params`: 4 paramètres max par fonction
- ✅ `no-magic-numbers`: Pas de nombres magiques

### TypeScript

- ✅ `@typescript-eslint/no-explicit-any`: Interdiction d'utiliser `any`
- ✅ `@typescript-eslint/explicit-function-return-type`: Types de retour explicites
- ✅ `@typescript-eslint/consistent-type-definitions`: Utiliser `interface` au lieu de `type`

### React

- ✅ `react/jsx-no-bind`: Pas de bind dans le JSX
- ✅ `react-hooks/rules-of-hooks`: Règles des hooks respectées
- ✅ `react-hooks/exhaustive-deps`: Dépendances des hooks complètes

### SonarJS (Détection de Code Smell)

- ✅ `sonarjs/cognitive-complexity`: Complexité cognitive max de 15
- ✅ `sonarjs/no-duplicate-string`: Pas de strings dupliquées (max 3)
- ✅ `sonarjs/no-identical-functions`: Pas de fonctions identiques

## 🔧 Configuration Prettier

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "printWidth": 100,
  "trailingComma": "es5"
}
```

## 📈 Workflow Recommandé

1. **Avant chaque commit :**

   ```bash
   npm run clean:all
   ```

2. **En développement :**

   ```bash
   # Activer le formatage automatique dans votre IDE
   # VSCode: installer les extensions ESLint et Prettier
   ```

3. **Pour un rapport détaillé :**
   ```bash
   npm run clean:analyze
   # Consulter code-quality-reports/
   ```

## 💡 Conseils pour un Code Plus Propre

### 1. Éviter la Duplication

```typescript
// ❌ Mauvais
function calculatePriceWithTax(price: number): number {
  const tax = price * 0.2;
  return price + tax;
}

function calculatePriceWithVAT(price: number): number {
  const vat = price * 0.2;
  return price + vat;
}

// ✅ Bon
const TAX_RATE = 0.2;

function calculatePriceWithTax(price: number, taxRate = TAX_RATE): number {
  return price * (1 + taxRate);
}
```

### 2. Fonctions Courtes et Focalisées

```typescript
// ❌ Mauvais
function processUser(user: User): void {
  // 50+ lignes de code...
  // validation
  // transformation
  // sauvegarde
  // envoi email
}

// ✅ Bon
function validateUser(user: User): boolean {
  /* ... */
}
function transformUser(user: User): TransformedUser {
  /* ... */
}
function saveUser(user: TransformedUser): Promise<void> {
  /* ... */
}
function sendWelcomeEmail(user: User): Promise<void> {
  /* ... */
}

async function processUser(user: User): Promise<void> {
  if (!validateUser(user)) return;
  const transformed = transformUser(user);
  await saveUser(transformed);
  await sendWelcomeEmail(user);
}
```

### 3. Noms Explicites

```typescript
// ❌ Mauvais
const d = new Date();
const u = users.filter((x) => x.a > 18);

// ✅ Bon
const currentDate = new Date();
const adultUsers = users.filter((user) => user.age > ADULT_AGE);
```

## 🚀 Intégration Continue

Pour ajouter ces vérifications à votre CI/CD :

```yaml
# .github/workflows/quality.yml
name: Code Quality
on: [push, pull_request]
jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm ci
      - run: npm run clean:analyze
```

## 📝 Rapports

Les rapports sont générés dans `code-quality-reports/` avec :

- Timestamp de l'analyse
- Résultats détaillés par test
- Suggestions d'amélioration

## 🎉 Bénéfices

- **Code plus maintenable** : Facile à comprendre et modifier
- **Moins de bugs** : Détection précoce des problèmes
- **Équipe plus productive** : Standards partagés
- **Dette technique réduite** : Code propre dès le début
- **Reviews plus rapides** : Code formaté uniformément
