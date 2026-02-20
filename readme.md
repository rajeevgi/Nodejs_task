# Backend Test API

## Overview

This project implements a local HTTP API to ingest and retrieve medical test data with strict discipline around:

- Manual validation
- Explicit database transactions
- Raw SQL (no ORM)
- Structured logging
- Environment-based configuration
- Deterministic duplicate handling

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2 (driver only)

---

## Architecture

Follows **Model–Controller–Routes (MVC)** pattern:
config/ → Database configuration
models/ → Raw SQL + transactions
controllers/ → Validation + response handling
routes/ → Endpoint definitions
server.js → Application entry point


No global mutable database connection is shared across requests.

---

## Database Schema

```sql
CREATE TABLE tests (
  test_id VARCHAR(50) PRIMARY KEY,
  patient_id VARCHAR(50) NOT NULL,
  clinic_id VARCHAR(50) NOT NULL,
  test_type VARCHAR(100) NOT NULL,
  result VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL
);
```

## API Endpoints
## POST /tests

- Request Body:

    {
    "test_id": "t123",
    "patient_id": "p001",
    "clinic_id": "c001",
    "test_type": "CBC",
    "result": "Normal"
    }

Behavior:

- Manual field validation
- Explicit BEGIN / COMMIT transaction
- Duplicate check
- Rollback on failure
- Returns 409 if test_id already exists

# Duplicate Handling Choice

## Option A – Reject with HTTP 409 Conflict

Reason:

- Prevents silent data mutation
- Ensures deterministic behavior
- Keeps client retry logic explicit

## GET /tests?clinic_id=<id>

Behavior:

- Validates query parameter
- Returns all tests for clinic
- 400 if missing parameter
- 404 if no records found

## Failure Handling

If a database operation fails:

- Transaction is rolled back
- Structured error log is generated
- Meaningful HTTP error is returned

Example structured log:

{
  "level": "error",
  "endpoint": "POST /tests",
  "error": "Database failure"
}

## Where the System Can Fail

- Database connection timeout
- Invalid environment variables
- Deadlocks
- Duplicate key conflicts
- Network interruption

All failures are explicitly handled.

## Debugging Data Inconsistency

- Inspect structured logs.
- Verify transaction boundaries.
- Run manual SQL queries.
- Check commit/rollback execution.
- Reproduce with same payload.

## Production vs Local

Production would include:

- Managed MySQL cluster
- Connection pooling tuning
- Centralized logging
- Authentication (JWT)
- Rate limiting
- TLS encryption
- Monitoring & health checks

# How to Run

1. Install dependencies: npm install
2. Configure .env
3. Start server: npm run dev

# Key Principles

- Raw SQL only
- Explicit transactions
- Manual validation
- Structured logging
- MVC separation
- Deterministic duplicate handling

This implementation prioritizes consistency, explicit failure handling, and backend engineering discipline.