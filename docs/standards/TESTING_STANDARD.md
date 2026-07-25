# Testing Standard

## Purpose

Defines how Portal SIAO writes and organizes automated tests. Referenced by every task's "Tests" section in [TASK_STANDARD.md](TASK_STANDARD.md).

---

## Test-Driven Development

Every feature follows TDD:

1. Write the test.
2. Run it and confirm it fails.
3. Implement the minimum code needed to pass.
4. Refactor.
5. Run the full suite again.

Never implement a feature before its tests exist.

---

## Test Types

### Unit Tests

- Cover Domain (Entities, Value Objects, Domain Services) and Application (Use Cases, DTOs, Mappers) in isolation.
- All external dependencies (repositories, HTTP, cache) are mocked/faked via their Domain interfaces.
- Location: `src/tests/unit/`, mirroring the `src/` structure.

### Integration Tests

- Cover Controllers + routes + real (or test-database) persistence, exercising a full request/response cycle.
- Location: `src/tests/integration/`.

---

## Required Coverage per Feature

Every Use Case / endpoint must have tests for:

- Happy path.
- Validation failures.
- Domain exceptions / business-rule violations.
- Authorization failures (401/403) when applicable.
- Not-found cases (404) when applicable.
- Edge cases (empty input, boundary values, duplicates).

A task without required tests must not be approved (see [ARCHITECTURE.md](ARCHITECTURE.md) and the Definition of Done in [TASK_STANDARD.md](TASK_STANDARD.md)).

---

## Test Design Rules

- Tests must be independent — never share mutable state.
- Tests must never depend on execution order.
- One assertion focus per test; test names describe the scenario and expected outcome (`should return 422 when title is missing`).
- Prefer building test data through factories/builders over duplicating literal objects across tests.

---

## Mocking

- Mock only at architectural boundaries (Repository interfaces, external services) — never mock the class under test.
- Use in-memory fake repositories for Use Case unit tests when a mocking library would obscure intent.

---

## References

- [ARCHITECTURE.md](ARCHITECTURE.md)
- [CODE_STYLE.md](CODE_STYLE.md)
- [API_STANDARD.md](API_STANDARD.md)
