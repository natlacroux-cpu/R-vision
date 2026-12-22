# Activer le professeur IA de Cap Première

Le site GitHub Pages reste statique. Le professeur IA utilise donc un serveur séparé (Cloudflare Worker) : la clé OpenAI reste côté serveur et n'est jamais publiée dans le dépôt ou le navigateur.

## Ce qui est préparé
- Interface de conversation dans « Bibliothèque de cours » > « Questionner le cours ».
- Contexte transmis : niveau, matière, chapitre, extrait du cours et derniers échanges.
- Serveur worker/teacher.js : validation des entrées, CORS limité au site, taille maximale des questions, réponses sans stockage côté fournisseur (store:false), limite locale indicative de 8 requêtes/minute par IP.
- L'historique reste en mémoire dans l'onglet et disparaît au rechargement.

## Mise en service nécessaire
Cette étape exige un compte Cloudflare et une clé API OpenAI. Elle ne peut pas être exécutée depuis le dépôt GitHub seul.

1. Installer Node.js puis Wrangler : npm install -g wrangler
2. À la racine du dépôt, se connecter : npx wrangler login
3. Définir la clé comme secret : npx wrangler secret put OPENAI_API_KEY
4. Déployer : npx wrangler deploy
5. Copier l'URL Worker affichée, par exemple https://cap-premiere-teacher.ton-compte.workers.dev
6. Renseigner cette URL dans teacher-ai-config.js dans la propriété endpoint, puis publier cette modification sur GitHub Pages.
7. Vérifier URL-WORKER/health : la réponse doit contenir ok:true et configured:true.

## Sécurité et coûts
- Ne jamais ajouter la clé OpenAI dans teacher-ai-config.js, dans le navigateur ou dans GitHub.
- Restreindre l'origine au domaine GitHub Pages dans wrangler.toml.
- La limite par IP dans le Worker est indicative et non persistante. Ajouter une règle Cloudflare de limitation de débit en production.
- Les appels API peuvent être facturés. Définir un plafond budgétaire et surveiller l'usage avant de rendre le service public.
- Le Worker renvoie une erreur si le compte ou le modèle configuré n'est pas disponible.

## Test local
Lancer npx wrangler dev puis envoyer un POST JSON à http://localhost:8787/ask avec question, level, subject, chapter et courseContext.

## Références techniques
- OpenAI Responses API : https://platform.openai.com/docs/api-reference/responses
- Secrets Cloudflare Workers : https://developers.cloudflare.com/workers/configuration/secrets/
- Limitation de débit Cloudflare : https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
