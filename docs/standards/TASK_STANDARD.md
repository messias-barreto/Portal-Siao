# Task Standard

## Purpose

This document defines the standard for creating development tasks within the Portal SIAO project.

Every task must follow the same structure to ensure consistency and predictable implementation.

Tasks live in [docs/tasks/](../tasks/). Architecture, code style, API and testing conventions live in [docs/standards/](.) and are not repeated inside each task.

---

# Task Structure

Every task must contain exactly these 4 sections.

---

## 1. Problem

What is missing or broken today, and why it matters.

Example

Users have no way to record a devotional in Portal SIAO. Without it, there is nothing to build the future history/list features on top of.

---

## 2. Solution

What will be built to solve the problem, in one or two sentences.

Example

Add a `POST /api/devotionals` endpoint that validates the input, persists the devotional for the authenticated user, and returns the created resource.

---

## 3. Business Rules

Every rule the implementation must enforce.

Example

- User must be authenticated.
- `title` is required.
- `content` is required.
- Each devotional belongs to exactly one user.
- `devotionalDate` is required and cannot be in the future.

---

## 4. Development Plan

The implementation roadmap. Each step is small, independent, and names the files it touches.

Example

### Step 1 — Create Migration

Files

- `CreateDevotionalsTable`

Attributes (table `devotionals`)

- `id` — uuid, PK
- `user_id` — uuid, FK → `users.id`, not null
- `title` — varchar(255), not null
- `content` — text, not null
- `devotional_date` — date, not null
- `created_at` — timestamp, not null
- `updated_at` — timestamp, not null

### Step 2 — Create Entity (Domain)

Files

- `Devotional`

Attributes (class `Devotional`)

- `id: string`
- `userId: string`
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

- `createDevotionalSchema`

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

# Task File Naming

`docs/tasks/{PROJECT}-{NNN}-{kebab-case-summary}.md`

Example

`docs/tasks/DEV-001-create-devotional.md`
