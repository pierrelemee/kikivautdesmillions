# kikivautdesmillions
Kiki vaut des million$

## Structure

- `questions.json` : questions de départ (seed), partagées entre les applications
- `jeu/` : mode jeu (Next.js + TypeScript, tests Vitest)
- `compose.yaml` : conteneur du jeu derrière un Traefik en HTTPS
- `traefik/` : configuration Traefik ; `traefik/certs/` (non versionné) contient le certificat mkcert

## Lancer en local avec Docker

Une seule fois :

```sh
mkcert -install                       # installe la CA locale (si ce n'est pas déjà fait)
mkdir -p traefik/certs && (cd traefik/certs && mkcert \
  -cert-file kikivautdesmillions.dev.pem \
  -key-file kikivautdesmillions.dev-key.pem \
  kikivautdesmillions.dev)
echo "127.0.0.1 kikivautdesmillions.dev" | sudo tee -a /etc/hosts
```

Puis :

```sh
docker compose up -d --build
```

Le jeu est servi sur https://kikivautdesmillions.dev (HTTP redirige vers HTTPS).

## Développement du jeu

```sh
cd jeu
npm install
npm run dev        # http://localhost:3000
npm test           # Vitest
npm run typecheck
npm run lint
```
