# Tasks: SkateConnect Community Platform

Branch: 001-community-platform  
Spec: specs/001-community-platform/spec.md  
Plan: specs/001-community-platform/plan.md

## Phase 1 — Setup

- [x] T001 Initialize feature docs structure per plan (verify folders) in specs/001-community-platform/
- [x] T002 Create app scaffolding folders per plan in app/{components,pages,services,state,assets}
- [x] T003 Create serverless/functions scaffolding folder in functions/http
- [x] T004 Configure linting and formatting rules (adopt project defaults) in ./.editorconfig
- [x] T005 Add basic routing and page placeholders in app/pages/
- [x] T006 Set up environment config placeholders (runtime, keys) in app/state/config.ts
- [x] T007 Create tests folders per plan in tests/{unit,integration,contract}

## Phase 2 — Foundational

- [ ] T008 Define shared types for entities from data-model in app/state/types.ts
- [ ] T009 [P] Create API client abstraction and error types in app/services/apiClient.ts
- [ ] T010 Establish auth session store and guards (OAuth social) in app/state/authStore.ts
- [ ] T011 [P] Create media upload utility with retries and type checks in app/services/mediaUpload.ts
- [ ] T012 Add audit logging hook points (client events) in app/services/audit.ts
- [ ] T013 Define serverless endpoint placeholders (readme + stubs) in functions/http/README.md
- [ ] T014 Wire basic navigation shell and layout in app/components/AppShell.tsx
 - [x] T008 Define shared types for entities from data-model in app/state/types.ts
 - [x] T009 [P] Create API client abstraction and error types in app/services/apiClient.ts
 - [x] T010 Establish auth session store and guards (OAuth social) in app/state/authStore.ts
 - [x] T011 [P] Create media upload utility with retries and type checks in app/services/mediaUpload.ts
 - [x] T012 Add audit logging hook points (client events) in app/services/audit.ts
 - [x] T013 Define serverless endpoint placeholders (readme + stubs) in functions/http/README.md
 - [x] T014 Wire basic navigation shell and layout in app/components/AppShell.tsx

## Phase 3 — User Story 1 (P1): Découvrir et partager des spots

Goal: Carte des spots, fiche détaillée, création de spot, post lié  
Independent test: Un rider découvre un spot, crée un nouveau, et publie un post lié.

 - [x] T015 [US1] Create Spot model interfaces and validators in app/state/types.ts
 - [x] T016 [P] [US1] Implement SpotsService: list/get/create in app/services/spotsService.ts
 - [x] T017 [US1] Implement Map view and spot detail UI in app/pages/SpotsPage.tsx
 - [x] T018 [P] [US1] Implement Create Spot form with media picker in app/components/spots/CreateSpotForm.tsx
 - [x] T019 [US1] Implement PostsService: create/by-spot in app/services/postsService.ts
 - [x] T020 [P] [US1] Add Post composer for spot detail in app/components/posts/SpotPostComposer.tsx
 - [x] T021 [US1] Contract doc for spots/posts endpoints in specs/001-community-platform/contracts/spots-openapi.yaml
 - [x] T022 [US1] E2E checklist doc for US1 flow in specs/001-community-platform/quickstart.md

## Phase 4 — User Story 2 (P2): Participer aux challenges

Goal: Catalogue, inscription, soumission, classement, badges  
Independent test: Un rider s’inscrit, soumet, et visualise badges/leaderboard.

 - [x] T023 [US2] Define Challenge entities and states in app/state/types.ts
 - [x] T024 [P] [US2] Implement ChallengesService: list/register/submit/history in app/services/challengesService.ts
 - [x] T025 [US2] Create Challenges page (catalog + detail) in app/pages/ChallengesPage.tsx
 - [x] T026 [P] [US2] Implement Submission UI with validation in app/components/challenges/SubmitEntry.tsx
 - [x] T027 [US2] Implement Leaderboard and badges panels in app/components/challenges/Leaderboard.tsx
 - [x] T028 [US2] Contract doc for challenges endpoints in specs/001-community-platform/contracts/challenges-openapi.yaml

## Phase 5 — User Story 3 (P3): Messagerie et notifications

Goal: Conversations privées et préférences de notifications  
Independent test: Envoi/réception de messages et gestion des préférences.

- [ ] T029 [US3] Define Conversation/Message types in app/state/types.ts
- [ ] T030 [P] [US3] Implement MessagesService: conversations/list/send/read in app/services/messagesService.ts
- [ ] T031 [US3] Build Conversations list and thread UI in app/pages/MessagesPage.tsx
- [ ] T032 [P] [US3] Implement read-receipts handling in app/services/messagesService.ts
- [ ] T033 [US3] Implement Notifications panel and prefs in app/pages/NotificationsPage.tsx
- [ ] T034 [US3] Contract doc for messages/notifications in specs/001-community-platform/contracts/messages-openapi.yaml
 - [x] T029 [US3] Define Conversation/Message types in app/state/types.ts
 - [x] T030 [P] [US3] Implement MessagesService: conversations/list/send/read in app/services/messagesService.ts
 - [x] T031 [US3] Build Conversations list and thread UI in app/pages/MessagesPage.tsx
 - [x] T032 [P] [US3] Implement read-receipts handling in app/services/messagesService.ts
 - [x] T033 [US3] Implement Notifications panel and prefs in app/pages/NotificationsPage.tsx
 - [x] T034 [US3] Contract doc for messages/notifications in specs/001-community-platform/contracts/messages-openapi.yaml

## Phase 6 — User Story 4 (P4): Boutique publique et achat

Goal: Listing produits, avis, CTA achat, historique commandes  
Independent test: Parcours d’achat jusqu’à confirmation; historique visible.

- [ ] T035 [US4] Define Product/Order types in app/state/types.ts
- [ ] T036 [P] [US4] Implement ShopService: products/list/get in app/services/shopService.ts
- [ ] T037 [US4] Create Shop listing and product detail pages in app/pages/ShopPage.tsx
- [ ] T038 [P] [US4] Implement Checkout starter and order capture in app/services/checkout.ts
- [ ] T039 [US4] Add Orders history page for rider in app/pages/OrdersPage.tsx
- [ ] T040 [US4] Contract doc for shop/checkout/orders in specs/001-community-platform/contracts/shop-openapi.yaml
 - [x] T035 [US4] Define Product/Order types in app/state/types.ts
 - [x] T036 [P] [US4] Implement ShopService: products/list/get in app/services/shopService.ts
 - [x] T037 [US4] Create Shop listing and product detail pages in app/pages/ShopPage.tsx
 - [x] T038 [P] [US4] Implement Checkout starter and order capture in app/services/checkout.ts
 - [x] T039 [US4] Add Orders history page for rider in app/pages/OrdersPage.tsx
 - [x] T040 [US4] Contract doc for shop/checkout/orders in specs/001-community-platform/contracts/shop-openapi.yaml

## Phase 7 — User Story 5 (P5): Cockpit sponsor (campagnes, analytics, boutique)

Goal: Créer campagnes, gérer boutique sponsor, analytics  
Independent test: Créer une campagne, publier un spotlight, consulter analytics.

- [ ] T041 [US5] Define Sponsor/Campaign/Spotlight entities in app/state/types.ts
- [ ] T042 [P] [US5] Implement SponsorService: campaigns/create/update/list in app/services/sponsorService.ts
- [ ] T043 [US5] Implement Sponsor Dashboard shell in app/pages/SponsorDashboardPage.tsx
- [ ] T044 [P] [US5] Implement Campaign editor with targeting/budget in app/components/sponsor/CampaignEditor.tsx
- [ ] T045 [US5] Implement Spotlights manager UI in app/components/sponsor/SpotlightManager.tsx
- [ ] T046 [P] [US5] Implement Analytics overview (reach/activations/CA/conv) in app/components/sponsor/AnalyticsOverview.tsx
- [ ] T047 [US5] Contract doc for campaigns/analytics in specs/001-community-platform/contracts/sponsor-openapi.yaml
 - [x] T041 [US5] Define Sponsor/Campaign/Spotlight entities in app/state/types.ts
 - [x] T042 [P] [US5] Implement SponsorService: campaigns/create/update/list in app/services/sponsorService.ts
 - [x] T043 [US5] Implement Sponsor Dashboard shell in app/pages/SponsorDashboardPage.tsx
 - [x] T044 [P] [US5] Implement Campaign editor with targeting/budget in app/components/sponsor/CampaignEditor.tsx
 - [x] T045 [US5] Implement Spotlights manager UI in app/components/sponsor/SpotlightManager.tsx
 - [x] T046 [P] [US5] Implement Analytics overview (reach/activations/CA/conv) in app/components/sponsor/AnalyticsOverview.tsx
 - [x] T047 [US5] Contract doc for campaigns/analytics in specs/001-community-platform/contracts/sponsor-openapi.yaml

## Phase 8 — Cross-cutting & Polish

- [ ] T048 Add gating by subscription tier (free-ride/shred-pass/pro-loc/brand-crew) in app/state/accessControl.ts
- [ ] T049 Integrate audit logging on critical actions in app/services/audit.ts
- [ ] T050 Add error boundaries and empty states across core pages in app/components/common/ErrorBoundary.tsx
- [ ] T051 Add accessibility checks for primary flows in specs/001-community-platform/quickstart.md
- [ ] T052 Update quickstart with demo scripts per story in specs/001-community-platform/quickstart.md
- [ ] T053 Review data retention hooks and purge triggers doc in specs/001-community-platform/research.md
 - [x] T048 Add gating by subscription tier (free-ride/shred-pass/pro-loc/brand-crew) in app/state/accessControl.ts
 - [x] T049 Integrate audit logging on critical actions in app/services/audit.ts
 - [x] T050 Add error boundaries and empty states across core pages in app/components/common/ErrorBoundary.tsx
 - [x] T051 Add accessibility checks for primary flows in specs/001-community-platform/quickstart.md
 - [x] T052 Update quickstart with demo scripts per story in specs/001-community-platform/quickstart.md
 - [x] T053 Review data retention hooks and purge triggers doc in specs/001-community-platform/research.md

## Dependencies (Story Order)

1. US1 (Spots + Post) — MVP
2. US2 (Challenges)
3. US3 (Messages + Notifications)
4. US4 (Shop + Orders)
5. US5 (Sponsor cockpit)

Foundational phases (Setup, Foundational) must complete before user stories. User stories can largely proceed in order; parallelizable tasks within each story are marked [P].

## Parallel Execution Examples

- US1: T016 (SpotsService) and T018 (CreateSpotForm) in parallel; T019 (PostsService) parallel with T017 (Map/Detail UI).
- US3: T030 (MessagesService) and T033 (Notifications panel) in parallel.
- US5: T044 (Campaign editor) and T046 (Analytics overview) in parallel.

## MVP Scope

- Complete Phase 1–2 and Phase 3 (US1).  
- Deliver map, spot detail, create spot, and spot-linked post flow with basic auth session and media upload.

## Format Validation

- All tasks use checklist format: “- [ ] T### [P]? [US#]? Description with file path”.
- Story labels appear only in story phases.
- Concrete file paths are provided for each task.
