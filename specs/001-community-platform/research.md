# Research: SkateConnect Community Platform

Created: 2025-10-30
Feature: ../spec.md

## Decisions

### Authentification: OAuth social (Google, Apple)
- Decision: Adopter OAuth social comme méthode principale.
- Rationale: Onboarding fluide, réduction friction, sécurité déléguée.
- Alternatives: Email/mot de passe (plus de gestion sécurité); Mixte (plus complexe côté UX).

### Modération: SLA et masquage
- Decision: SLA 48 h; masquage automatique à ≥ 3 signalements distincts; processus d’appel.
- Rationale: Équilibre protection/charge opérationnelle; limitation abus.
- Alternatives: SLA 24 h (coûteux), 72 h (risque réputationnel accru).

### Rétention des données
- Decision: Messages 24 mois; journaux 12 mois; contenus supprimés 30 jours.
- Rationale: Équilibre privacy/coûts/analytiques; pratiques usuelles grand public.
- Alternatives: 12/6/14 (privacy renforcée), 36/24/60 (analyses approfondies mais coût/risk ↑).

### Paiements et marchands connectés
- Decision: Comptes marchands connectés avec réconciliation des commissions.
- Rationale: Séparation claire des fonds, conformité et scalabilité du réseau de vendeurs.
- Alternatives: Paiement direct plateforme (complexité fiscale accrue).

### Observabilité et audit
- Decision: Journalisation des actions critiques (modération, paiements, boutique/campagnes).
- Rationale: Traçabilité, conformité, diagnostic incidents.
- Alternatives: Journaux partiels (insuffisant pour enquêtes).

## Patterns & Best Practices

- Auth social: UX claire pour consentements; sécuriser redirections; gestion de session robuste.
- Modération: Outillage interne minimal (file, statut, historique actions, appels).
- Rétention: Plan de purge automatisée; export données utilisateur sur demande.
- Médias: Limites taille/format; reprises d’upload; génération vignettes.
- Cartographie: Gestion permissions localisation; fallback recherches manuelles.
- Messagerie: Indicateurs de livraison/lecture; protection anti-spam.
- Boutique: Parcours d’achat résilient; gestion des annulations; prévention fraude basique.


### Retention & purge hooks
- Add scheduled purge tasks in runtime to enforce 24/12/30 policy.

