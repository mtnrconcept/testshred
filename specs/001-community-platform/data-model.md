# Data Model: SkateConnect Community Platform

Created: 2025-10-30
Feature: ../spec.md

## Entities and Fields (logical)

- User: id, email (si exposé par OAuth), roles, subscriptionTier, preferences
- RiderProfile: userId, avatarUrl, coverUrl, bio, skills[], badges[]
- SponsorAccount: id, orgName, legal, apiKeys[], members[]
- Spot: id, title, location(lat,lon), media[], createdBy, status(moderation)
- Post: id, authorId, text, media[], mentions[], spotId?, reactions, comments[]
- Challenge: id, title, rules, period(start,end), participants[], winners[], badges[]
- Conversation: id, participantIds[], lastMessageAt
- Message: id, conversationId, senderId, body, media[], readBy[], sentAt
- Notification: id, type, userId, payload, read, createdAt
- Product: id, title, variants[], price, stock, rating
- Order: id, buyerId, items[], total, status, merchantAccountRef
- Campaign: id, sponsorId, objective, targeting, budget, status, creatives[]
- Spotlight: id, campaignId, assets[], schedule, status, metrics
- Opportunity: id, type, pipelineStage, ownerId, notes
- Event: id, title, start, end, location, description
- Badge: id, title, criteria, icon

## Relationships

- User 1–1 RiderProfile; User 1–N Post/Order/Conversation(Message via Conversation)
- SponsorAccount 1–N Campaign/Product/Spotlight
- Campaign 1–N Spotlight
- Conversation N–N User via participantIds
- Order N–1 SponsorAccount (marchand)

## Validation & Invariants

- Spots require title, valid coordinates, and at least one media on publish.
- Posts validate mentions to existing users; media types whitelisted.
- Challenges enforce period bounds; submissions only within window.
- Orders maintain atomic totals; status transitions: pending → paid|cancelled.
- Moderation status: visible|masked|removed; masked when ≥3 signalements jusqu’à revue.
- Data retention: purge rules appliquées selon 24/12/30 décrit.
