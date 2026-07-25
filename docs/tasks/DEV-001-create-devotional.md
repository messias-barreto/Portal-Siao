# DEV-001 — Create Devotional

> Example task. Follows [../standards/TASK_STANDARD.md](../standards/TASK_STANDARD.md). Use this file as the reference model when writing new tasks.

---

## 1. Problem

Users have no way to record a devotional (a short daily reflection with a title, content and a date) in Portal SIAO. Without this, there's nothing to build future features (history, listing, sharing) on top of.

---

## 2. Solution

Add a `POST /api/devotionals` endpoint that validates the input, persists the devotional for the authenticated user, and returns the created resource. A devotional requires `title`, `content` and `devotionalDate` (which cannot be in the future).

---

## 3. Business Rules

- User must be authenticated.
- `title` is required.
- `content` is required.
- Each devotional belongs to exactly one user. Currently, the user_id attribute can be nullable to support future AI-generated devotionals.
- `devotionalDate` is required and cannot be in the future.

---

## 4. Development Plan

### Step 1 — Create Migration

Files

- `CreateDevotionalsTable`

Attributes (table `devotionals`)

- `id` — uuid, PK
- `user_id` — uuid, FK → `users.id`, null
- `title` — varchar(255), not null
- `content` — longtext, not null
- `devotional_date` — date, not null
- `created_at` — timestamp, not null
- `updated_at` — timestamp, not null

### Step 2 — Create Entity (Domain)

Files

- `Devotional`

Attributes (class `Devotional`)

- `id: string`
- `userId?: string | null`
- `title: string`
- `content: string`
- `devotionalDate: Date`
- `createdAt: Date`
- `updatedAt: Date`

### Step 3 — Create Repository

Files

- `DevotionalRepository` (interface, Domain)
- `TypeOrmDevotionalRepository` (implementation, Infrastructure)

### Step 4 — Create DTO

Files

- `CreateDevotionalDTO`

### Step 5 — Create Request Validation

Files

- `createDevotionalSchema` (required `title`, `content`; `devotionalDate` required and not in the future)

### Step 6 — Create Use Case

Files

- `CreateDevotionalUseCase`

### Step 7 — Create Controller

Files

- `DevotionalController`

Methods

- `create()`

### Step 8 — Register Routes

- `POST /api/devotionals`

---

## Status

`Example` — not implemented. Use as a template for real tasks (`DEV-002`, `DEV-003`, ...).
