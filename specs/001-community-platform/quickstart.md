# Quickstart: SkateConnect Community Platform

Created: 2025-10-30

## Primary Flows to Demo

1. Découvrir un spot et publier un post lié
2. S’inscrire à un challenge et soumettre une participation
3. Envoyer un message privé et recevoir une notification
4. Consulter un produit et initier un achat
5. Créer une campagne sponsor et voir les analytics

## Test Scenarios (E2E)

- Spot flow passes with media upload and detail view
- Challenge flow records submission and leaderboard updates at cutoff
- Messaging marks messages delivered and read
- Checkout reaches confirmation page; orders list shows new order
- Sponsor can create campaign and see metrics populate

## Notes

- Respecter gating par paliers lors des tests (free-ride → brand-crew).
- Vérifier les événements d’audit pour actions critiques.


## US1 E2E Steps
- Open Spots page, select existing spot â†’ detail visible
- Create new spot with media â†’ appears on map
- Compose post linked to spot â†’ visible in spot timeline



## US3 E2E Steps
- Open Messages, send a message, see it in thread, mark read

## US4 E2E Steps
- Open Shop, view product, start checkout, see confirmation

## US5 E2E Steps
- Open Sponsor Dashboard, create a campaign, view analytics overview

