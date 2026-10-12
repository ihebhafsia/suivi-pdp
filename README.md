# Suivi des plans de prévention — SAFT Bordeaux

Socle monorepo TypeScript de l’application interne de suivi des plans de
prévention (PDP). Ce dépôt correspond strictement à la **Phase 1** : applications
exécutables, infrastructure locale, contrôles de santé et interface de
démonstration. Il ne contient encore aucune donnée métier réelle.

## État de la Phase 1

- Interface Next.js avec page de connexion de démonstration.
- Dashboard protégé par un cookie HTTP-only temporaire.
- API NestJS REST avec Swagger, validation globale, limitation de débit,
  en-têtes de sécurité et journaux JSON.
- Worker BullMQ séparé.
- Prisma configuré pour PostgreSQL.
- Redis pour la file de traitements.
- Abstraction de stockage et stockage local privé.
- Docker Compose et health checks.
- Tests unitaires de base, lint, formatage et TypeScript strict.

> La session de démonstration ne constitue pas une authentification de
> production. Les utilisateurs, sessions et permissions backend sont prévus en
> Phase 2.

## Prérequis

- Node.js 22.13 ou supérieur
- npm 10.9 ou supérieur
- Docker Desktop avec Docker Compose v2

Pour les futures phases documentaires, la conversion des fichiers `.doc`
nécessitera LibreOffice (`soffice`) en mode headless dans un worker isolé.
LibreOffice n’est pas nécessaire pour exécuter la Phase 1.

## Installation locale

Sous PowerShell :

```powershell
Copy-Item .env.example .env
npm.cmd install
npm.cmd run prisma:generate
```

Les valeurs `change-me` du fichier `.env` sont uniquement destinées au poste de
développement et doivent être remplacées avant tout usage partagé.

## Démarrage recommandé

### Option A — tout dans Docker

```powershell
docker compose up --build
```

Services :

- Interface : <http://localhost:3000>
- API : <http://localhost:3001/api/v1/health/live>
- Swagger : <http://localhost:3001/api/docs>
- Worker : <http://localhost:3002/health/live>

### Option B — infrastructure Docker et applications locales

```powershell
docker compose up -d postgres redis
npm.cmd run dev
```

Les applications lisent `.env` via l’environnement du processus. Sous
PowerShell, les variables peuvent être chargées manuellement ou l’API peut être
lancée avec les valeurs de `.env.example`.

## Vérifications

```powershell
npm.cmd run format:check
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run prisma:validate
docker compose config
```

Contrôles de santé :

```powershell
Invoke-WebRequest http://localhost:3001/api/v1/health/live
Invoke-WebRequest http://localhost:3001/api/v1/health/ready
Invoke-WebRequest http://localhost:3002/health/live
Invoke-WebRequest http://localhost:3002/health/ready
```

Le contrôle `live` confirme que le processus répond. Le contrôle `ready`
vérifie ses dépendances : PostgreSQL, Redis et stockage pour l’API ; Redis et
stockage pour le worker.

## Base de données

Le schéma initial se trouve dans
`packages/database/prisma/schema.prisma`. La Phase 1 n’introduit volontairement
aucune table métier et n’applique donc aucune migration vide. Prisma est
fonctionnel et la disponibilité PostgreSQL est vérifiée par une requête
constante.

Commandes prévues pour les phases suivantes :

```powershell
npm.cmd run db:migrate
npm.cmd run db:deploy
```

Toute nouvelle migration devra être inspectée avant application.

## Stockage documentaire

Le stockage local de développement se trouve sous `storage/private`. Son contenu
est exclu de Git. L’interface `StorageProvider` permettra d’ajouter un backend
compatible S3 ou Azure Blob sans modifier les services métier.

Les documents ne doivent jamais être placés dans `public/`, dans les fixtures
publiques, ni dans les journaux. Aucun endpoint de téléchargement documentaire
n’est exposé en Phase 1.

## Document de référence

Le fichier attendu est :

```text
docs/reference/CGS-113-plan-prevention-ovalis.doc
```

Il était absent lors de l’initialisation. Son absence ne bloque pas la Phase 1,
mais l’analyse métier documentaire ne doit pas commencer tant qu’il n’a pas été
ajouté à cet emplacement. Le fichier original ne devra jamais être modifié.

## Arborescence

```text
apps/
  api/                    API NestJS
  web/                    interface Next.js
  worker/                 worker BullMQ
packages/
  database/               Prisma
  document-engine/        contrat documentaire Phase 1
  eslint-config/          règles communes
  shared-types/           contrats partagés
  storage/                stockage abstrait et local
  tsconfig/               TypeScript strict partagé
  ui/                     composants compatibles shadcn/ui
  validation/             validation Zod des environnements
docs/
  architecture/           décisions techniques
  reference/              document métier non versionné
infra/docker/             image applicative
storage/                  volumes documentaires locaux privés
```

## Sécurité Phase 1

- Aucun secret réel n’est versionné.
- Les variables sensibles proviennent de l’environnement.
- Les journaux structurés masquent les clés sensibles usuelles et n’enregistrent
  pas les corps de requête.
- Le stockage rejette les chemins absolus et les traversées de répertoires.
- Les ports d’infrastructure Docker sont liés à l’interface locale.
- Les conteneurs activent `no-new-privileges`.
- Les routes dashboard sont protégées côté serveur par middleware.

La Phase 2 devra remplacer la session de démonstration par une authentification
sécurisée et appliquer les permissions côté API.

## Arrêt

```powershell
docker compose down
```

Les volumes PostgreSQL et Redis sont conservés. Leur suppression n’est pas
incluse dans la commande ci-dessus.
