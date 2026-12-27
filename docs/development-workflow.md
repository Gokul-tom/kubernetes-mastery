# Kubernetes Mastery Development Workflow

## Application Flow

```text
React + Vite
     |
     | /api
     v
FastAPI
     |
     | PostgreSQL connection
     v
127.0.0.1:15432
     |
     | kubectl port-forward
     v
PostgreSQL Service
     |
     v
PostgreSQL Pod
```

## Development Startup Order

Start the development environment in this order:

1. Verify PostgreSQL.
2. Start the PostgreSQL port-forward.
3. Start FastAPI.
4. Start React + Vite.
5. Verify the backend.
6. Verify PostgreSQL connectivity.
7. Run frontend validation.

## PostgreSQL Verification

```bash
kubectl get pods -n kubernetes-mastery
kubectl get service postgresql -n kubernetes-mastery
```

## PostgreSQL Port-Forward

```bash
kubectl port-forward -n kubernetes-mastery service/postgresql 15432:5432
```

## FastAPI

```bash
cd ~/kubernetes-mastery/backend
source .venv/bin/activate
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Verify:

```bash
curl http://127.0.0.1:8000/health
curl http://127.0.0.1:8000/health/database
```

## React + Vite

```bash
cd ~/kubernetes-mastery/frontend
npm run dev
```

Validate:

```bash
npm run lint
npm run build
```

## Git Workflow

Before committing:

```bash
git status
git diff
git diff --check
```

After verification:

```bash
git add docs/development-workflow.md
git commit -m "docs: establish development workflow"
git push origin main
```

Finally verify:

```bash
git status
git log -1 --oneline
```
