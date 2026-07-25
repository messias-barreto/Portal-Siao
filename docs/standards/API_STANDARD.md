# API Standard

## Purpose

Defines how the Portal SIAO REST API is designed and exposed via Express Controllers. Used by every task's "API" section in [TASK_STANDARD.md](TASK_STANDARD.md).

---

## Base

- Style: REST over HTTP/JSON.
- Base path: `/api`.
- Health check: `GET /health` (see [health.routes.ts](../../src/infrastructure/http/routes/health.routes.ts)).

---

## Routes

- Plural, kebab-case resource names: `/api/prayer-requests`, `/api/users`.
- Standard verbs/actions per resource:

| Action | Method | Route |
|---|---|---|
| List | GET | `/api/{resources}` |
| Get one | GET | `/api/{resources}/:id` |
| Create | POST | `/api/{resources}` |
| Update | PUT/PATCH | `/api/{resources}/:id` |
| Delete | DELETE | `/api/{resources}/:id` |

- Route files live in `src/infrastructure/http/routes/` and are named `{resource}.routes.ts`.
- Route files only wire `method + path → controller method`. No logic in the route file.

---

## Request

- Body payloads use camelCase JSON fields (e.g. `prayerDate`, not `prayer_date`).
- Every request body is validated before reaching the Use Case (see "Validation" below).

---

## Response

- Success responses return the created/updated resource as JSON, camelCase fields.
- List endpoints return `{ data: [...], meta: { ... } }` when pagination is involved.
- HTTP status codes:

| Situation | Status |
|---|---|
| Resource created | 201 |
| Resource fetched/updated | 200 |
| Resource deleted | 204 |
| Validation error | 422 |
| Not authenticated | 401 |
| Not authorized | 403 |
| Resource not found | 404 |
| Unexpected error | 500 |

---

## Validation

- Validate all incoming request data (body, params, query) before it reaches the Use Case.
- Reject unknown fields.
- Return a structured 422 response listing every failed field, e.g.:

```json
{
  "message": "Validation failed",
  "errors": {
    "title": ["title is required"]
  }
}
```

---

## Error Handling

- All errors funnel through a single Express error-handling middleware.
- Domain exceptions (see [CODE_STYLE.md](CODE_STYLE.md)) are mapped to the correct HTTP status in that middleware — Controllers never `try/catch` to build error responses themselves.
- Never leak stack traces or internal error details in production responses.

---

## Authentication & Authorization

- Protected routes require a valid auth token; unauthenticated requests return 401.
- Requests to a resource the caller cannot access return 403.

---

## Pagination

- Prefer cursor-based pagination for large collections; use `page`/`limit` query params only for small, bounded datasets.

---

## References

- [ARCHITECTURE.md](ARCHITECTURE.md) — Controllers only orchestrate; no business logic.
- [TESTING_STANDARD.md](TESTING_STANDARD.md) — every endpoint needs success, validation, unauthorized and not-found test cases.
