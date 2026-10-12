# Architecture — Phase 1

## Objectif

Le socle sépare l’interface, l’API et les traitements asynchrones afin que les
conversions et extractions documentaires futures ne bloquent jamais les requêtes
HTTP. PostgreSQL porte les données structurées, Redis la file BullMQ, et les
documents passent par une interface de stockage indépendante de l’implémentation.

## Composants

| Composant      | Responsabilité                              | Port local |
| -------------- | ------------------------------------------- | ---------- |
| `apps/web`     | Interface Next.js et garde de démonstration | 3000       |
| `apps/api`     | API REST NestJS, Swagger, health checks     | 3001       |
| `apps/worker`  | Consommation BullMQ et health checks        | 3002       |
| PostgreSQL     | Persistance structurée                      | 5432       |
| Redis          | File de traitements                         | 6379       |
| stockage local | Documents privés en développement           | aucun      |

## Frontières de sécurité

- Les ports Docker sont liés à `127.0.0.1` pour le développement.
- Les fichiers documentaires sont ignorés par Git et servis uniquement par une
  future route API autorisée.
- Les chemins de stockage sont normalisés et contrôlés contre la traversée de
  répertoires.
- Les journaux structurés ne contiennent ni corps de requête ni contenu de
  document.
- Le cookie de démonstration n’est pas une authentification de production. Il
  sera remplacé par l’authentification et le RBAC de la Phase 2.

## Décision Prisma

Le schéma initial ne contient aucun modèle métier. Il établit uniquement le
client Prisma et la connexion PostgreSQL. L’API vérifie la connexion avec une
requête constante `SELECT 1`. Les modèles métier seront introduits par
migrations versionnées dans les phases qui les possèdent.

## Conversion DOC future

La conversion sera exécutée dans un worker/conteneur isolé avec LibreOffice
headless (`soffice`), un profil temporaire par tâche, un délai maximal, des
limites de ressources et une validation du DOCX produit. LibreOffice n’est pas
requis pour démarrer la Phase 1.
