# Kubernetes Mastery Application Architecture

## Purpose

This document defines the authoritative application architecture for the Kubernetes Mastery project.
The project is one continuous real-world application that progressively evolves from local development into a production-oriented Kubernetes architecture.

## Application Architecture

```text
USER
 |
 v
FRONTEND
React + Vite
 |
 v
BACKEND
Python + FastAPI
 |
 v
DATABASE
PostgreSQL
```

## Current Infrastructure

```text
AWS EC2 — Amazon Linux
│
├── Git Repository
│   └── ~/kubernetes-mastery
│
└── Kubernetes Cluster
    │
    └── kubernetes-mastery
        │
        └── PostgreSQL
            │
            ├── Deployment
            ├── Pod
            ├── Service
            ├── Secret
            └── PVC → PV
```

## Current Application State

```text
React + Vite
│
│ Not connected yet
▼
FastAPI
│
│ Not connected yet
▼
PostgreSQL
│
└── Running inside Kubernetes
```

## Target Communication Flow

```text
User
│
▼
React + Vite
│
│ HTTP
▼
FastAPI
│
│ PostgreSQL protocol
▼
postgresql:5432
│
▼
PostgreSQL Service
│
▼
PostgreSQL Pod
```

## Component Responsibilities

| Component | Responsibility |
| :--- | :--- |
| React + Vite | User interface |
| FastAPI | REST API and application logic |
| PostgreSQL | Persistent application data |
| Kubernetes | Application workload orchestration |
| Service | Stable network access to workloads |
| Secret | Sensitive database configuration |
| PersistentVolumeClaim | Storage request |
| PersistentVolume | Persistent storage |

## Kubernetes Namespace

The application Kubernetes resources use:

```text
kubernetes-mastery
```

## PostgreSQL Resources

```text
kubernetes-mastery
│
├── deployment/postgresql
├── pod/postgresql-*
├── service/postgresql
├── secret/postgresql-secret
└── pvc/postgresql-pvc
```

## PostgreSQL Network Endpoint

Applications inside the Kubernetes cluster use:

```text
postgresql:5432
```

The PostgreSQL Pod IP must not be used as the permanent database endpoint.
The Kubernetes Service provides the stable endpoint.

## Current Database Architecture

```text
FastAPI
│
│ PostgreSQL connection
▼
postgresql:5432
│
▼
ClusterIP Service
│
▼
PostgreSQL Pod
│
▼
PersistentVolumeClaim
│
▼
PersistentVolume
```

## Deployment Evolution

The application will progressively evolve through:

```text
Local Development
↓
Docker
↓
Self-Managed Kubernetes
↓
Helm / Kustomize
↓
GitHub Actions
↓
Amazon ECR
↓
Argo CD
↓
Amazon EKS
↓
Amazon RDS PostgreSQL
```

## Current Phase 1 State

- React + Vite frontend has been created.
- Python + FastAPI backend has been created.
- PostgreSQL has been deployed inside the Kubernetes cluster.
- Frontend-to-backend communication is not yet implemented.
- Backend-to-PostgreSQL communication is not yet implemented.

These communication paths will be established in subsequent Phase 1 steps.
