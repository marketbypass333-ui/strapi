# Checklist: API & Data Requirements (MVP)

**Purpose**: To validate the quality and completeness of the API and Data Model requirements for the MVP (User Story 1: Content Scheduling), intended for a peer or lead review.
**Created**: 2025-11-05
**Feature**: [spec.md](./spec.md)

---

## Data Model Quality

- [ ] CHK001 - Are all fields for the `SocialMediaPost` and `SocialAccount` entities explicitly defined with clear, unambiguous types? [Clarity, Data Model §1, §2]
- [ ] CHK002 - Is the `status` enumeration for `SocialMediaPost` complete for the MVP lifecycle (e.g., does it cover `draft`, `scheduled`, `publishing`, `published`, `failed`)? [Completeness, Data Model §1]
- [ ] CHK003 - Are the relationships between `SocialMediaPost` and `SocialAccount` clearly defined and justified (e.g., many-to-many)? [Clarity, Data Model §1]
- [ ] CHK004 - Does the `SocialAccount` entity specify how sensitive data like `auth_token` should be stored (e.g., encrypted)? [Security, Data Model §2]
- [ ] CHK005 - Is the purpose of each field in the data model self-evident or described, avoiding ambiguity? [Clarity, Data Model]

## API Contract Quality

- [ ] CHK006 - Does the `POST /social-posts` endpoint schema in `openapi.yml` align completely with the `SocialMediaPost` entity in the data model? [Consistency, Contract §/social-posts]
- [ ] CHK007 - Are all potential error responses for the `POST /social-posts` endpoint defined (e.g., invalid `social_account` ID, expired token, platform API down)? [Coverage, Contract §/social-posts]
- [ ] CHK008 - Is the success response (`202`) clearly defined, and does it specify what data is returned to the client upon successful scheduling? [Clarity, Contract §/social-posts]
- [ ] CHK009 - Are authentication and authorization requirements for accessing the API endpoints specified or referenced? [Security, Gap]

## Requirement Clarity & Completeness (MVP Focus)

- [ ] CHK010 - Is the process for securely connecting a `SocialAccount` and obtaining the `auth_token` defined in the requirements? [Completeness, Spec §FR-001]
- [ ] CHK011 - Does the spec define the required behavior when a `scheduled_at` time is in the past? [Edge Case, Gap]
- [ ] CHK012 - Are the specific validation rules for the `content` field (e.g., character limits per platform) referenced or defined? [Clarity, Spec §FR-002]
- [ ] CHK013 - Does the spec clarify what should happen if a post is successfully published to some platforms but fails on others? [Exception Flow, Gap]
- [ ] CHK014 - Are the requirements for retrying a failed post publication specified (e.g., number of retries, interval)? [Recovery, Spec §Edge Cases]
