# Kubernetes Mastery Backend

The backend service for the Kubernetes Mastery application.

## Technology

- Python
- FastAPI
- Uvicorn

## Application Entry Point

```text
app.main:app
```

## Run Locally

From the backend directory, activate the Python virtual environment and run:

```bash
python -m uvicorn app.main:app --reload
```

## Endpoints

### Root

```text
GET /
```

Returns basic application and service information.

### Health

```text
GET /health
```

Returns the current application health status.

## API Documentation

FastAPI provides interactive API documentation at:

```text
/docs
```

## Database

PostgreSQL integration is intentionally not implemented in this step.
Database configuration and connectivity will be established in the corresponding Phase 1 step.
