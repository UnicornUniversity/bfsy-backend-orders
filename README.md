# BFSY — Internal orders: local backend

Requires Node.js 20 or later. No database server or Docker is needed. In this folder run `npm run setup` to install the locked npm dependencies from the npm registry, then `npm start`. API: `http://127.0.0.1:3104`. Swagger UI is at `/api-docs/` and OpenAPI at `/openapi.json`. In Swagger UI sign in using `/auth/login`, then enter the returned token in Authorize without the `Bearer` prefix to call protected operations. Run the frontend in a second terminal. To change the port use e.g. `PORT=3200 npm start` and configure the frontend accordingly. Ctrl+C stops the server. All data and sessions are in memory: restarting resets fixtures and invalidates sessions. `npm test` checks this backend; students must write their own frontend tests.

## Accounts and authentication

`alice` and `bob` have role `editor`; `viewer` has role `viewer`; `approver` has role `approver`; `technician` has role `technician`. All passwords are `demo-pass`. Accounts unrelated to this task have no special permissions. These are public exercise credentials.

`POST /auth/login` with JSON `{"username":"alice","password":"demo-pass"}` returns 200 and `{"token":"...","expiresAt":"...","user":{"id":"alice","displayName":"alice","role":"editor"}}`. All other API operations except `GET /health`, `POST /auth/login`, and the public documentation require `Authorization: Bearer TOKEN`. `GET /auth/me` returns the user object. `POST /auth/logout` without a request body returns 204 and immediately invalidates the token. Tokens are random in-memory server sessions valid for one hour and invalidated by restart.

## API contract

POST request bodies, except logout which has no body, are JSON with `Content-Type: application/json`. Successful responses with bodies are JSON; status is 200 unless otherwise stated. Unexpected fields, missing required fields and query parameters give 400. Strings with minimum length 1 must contain a non-whitespace character. `GET /health` returns `{"status":"ok"}` without authentication.

- `GET /items`: catalog (`id`, `name`, `price` in haléř, `stock` available).
- `GET /orders`: own orders. `GET /orders/{id}`: own order.
- `POST /orders`: editor, `{"itemId":"i1","quantity":1}` (integer 1–100); returns 201 and the order. Insufficient stock: 409 `INSUFFICIENT_STOCK`.

Order fields: `id`, `ownerId`, `itemId`, `quantity`, `unitPrice` in haléř, `status` (`created`), `createdAt`. The server records the current price and decreases stock. Item `i1` has two units; `i2` has ten. Fulfillment is not required for the frontend.

A foreign or nonexistent private record gives the same 404 error. The server determines identity, role, owner, ID and time. Concurrent changes are atomic within one server instance; multiple processes sharing storage are not supported.

## Errors

Errors are `{"errorCode":"..."}`: 400 `INVALID_INPUT`, 401 `INVALID_CREDENTIALS` or `UNAUTHENTICATED`, 403 `FORBIDDEN`, 404 `NOT_FOUND`, 409 as specified per operation, 413 `BODY_TOO_LARGE`, 415 `UNSUPPORTED_MEDIA_TYPE`, 500 `INTERNAL_ERROR`. On protected-operation 401 clear the login and private data; on 403 show insufficient permission. On 409 show the problem. Follow the applicable student assignment for data-refresh requirements. Hold the token in memory; on logout call the backend and clear the token and user data.

## Backend structure

- `server.js`: server startup.
- `src/composition.js`: constructs and connects dependencies.
- `src/api/router.js` and `src/api/routes.js`: Express application, shared HTTP handling and operation registration.
- `src/api/endpoints/`: a separate endpoint for each operation.
- `src/api/validation/`: separate input schemas checked with Ajv.
- `src/controller/`: a separate controller for each operation.
- `src/abl/`: separate application operations, identity, permission, ownership and domain-rule checks.
- `src/dao/`: in-memory store and sessions; `data/fixtures.js` provides initial data.
- `src/documentation/operations/`: documentation for individual operations; `src/documentation/openapi.js` composes OpenAPI.

Availability and state operations run synchronously in one process. State and sessions are isolated per server instance. The API and error codes are defined in the contract above.
