# Architecture Standard

## Purpose

Defines the architecture Portal SIAO must follow: Domain-Driven Design (DDD), Hexagonal Architecture (Ports & Adapters) and Clean Architecture, implemented in Node.js + TypeScript.

This document is the source of truth referenced by [TASK_STANDARD.md](TASK_STANDARD.md) for every task's "Technical Requirements" and "File Structure" sections.

---

## Guiding Principles

Every architectural decision must prioritize, in this order:

1. Functional correctness
2. Domain integrity
3. Simplicity
4. Low coupling
5. High cohesion
6. Testability
7. Scalability
8. Security
9. Performance
10. Maintainability

When performance conflicts with architecture, preserve the architecture unless there is concrete evidence of significant impact.

---

## Project Structure

```
src/
  domain/
    entities/
    value-objects/
    repositories/
    services/
    events/
    exceptions/

  application/
    use-cases/
    dto/
    ports/
    mappers/

  infrastructure/
    database/
    repositories/
    http/
    cache/
    queue/
    config/

  shared/
    utils/
    errors/
    constants/

  tests/
```

---

## Layer Responsibilities

### Domain

- Contains only business rules: Entities, Value Objects, Domain Services, Repository interfaces, Domain Events, Exceptions.
- Must never depend on Prisma, TypeORM, Express, HTTP, databases, or any external framework.
- Entities must be rich: protect their own state, validate invariants, expose behavior. Anemic models are not allowed.
- Use Value Objects for domain concepts (Email, CPF, Money, Phone, Address) instead of plain strings.

### Application

- Orchestrates use cases. Depends only on the Domain.
- Never accesses the database directly — all external communication goes through Ports (interfaces).
- Each Use Case has a single responsibility and never mixes business rules from different contexts.

### Infrastructure

- Implements database access, external APIs, cache, queues, ORM, HTTP and configuration.
- Must obey the interfaces (ports) defined by the upper layers — never the other way around.
- No business logic may live in Infrastructure.

### Controllers

- Only orchestrate HTTP requests: parse input, call a Use Case, map the result to a response.
- Never contain business logic.

### Repositories

- Only persist and retrieve data. Use the Repository Pattern.
- Use Cases depend on Repository interfaces defined in the Domain, never on TypeORM/Prisma directly.

---

## Dependency Rule

Dependencies always point inward:

```
Infrastructure → Application → Domain
```

- Domain depends on nothing.
- Application depends only on Domain.
- Infrastructure depends on Application and Domain (to implement their interfaces), never the reverse.
- Always depend on abstractions. Never instantiate dependencies directly inside a Use Case — use Dependency Injection / Inversion of Control.

---

## SOLID

All code must respect SRP, OCP, LSP, ISP and DIP. Any violation must be documented and justified.

---

## Never Do

- Put business logic in Infrastructure or Controllers.
- Access the database directly from a Use Case.
- Use static classes for business rules.
- Depend on infrastructure details from the Domain.
- Create God Objects or oversized methods/classes.
- Duplicate logic across layers.

---

## Architecture Decision Records (ADR)

Whenever a task introduces a relevant architectural decision (new external provider, database change, new module boundary), create an ADR containing:

- Context
- Problem
- Alternatives
- Decision
- Justification
- Consequences

Store ADRs under `docs/adr/`.

---

## References

- [CODE_STYLE.md](CODE_STYLE.md) — naming, SOLID, Clean Code rules.
- [TESTING_STANDARD.md](TESTING_STANDARD.md) — TDD and coverage expectations.
- [API_STANDARD.md](API_STANDARD.md) — how Controllers and routes expose the Application layer.
