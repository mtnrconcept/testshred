# Feature Specification: SkateConnect Community Platform

**Feature Branch**: `001-community-platform`  
**Created**: 2025-10-30  
**Status**: Draft  
**Input**: User description: "SkateConnect est une plateforme communautaire pour riders et marques/sponsors, avec app web (Vite/React/TS) et cibles mobiles (Capacitor). Elle combine carte de spots, fil social, challenges, messagerie, boutique connectée, et un cockpit sponsor pour piloter campagnes et ventes."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Découvrir et partager des spots (Priority: P1)

Un rider connecté explore la carte des spots, consulte le détail d’un spot (médias, commentaires), ajoute un nouveau spot si nécessaire, et publie un post associé.

**Why this priority**: Cœur d’usage pour la communauté; génère du contenu et de l’engagement récurrents.

**Independent Test**: Tester qu’un rider peut découvrir un spot, en créer un nouveau, et publier un post lié, sans dépendre d’autres modules.

**Acceptance Scenarios**:

1. **Given** un rider connecté, **When** il ouvre la carte et sélectionne un spot, **Then** il voit la fiche détaillée avec médias et commentaires.
2. **Given** un rider connecté, **When** il ajoute un nouveau spot avec localisation et médias, **Then** le spot apparaît sur la carte et est visible publiquement.

---

### User Story 2 - Participer aux challenges (Priority: P2)

Un rider parcourt le catalogue des challenges, s’inscrit, publie sa participation, et consulte le classement et ses badges.

**Why this priority**: Accroît la rétention et l’activité avec des objectifs clairs et des récompenses.

**Independent Test**: Vérifier qu’un rider peut s’inscrire à un challenge, soumettre une participation, et voir son statut/badges.

**Acceptance Scenarios**:

1. **Given** un rider inscrit à un challenge, **When** il soumet une participation valide, **Then** sa contribution est visible et horodatée dans l’historique.
2. **Given** des participants multiples, **When** la période se termine, **Then** un vainqueur est affiché et le leaderboard est mis à jour.

---

### User Story 3 - Messagerie et notifications (Priority: P3)

Un rider échange en privé avec d’autres (conversations, statut de lecture) et reçoit des notifications pertinentes (panneau et préférences).

**Why this priority**: Communication directe et activation des retours augmentent la valeur sociale.

**Independent Test**: Envoyer/recevoir des messages et gérer les préférences de notifications sans dépendre d’autres modules.

**Acceptance Scenarios**:

1. **Given** deux riders, **When** l’un envoie un message, **Then** l’autre le reçoit avec accusé de lecture à l’ouverture.
2. **Given** un rider ayant désactivé un type d’alerte, **When** un événement correspondant survient, **Then** aucune notification n’est poussée.

---

### User Story 4 - Découvrir et acheter via la boutique (Priority: P4)

Un visiteur consulte des produits, leurs avis, et initie un achat via un parcours de paiement; un rider connecté peut suivre ses commandes.

**Why this priority**: Monétisation essentielle et valeur pour marques/riders.

**Independent Test**: Valider qu’un visiteur peut ajouter au panier et initier un paiement, et qu’un rider peut consulter l’historique.

**Acceptance Scenarios**:

1. **Given** un visiteur, **When** il consulte une fiche produit et clique CTA d’achat, **Then** un parcours de paiement démarre de bout en bout.
2. **Given** un rider connecté, **When** l’achat est confirmé, **Then** la commande figure dans son historique avec statut.

---

### User Story 5 - Cockpit sponsor: campagnes et boutique (Priority: P5)

Une marque crée des campagnes (objectifs, ciblage, budgets), gère une boutique (items, variantes, coupons), et suit analytics (reach, ventes).

**Why this priority**: Pilier pour l’acquisition de revenus côté marques/sponsors.

**Independent Test**: Créer/éditer une campagne, publier un spotlight, et consulter des tableaux de bord analytics indépendamment.

**Acceptance Scenarios**:

1. **Given** un sponsor, **When** il crée une campagne avec ciblage et fenêtre de diffusion, **Then** la campagne apparaît avec statut et estimations.
2. **Given** une boutique sponsor, **When** des ventes se produisent, **Then** les tableaux de bord reflètent CA, vues, conversion, et export sont disponibles.

### Edge Cases

- Cartes/Localisation: perte de GPS ou permissions refusées → l’app doit offrir une recherche manuelle et un fallback de localisation.
- Contenu: upload média échoué ou format non supporté → l’utilisateur est informé et peut réessayer/annuler.
- Paiement: paiement interrompu/annulé → la commande reste en statut « en attente » avec reprise possible ou annulation claire.
- Modération: signalements multiples d’un contenu/utilisateur → file d’examen et actions graduées (masquage, suspension).
- Gating: accès à une section sans palier requis → message clair et CTA d’upgrade.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Les utilisateurs MUST créer et gérer un compte avec profil (avatar, bio, compétences) et préférences.
- **FR-002**: Les riders MUST découvrir les spots via une carte interactive et consulter la fiche détaillée (médias, commentaires).
- **FR-003**: Les riders MUST pouvoir ajouter des spots avec coordonnées, description, et médias (avec attribution).
- **FR-004**: Le fil social MUST afficher des posts en temps quasi réel avec likes, commentaires et mentions.
- **FR-005**: Le module Challenges MUST proposer un catalogue, inscription, soumission, historique, badges et leaderboard.
- **FR-006**: La messagerie privée MUST supporter conversations, envoi/réception, et statut de lecture.
- **FR-007**: Le système de notifications MUST fournir un panneau, des préférences par type, et un historique récent.
- **FR-008**: La boutique publique MUST lister produits, avis/notes, et proposer un CTA d’achat vers un parcours de paiement complet.
- **FR-009**: Le cockpit sponsor MUST permettre création/édition de campagnes, spotlights, opportunités, et un planner avec statuts.
- **FR-010**: Les analytics sponsor MUST présenter tendances, filtres temporels/segments, et métriques (reach, activations, CA, conversion).
- **FR-011**: Les comptes sponsors MUST gérer une boutique: items, variantes, coupons, bundles, et exports.
- **FR-012**: Le système MUST prendre en charge des comptes marchands connectés et la réconciliation des paiements/commissions via un prestataire de paiement.
- **FR-013**: Les plans d’abonnement MUST gater les sections selon paliers: free-ride, shred-pass, pro-loc, brand-crew (accès décrit ci‑dessous).
- **FR-014**: Le contrôle d’accès MUST appliquer les droits utilisateurs selon palier et rôle (rider, sponsor, admin/CM).
- **FR-015**: Un module de modération MUST permettre signalement de contenus/utilisateurs et actions graduées.
- **FR-016**: L’agenda MUST exposer événements avec export ICS et intégration aux notifications.
- **FR-017**: Les préférences de confidentialité MUST permettre gestion de visibilité des profils/contenus et consentements.
- **FR-018**: Le système MUST fournir une recherche transversale (spots, riders, produits) avec filtres essentiels.
- **FR-019**: Les journaux d’audit MUST tracer actions critiques (modération, paiements, gestion boutique/campagnes).

Unclear or policy-dependent items:

- **FR-020**: L’authentification MUST être fournie via OAuth social (au minimum Google et Apple), avec création de compte et connexion par identité externe. Un mécanisme de récupération d’accès via le fournisseur choisi MUST être documenté.
- **FR-021**: La modération MUST respecter un SLA de 48 h pour le traitement des signalements; tout contenu recevant ≥ 3 signalements distincts est masqué automatiquement en attendant revue; un processus d’appel est offert aux auteurs.
- **FR-022**: Rétention MUST appliquer: messages 24 mois; journaux 12 mois; contenus supprimés conservés 30 jours avant purge définitive (sauf obligations légales contraires).

### Key Entities *(include if feature involves data)*

- **User**: identité, rôles, abonnements, préférences.
- **RiderProfile**: avatar, cover, bio, compétences, historique badges.
- **SponsorAccount**: informations légales, marque, accès cockpit, clés API.
- **Spot**: coordonnées, médias, métadonnées, auteur, statut modération.
- **Post**: auteur, texte, médias, mentions, likes, commentaires, liens spot.
- **Challenge**: titre, règles, période, participants, vainqueurs, badges.
- **Conversation**: participants, messages, statuts de lecture.
- **Notification**: type, cible, préférences, horodatage, état lu.
- **Product**: titre, variantes, prix, stock, avis.
- **Order**: lignes, montants, statut, acheteur, marchand connecté.
- **Campaign**: objectifs, ciblage, budget, statut, créas, fenêtres.
- **Spotlight**: contenus sponsorisés, fenêtres, statuts, performances.
- **Opportunity**: type (challenge/event/call), pipeline, statut.
- **Event**: titre, date/heure, lieu, export ICS.
- **Badge**: critères, attribution, visuel.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 80% des riders découvrent et consultent un spot en < 30 s.
- **SC-002**: 70% des inscriptions à un challenge aboutissent à une soumission valide.
- **SC-003**: 95% des messages sont délivrés en < 2 s et marqués lus en < 5 s après ouverture.
- **SC-004**: 90% des parcours d’achat initiés atteignent une page de confirmation (hors abandons volontaires).
- **SC-005**: Les sponsors créent et publient une campagne en < 10 min, avec au moins 3 métriques d’analytics disponibles en temps quasi réel.
- **SC-006**: < 1% des contenus font l’objet d’un signalement non traité au‑delà de 72 h.
