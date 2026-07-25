# Code Style Standard

## Purpose

Defines naming conventions, formatting and code-quality rules for Portal SIAO (Node.js + TypeScript). Complements [ARCHITECTURE.md](ARCHITECTURE.md), which owns layering and dependency rules.

---

## Language & Tooling

- TypeScript, `strict: true` (see [tsconfig.json](../../tsconfig.json)).
- Target ES2022, CommonJS modules.
- Never use `any` without an explicit, commented justification.
- Prefer `unknown` over `any` at boundaries, then narrow with type guards.

---

## Naming Conventions

| Element | Convention | Example |
|---|---|---|
| Classes / Entities | PascalCase, singular | `PrayerRequest` |
| Interfaces (Repository ports) | PascalCase, no `I` prefix | `PrayerRequestRepository` |
| Use Cases | `Create{Name}UseCase` | `CreatePrayerRequestUseCase` |
| DTOs | `Create{Name}DTO` / `Update{Name}DTO` | `CreatePrayerRequestDTO` |
| Controllers | `{Name}Controller`, singular | `PrayerRequestController` |
| Files | match the exported class/symbol | `PrayerRequestController.ts` |
| Routes files | `{name}.routes.ts`, camelCase | `prayerRequest.routes.ts` |
| Variables / functions | camelCase | `createPrayerRequest` |
| Constants | UPPER_SNAKE_CASE | `MAX_TITLE_LENGTH` |
| Database tables | snake_case, plural | `prayer_requests` |
| Database columns | snake_case | `prayer_date` |
| REST routes | kebab-case, plural | `/api/prayer-requests` |

---

## Clean Code

Always write:

- Readable code with explicit names.
- Small functions and short methods.
- Cohesive classes with a single responsibility.

Avoid:

- Unnecessary comments — code should be self-explanatory. Only comment the non-obvious "why" (a workaround, a hidden constraint).
- Duplication (DRY).
- God Objects.
- Giant methods.
- Excessive `switch`/nested conditionals.
- Speculative abstractions (YAGNI) — don't build for hypothetical future requirements.

---

## SOLID

- **SRP** — one reason to change per class/module.
- **OCP** — extend behavior without modifying existing, tested code.
- **LSP** — subtypes must be substitutable for their base types.
- **ISP** — prefer small, specific interfaces over large general-purpose ones.
- **DIP** — depend on abstractions (interfaces/ports), never on concrete infrastructure.

---

## Entities & Value Objects

- Entities protect their own state, validate invariants in the constructor/factory, and expose behavior — never public setters for invariant-bearing fields.
- Use Value Objects for domain concepts that have validation rules or equality semantics (Email, CPF, Money, Phone), instead of plain `string`/`number`.

---

## Error Handling

- Throw domain-specific exceptions (e.g. `PrayerRequestNotFoundError`), never a generic `Error`.
- Exceptions live in `src/domain/exceptions/` or `src/shared/errors/`.
- Never swallow errors silently; never catch an error you cannot meaningfully handle at that layer.

---

## Dependency Injection

- Never `new` a concrete infrastructure dependency inside a Use Case or Domain Service.
- Inject dependencies through constructors, typed against the Domain interface.

---

## Formatting

- Follow the repository's linter/formatter configuration once introduced (ESLint + Prettier). Until then, match the existing style in `src/` (2-space indentation, double quotes, semicolons, trailing newline).

---

## References

- [ARCHITECTURE.md](ARCHITECTURE.md)
- [TESTING_STANDARD.md](TESTING_STANDARD.md)
