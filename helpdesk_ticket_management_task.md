## Helpdesk / Ticket Management System

### Duration

**2 Hours**

### Objective

Build a Helpdesk / Ticket Management System using **TypeScript**
for both backend and frontend.

The solution should demonstrate your ability to design REST APIs, work
with a relational database, implement authentication and authorization,
structure backend code, and build a functional React interface.

------------------------------------------------------------------------

## Technology Requirements

### Backend

-   Node.js
-   Express.js
-   TypeScript
-   PostgreSQL
-   JWT Authentication

### Frontend

-   React
-   TypeScript
-   Context API for authentication/user state

### CI/CD

Implement a basic CI/CD pipeline using **GitHub Actions** or an
equivalent CI/CD tool.

The pipeline should at minimum: - Install dependencies - Run
TypeScript/build checks - Run available tests - Fail the pipeline if the
build or tests fail

------------------------------------------------------------------------

## Application Flow

How the pieces fit together. Your folder names may differ --- the
separation of concerns is the point.

``` text
   BROWSER                                              SERVER                                   DATA
 ┌──────────────────────────────┐            ┌────────────────────────────────┐        ┌──────────────────┐
 │  React + TypeScript          │            │  Express + TypeScript          │        │   PostgreSQL     │
 │                              │            │                                │        │                  │
 │  ┌────────────────────────┐  │            │  ┌──────────────────────────┐  │        │  ┌────────────┐  │
 │  │  AuthContext           │  │            │  │  routes/                 │  │        │  │  users     │  │
 │  │  user · token          │  │            │  │  /api/auth  /api/tickets │  │        │  └─────┬──────┘  │
 │  │  isAuthenticated       │  │            │  └────────────┬─────────────┘  │        │        │ 1       │
 │  │  login() · logout()    │  │            │               ▼                │        │        │         │
 │  └───────────┬────────────┘  │            │  ┌──────────────────────────┐  │        │        │ N       │
 │              │               │            │  │  middleware/             │  │        │  ┌─────┴──────┐  │
 │  ┌───────────┴────────────┐  │  HTTP+JSON │  │  auth · rbac · validate  │  │        │  │  tickets   │  │
 │  │  Screens               │  │            │  └────────────┬─────────────┘  │        │  └────────────┘  │
 │  │  Login                 │  ├───────────►│               ▼                │        │                  │
 │  │  Ticket List           │  │  Bearer    │  ┌──────────────────────────┐  │        │  createdBy  ─┐   │
 │  │  Create Ticket         │  │  <JWT>     │  │  controllers/            │  │        │  assignedTo ─┴─► │
 │  │  Ticket Details        │  │◄───────────┤  │  parse req → send res    │  │        │      users.id    │
 │  └────────────────────────┘  │  JSON +    │  └────────────┬─────────────┘  │        │                  │
 │                              │  status    │               ▼                │        │                  │
 │  ┌────────────────────────┐  │  code      │  ┌──────────────────────────┐  │        │                  │
 │  │  api client            │  │            │  │  services/               │  │        │                  │
 │  │  attaches the token    │  │            │  │  business rules + SQL    │  ├───────►│                  │
 │  │  on every request      │  │            │  └────────────┬─────────────┘  │  pg    │                  │
 │  └────────────────────────┘  │            │               ▼                │  pool  │                  │
 │                              │            │  ┌──────────────────────────┐  │        │                  │
 │                              │            │  │  error handler (last)    │  │        │                  │
 │                              │            │  └──────────────────────────┘  │        │                  │
 └──────────────────────────────┘            └────────────────────────────────┘        └──────────────────┘
```

### Login

``` text
 User                Frontend                  API                       DB
  │                     │                       │                         │
  ├─ email + password ─►│                       │                         │
  │                     ├─ POST /api/auth/login►│                         │
  │                     │                       ├─ find user by email ───►│
  │                     │                       │◄── row (or none) ───────┤
  │                     │                       ├─ verify password hash   │
  │                     │                       │                         │
  │                     │◄── 200 { token, user }│   invalid → 401         │
  │                     ├─ store in AuthContext │                         │
  │◄─ redirect to list ─┤                       │                         │
```

### Authenticated request

``` text
 GET /api/tickets?page=1&limit=10&status=OPEN&sortBy=priority&sortOrder=desc
        │
        ▼
 ┌──────────────┐   no / bad token         ┌───────┐
 │ auth         ├─────────────────────────►│  401  │
 │ verify JWT   │                          └───────┘
 │ → req.user   │
 └──────┬───────┘
        ▼
 ┌──────────────┐   bad query / body       ┌───────┐
 │ validate     ├─────────────────────────►│  400  │
 │ params, enums│                          └───────┘
 └──────┬───────┘
        ▼
 ┌──────────────┐   role not allowed       ┌───────┐
 │ authorize    ├─────────────────────────►│  403  │
 │ role + scope │                          └───────┘
 └──────┬───────┘
        ▼
 ┌──────────────┐   id not found           ┌───────┐
 │ service      ├─────────────────────────►│  404  │
 │ + SQL query  │                          └───────┘
 └──────┬───────┘
        ▼
 ┌──────────────┐
 │  200 / 201    │  { items, page, limit, total, totalPages }
 └──────────────┘

 Anything thrown along the way falls through to the centralised
 error handler, which maps it to a status code and a JSON body.
```

### Scope, by role

``` text
                        ADMIN            AGENT                  USER
                          │                │                     │
  GET /api/tickets   all tickets     all tickets          only createdBy = me
  PUT /api/tickets/:id    any        assignedTo = me      only createdBy = me
  assignedTo field      may set        may set               may not set
  DELETE /api/tickets/:id  yes           403                    403

  Enforced in the API. The UI may hide controls, but hiding is not
  authorization --- every rule above is re-checked on the server.
```

------------------------------------------------------------------------

# Functional Requirements

## 1. Authentication

Implement a login API using email and password.

### Requirements

-   Authenticate the user using JWT.
-   Return an access token after successful login.
-   Protect all ticket-related APIs using authentication middleware.
-   Handle invalid credentials appropriately.

You may use seed/static users for the purpose of the assignment.

Example roles:

``` text
ADMIN
AGENT
USER
```

------------------------------------------------------------------------

## 2. Ticket Management

A ticket should contain at least:

``` text
id
title
description
priority
status
createdBy
assignedTo
createdAt
updatedAt
```

### Ticket Status

``` text
OPEN
IN_PROGRESS
RESOLVED
CLOSED
```

### Priority

``` text
LOW
MEDIUM
HIGH
URGENT
```

------------------------------------------------------------------------

## 3. Ticket APIs

Implement REST APIs for:

### Create Ticket

``` http
POST /api/tickets
```

A logged-in user should be able to create a ticket.

### Get Tickets

``` http
GET /api/tickets
```

Support:

-   Pagination
-   Search by title
-   Filter by status
-   Filter by priority
-   Filter by assigned user
-   Sorting

Example:

``` text
GET /api/tickets?page=1&limit=10&status=OPEN&priority=HIGH
```

### Sorting

Sorting must be implemented in the **API**, not in the frontend. Sorting
the rows of the current page on the client is not acceptable --- the
order must apply across the whole result set before pagination.

Accept two query parameters:

``` text
sortBy     title | status | priority | assignedTo | createdAt
sortOrder  asc | desc
```

Example:

``` text
GET /api/tickets?page=1&limit=10&sortBy=priority&sortOrder=desc
```

Requirements:

-   Every column shown in the ticket list must be sortable.
-   Default to `createdAt desc` when no sort is provided.
-   Validate `sortBy` and `sortOrder` against a whitelist and reject
    invalid values with `400`. Never interpolate them straight into SQL.
-   `priority` and `status` should sort in their logical order
    (`LOW < MEDIUM < HIGH < URGENT`), not alphabetically.
-   Sorting must combine correctly with search, filters and pagination.
-   Use a stable tie-breaker (for example `id`) so paging cannot repeat
    or drop rows.

### Get Ticket Details

``` http
GET /api/tickets/:id
```

### Update Ticket

``` http
PUT /api/tickets/:id
```

Allow appropriate fields such as:

-   Title
-   Description
-   Priority
-   Status
-   Assigned user

### Delete Ticket

``` http
DELETE /api/tickets/:id
```

Apply appropriate authorization rules for deletion.

------------------------------------------------------------------------

# 4. Authorization

Implement basic role-based authorization.

Suggested rules:

| Action        | ADMIN | AGENT             | USER        |
| ------------- | ----- | ----------------- | ----------- |
| Create Ticket | Yes   | Yes               | Yes         |
| View Tickets  | Yes   | Yes               | Own tickets |
| Update Ticket | Yes   | Assigned tickets  | Own tickets |
| Assign Ticket | Yes   | Yes               | No          |
| Delete Ticket | Yes   | No                | No          |

The authorization must be enforced on the **backend**. Do not rely only
on frontend UI restrictions.

------------------------------------------------------------------------

# 5. Database

Use PostgreSQL.

Design an appropriate relational schema for the application.

At minimum, you are expected to have tables/entities representing:

``` text
Users
Tickets
```

You may introduce additional tables if required.

Consider:

-   Primary keys
-   Foreign keys
-   Appropriate indexes
-   Timestamps
-   Nullable fields
-   Referential integrity

Provide database migrations or a clear database setup/initialization
mechanism.

------------------------------------------------------------------------

# 6. Validation & Error Handling

Implement proper request validation.

Examples:

-   Required fields
-   Valid email format
-   Valid ticket status
-   Valid ticket priority
-   Invalid ticket/user IDs

Implement centralized error handling where appropriate.

API responses should use appropriate HTTP status codes.

------------------------------------------------------------------------

# 7. Frontend

Build a simple React application using TypeScript.

### Required Screens

#### Login

-   Email
-   Password
-   Login button
-   Display authentication errors

#### Ticket List

Display:

-   Ticket title
-   Status
-   Priority
-   Assigned user
-   Created date

Provide:

-   Search
-   Status filter
-   Priority filter
-   Sorting on every column (title, status, priority, assigned user,
    created date), driven by the API's `sortBy` / `sortOrder` parameters
-   Pagination

#### Create Ticket

Provide a form for:

-   Title
-   Description
-   Priority

#### Ticket Details / Update

Allow authorized users to update ticket information.

------------------------------------------------------------------------

# 8. Context API

Use React Context API to manage authentication-related state.

At minimum, the context should manage:

``` text
Current user
Authentication status
Access token
Login
Logout
```

Avoid putting all application state into Context unnecessarily.

------------------------------------------------------------------------

# 9. Code Quality

The solution should demonstrate:

-   Clear project structure
-   Reusable components
-   Separation of concerns
-   Strong TypeScript typing
-   Meaningful variable/function names
-   Proper async/await handling
-   Environment variables for configuration
-   No hardcoded secrets
-   Clean and maintainable code

For the backend, a structure similar to the following is recommended:

``` text
src/
├── controllers/
├── services/
├── routes/
├── middleware/
├── models/
├── validators/
├── utils/
└── app.ts
```

You may use a different structure if you can justify it.

------------------------------------------------------------------------

# 10. CI/CD

Create a basic CI/CD workflow.

For example:

``` text
Developer pushes code
        ↓
CI Pipeline
        ↓
Install dependencies
        ↓
TypeScript / Build check
        ↓
Run tests
        ↓
Build application
        ↓
Pipeline succeeds/fails
```

The CI/CD configuration should be committed to the repository.

If time permits, you may also configure deployment to a cloud/platform
of your choice, but deployment is **not mandatory**.

------------------------------------------------------------------------

# Expected Deliverables

At the end of the 2-hour assignment, the following should be available:

-   Working backend
-   Working frontend
-   PostgreSQL database/schema
-   REST APIs
-   JWT authentication
-   Role-based authorization
-   Ticket CRUD
-   Pagination, filtering and sorting
-   React Context API implementation
-   Basic validation and error handling
-   CI/CD workflow
-   README with setup and run instructions

The application does not need to be production-ready. Focus on
**correctness, architecture, clean code, and demonstrating your
problem-solving approach**.

------------------------------------------------------------------------

# Important

You will be working on this assignment for **2 hours** while sharing
your screen and remaining connected to the team call.

You are encouraged to ask questions when requirements are unclear.
Explain your approach when making important technical decisions.

Prioritize the core requirements first. Do not spend excessive time on
UI styling.
