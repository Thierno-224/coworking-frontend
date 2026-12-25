# Coworking Booking · Interface Angular

[API Spring Boot](https://github.com/Thierno-224/coworking) · [Vue mobile](docs/mobile.webp) · [Scénarios Playwright](tests/reservation.spec.ts)

Un membre choisit une salle de coworking, consulte les créneaux libres et voit le montant avant de confirmer. Une référence lui permet ensuite de retrouver sa réservation.

![Salle Atlas, de 11 h à 12 h 30 pour 22,50 €](docs/reservation.webp)

*Capture de l’application locale reliée à l’API Spring Boot et à MySQL. La salle Atlas est une donnée de démonstration.*

## Parcours de réservation

1. **Explorer** — Le catalogue et le détail des salles sont publics. L’application invite un visiteur à se connecter lorsqu’il veut réserver.
2. **Choisir un horaire** — Un changement de date recharge les disponibilités. Le formulaire vérifie la durée minimale d’une heure et les limites du créneau choisi.
3. **Confirmer** — Le résumé s’actualise pendant la saisie. À 15 € de l’heure, 90 minutes reviennent à 22,50 €. L’API vérifie à nouveau la disponibilité et calcule le prix enregistré.
4. **Retrouver sa réservation** — Après confirmation, l’écran « Mes réservations » affiche la référence, la salle, les horaires et le prix. En cas de conflit, le formulaire actualise les créneaux.

L’espace administrateur permet de gérer les salles et leurs images, de consulter les utilisateurs et de retrouver une réservation par date ou par référence.

## Démarrage

Prérequis recommandés pour le frontend — Node.js 22.12 ou plus récent de la branche 22, npm et Chrome ou Chromium. Le serveur requiert Java 17 ou 21 et MySQL 8.

1. Démarrer [l’API](https://github.com/Thierno-224/coworking#lancer-le-projet-en-local) sur le port 8080. Son README explique comment créer le premier compte administrateur et ajouter une salle.
2. À la racine du frontend, lancer les commandes ci-dessous.

```bash
npm ci
npm start
```

Ouvrir [localhost:4200](http://localhost:4200). L’URL [localhost:4200/api/room](http://localhost:4200/api/room) doit retourner la liste JSON du catalogue. Sur une base vide, la réponse est `[]`.

Le [proxy Angular](proxy.conf.cjs) relaie `/api/**` et `/uploads/rooms/**` vers `http://127.0.0.1:8080`. Pour changer le port du serveur, lancer par exemple `COWORKING_API_TARGET=http://127.0.0.1:8090 npm start`.

## Architecture

**Angular 20 · TypeScript strict · RxJS · Tailwind CSS · PrimeNG · Angular Material**

| Dossier | Responsabilité |
| --- | --- |
| [core](src/app/core) | Navigation, protection des routes et intercepteur HTTP |
| [auth](src/app/auth) | Inscription, connexion et état de session |
| [rooms](src/app/rooms) | Catalogue, détail, formulaire et photos des salles |
| [reservations](src/app/reservations) | Disponibilités, réservation, historique et filtres administrateur |
| [user](src/app/user) | Profil et gestion des comptes |

Les [routes](src/app/app.routes.ts) chargent les composants à la demande. Le [formulaire de réservation](src/app/reservations/pages/reservation-create/reservation-create.ts) utilise des signals pour les horaires et le total. Avec `switchMap`, une réponse tardive de l’API ne remplace pas les disponibilités de la nouvelle date.

Le jeton de session reste dans `sessionStorage` pendant la session de l’onglet. L’intercepteur le joint aux requêtes de l’API locale hors authentification. Les gardes orientent la navigation. Les contrôles d’accès sont appliqués par Spring Security.

## Tests

```bash
npm test
npm run build
```

Les tests Jasmine/Karma s’exécutent dans Chrome sans interface graphique. Ils vérifient notamment le calcul du prix, les horaires, le comportement de la session et le routage. Pour utiliser un navigateur installé ailleurs, renseigner `CHROME_BIN`.

### Parcours de bout en bout avec Playwright

Lancer Spring Boot avec le [profil e2e et une base MySQL dédiée](https://github.com/Thierno-224/coworking#profil-de-test-de-bout-en-bout). Démarrer Angular avec `npm start`. Dans un troisième terminal Bash, saisir le même mot de passe de démonstration que pour l’API.

```bash
npx playwright install chromium
read -rs -p 'Mot de passe de démonstration ' E2E_ADMIN_PASSWORD
export E2E_ADMIN_PASSWORD
npm run e2e
```

Les scénarios utilisent le proxy local et créent des données de test. Ils vérifient la redirection vers la connexion, la création d’une salle avec photo, l’inscription, la réservation au format mobile et deux demandes simultanées pour le même créneau. Ils nécessitent une base jetable et des identifiants de test.

## Servir le build

Publier le contenu de `dist/coworking/browser` derrière HTTPS. Le serveur web doit transmettre `/api/` et `/uploads/rooms/` au backend et renvoyer `index.html` pour les routes Angular. Le proxy de développement est uniquement actif pendant `npm start`. Prévoir une limite de requête compatible avec les fichiers de 5 Mo et les champs multipart.
