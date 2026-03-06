# SellAuth-style Starter (React + Express + Prisma + PostgreSQL + Stripe)

Projet full-stack prêt à déployer sur un VPS.

## Stack
- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- DB: PostgreSQL + Prisma
- Auth: JWT access token + refresh token en cookie HttpOnly
- Paiement: Stripe Checkout + webhook
- Infra: Docker Compose + Nginx

## Fonctionnalités
- Inscription / connexion
- Catalogue produits
- Dashboard utilisateur
- Dashboard admin
- Création de commande
- Stripe checkout
- Webhook de validation paiement
- Génération de licences
- Téléchargements produits
- Reverse proxy Nginx

## Arborescence
- `frontend/` : application React
- `backend/` : API Express + Prisma
- `deploy/` : Nginx + scripts
- `docker-compose.yml` : stack complète

## Lancement local / VPS

1. Copier les fichiers :
   ```bash
   unzip sellauth-clone.zip
   cd sellauth-clone
   ```

2. Configurer les variables :
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

3. Remplir :
   - `JWT_ACCESS_SECRET`
   - `JWT_REFRESH_SECRET`
   - `DATABASE_URL`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `VITE_API_URL`
   - `VITE_STRIPE_PUBLISHABLE_KEY`

4. Démarrer :
   ```bash
   docker compose up -d --build
   ```

5. Initialiser la base :
   ```bash
   docker compose exec backend npx prisma migrate dev --name init
   docker compose exec backend npm run seed
   ```

6. Ouvrir :
   - Front: `http://localhost`
   - API: `http://localhost/api/health`

## Déploiement VPS

### DNS
Pointez votre domaine vers l'IP du VPS.

### HTTPS
Sur le VPS :
- installer certbot
- générer un certificat pour votre domaine
- adapter `deploy/nginx.conf` pour activer TLS

### Commandes utiles
```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f nginx
docker compose exec backend npx prisma studio
```

## Stripe webhook local
Exemple :
```bash
stripe listen --forward-to localhost/api/payments/webhook
```

Puis reporter le secret webhook dans `backend/.env`.

## Admin par défaut
Le seed crée :
- email: `admin@example.com`
- mot de passe: `Admin123!`

Changez-le immédiatement.

## Notes sécurité
- les secrets ne vont jamais dans le frontend
- les routes admin sont vérifiées côté serveur
- la validation de paiement se fait via webhook
- les refresh tokens sont stockés en base
