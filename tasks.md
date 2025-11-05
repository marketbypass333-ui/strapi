# Tasks: Strapi-based Social Media Management Platform

**Input**: Design documents from `/specs/001-social-media-platform/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/, research.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Paths are relative to the monorepo root (e.g., `packages/plugins/...`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the basic plugin structures using Strapi's generators.

- [ ] T001 [P] Generate the `social-integrations` plugin using `yarn strapi generate` in `packages/plugins/`
- [ ] T002 [P] Generate the `scheduler` plugin using `yarn strapi generate` in `packages/plugins/`
- [ ] T003 [P] Generate the `analytics` plugin using `yarn strapi generate` in `packages/plugins/`
- [ ] T004 [P] Generate the `campaigns` plugin using `yarn strapi generate` in `packages/plugins/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Configure the core integration with the social media API provider.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T005 Install `social-media-api` (Ayrshare) npm package in `packages/plugins/social-integrations/`
- [ ] T006 Implement a core `ayrshare-service` in `packages/plugins/social-integrations/server/services/ayrshare-service.ts` to wrap the Ayrshare API client.
- [ ] T007 Add a configuration page for the `social-integrations` plugin to allow admins to enter the Ayrshare API key in the Strapi Admin UI.
- [ ] T008 Create the `SocialAccount` content type based on `data-model.md` within the `social-integrations` plugin.
- [ ] T009 Implement the server-side logic for handling the OAuth callback from social platforms to securely store `SocialAccount` tokens.

**Checkpoint**: Foundation ready. Admins can configure the API key and connect social accounts.

---

## Phase 3: User Story 1 - Content Scheduling (Priority: P1) 🎯 MVP

**Goal**: Allow users to create, schedule, and publish a single post to multiple platforms.

**Independent Test**: A user can create a post, schedule it, and verify it gets published at the correct time to the selected accounts.

- [ ] T010 [US1] Create the `SocialMediaPost` content type based on `data-model.md` within the `scheduler` plugin.
- [ ] T011 [US1] Configure a cron job in `packages/plugins/scheduler/server/config/cron-tasks.ts` to run every minute and check for posts to be published.
- [ ] T012 [US1] Implement the cron job logic to fetch due posts and call the `ayrshare-service` from the `social-integrations` plugin to publish them.
- [ ] T013 [US1] Update the `SocialMediaPost` status to `published` or `failed` based on the API response.
- [ ] T014 [US1] Create a custom Admin UI view within the `scheduler` plugin for creating and managing social posts, replacing the default content-manager view.

**Checkpoint**: User Story 1 is fully functional and testable independently.

---

## Phase 4: User Story 2 - Basic Analytics Review (Priority: P2)

**Goal**: Provide a centralized dashboard to review basic post-engagement metrics.

**Independent Test**: A user can view the analytics dashboard and see correct like, share, and comment counts for a published post.

- [ ] T015 [P] [US2] Create the `AnalyticsSnapshot` content type based on `data-model.md` within the `analytics` plugin.
- [ ] T016 [US2] Configure a daily cron job in `packages/plugins/analytics/server/config/cron-tasks.ts`.
- [ ] T017 [US2] Implement the analytics cron job to fetch engagement data for recent posts using the `ayrshare-service` and save it as `AnalyticsSnapshot` entries.
- [ ] T018 [US2] Create a custom Admin UI view within the `analytics` plugin to display the collected analytics in a dashboard format.

**Checkpoint**: User Story 2 is fully functional and testable independently.

---

## Phase 5: User Story 3 - Campaign Grouping (Priority: P3)

**Goal**: Allow users to group posts into campaigns and track collective performance.

**Independent Test**: A user can create a campaign, associate posts with it, and view an aggregated performance report for that campaign.

- [ ] T019 [P] [US3] Create the `Campaign` content type based on `data-model.md` within the `campaigns` plugin.
- [ ] T020 [US3] Add the many-to-one relation from `SocialMediaPost` to `Campaign` by modifying the schema in `packages/plugins/scheduler/server/content-types/social-media-post/schema.json`.
- [ ] T021 [US3] Extend the `analytics` plugin's dashboard to include a campaign-level view that aggregates metrics from all associated posts.

**Checkpoint**: All user stories are independently functional.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories.

- [ ] T022 [P] Write README.md documentation for each new plugin (`social-integrations`, `scheduler`, `analytics`, `campaigns`).
- [ ] T023 Refine the UI/UX of the custom admin views for a more cohesive experience.
- [ ] T024 Implement comprehensive error handling for requirements FR-011 and FR-012.
- [ ] T025 [P] Create and run a performance test script to validate that the analytics dashboard loads within the 5-second threshold specified in SC-002.
- [ ] T026 [P] Conduct and document usability testing to verify a user can schedule a post in under 90 seconds (SC-001).
- [ ] T027 [P] Set up monitoring to track the publication success rate and validate it against the 99.9% target (SC-004).

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** can be done in parallel.
- **Phase 2 (Foundational)** depends on Phase 1 and blocks all other phases.
- **Phase 3 (US1)**, **Phase 4 (US2)**, and **Phase 5 (US3)** all depend on Phase 2. They can be worked on sequentially in priority order.

## Implementation Strategy

### MVP First (User Story 1 Only)

1.  Complete Phase 1: Setup
2.  Complete Phase 2: Foundational
3.  Complete Phase 3: User Story 1
4.  **STOP and VALIDATE**: The core functionality of scheduling and publishing a post is now complete and delivers immediate value.
