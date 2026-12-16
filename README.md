# SK Clinics Management System

A clinic management dashboard built with **Next.js, React and TypeScript**, supported by a containerized production environment and automated CI/CD using **GitHub Actions and GitHub Container Registry (GHCR)**.

This project demonstrates practical application development and DevOps engineering workflows, from source code management to automated Docker image publishing and container verification.

## Project Overview

SK Clinics is a portfolio demonstration project featuring a clinic dashboard and patient management interface.

### Application Features

- Clinic dashboard
- Patient management interface
- Add, edit and delete patient records
- Patient search functionality
- Browser-based data persistence using localStorage
- Responsive application interface

> **Demo notice:** This is a portfolio project, not a production clinical system. Patient data is stored in browser localStorage. Use synthetic demonstration data only. It does not provide secure multi-user storage or production clinical data protection.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | Next.js 16 |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Code Quality | ESLint |
| Containerization | Docker |
| Local Orchestration | Docker Compose |
| CI/CD | GitHub Actions |
| Container Registry | GitHub Container Registry |
| Runtime | Node.js 22 |

## Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Install Dependencies]
    D --> E[ESLint]
    E --> F[TypeScript Validation]
    F --> G[Next.js Production Build]
    G --> H[Docker Buildx]
    H --> I[GitHub Container Registry]
    I --> J[Docker Pull]
    J --> K[Container Runtime]
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Dashboard |
| `/patients` | Patient management |

## Run Locally

### Prerequisites

- Node.js 22
- npm

### Installation

```bash
git clone https://github.com/tosifsheraz/sk-clinics-management-system.git
cd sk-clinics-management-system
npm ci
```

### Development Server

```bash
npm run dev
```

Open http://localhost:3000.

### Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Docker

The application uses a multi-stage Dockerfile:

1. Dependencies stage — installs dependencies.
2. Builder stage — generates the optimized Next.js application.
3. Runner stage — runs the standalone application using a non-root user.

### Build the Image

```bash
docker build -t sk-clinics-management-system:local .
```

### Run the Container

```bash
docker run -d \
  --name sk-clinics \
  -p 3000:3000 \
  sk-clinics-management-system:local
```

Open http://localhost:3000.

### Docker Compose

Start the application:

```bash
docker compose up -d --build
```

Check container health:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs -f
```

Stop the application:

```bash
docker compose down
```

The included Compose configuration maps host port `3003` to container port `3000`.

## CI/CD Pipeline

GitHub Actions automatically runs the workflow defined in:

`.github/workflows/ci-cd.yml`

### Continuous Integration

Triggered on pushes and pull requests targeting `main`.

The quality job performs:

1. Source code checkout.
2. Node.js 22 setup.
3. Dependency installation using `npm ci`.
4. ESLint validation.
5. TypeScript validation.
6. Next.js production build.

### Continuous Delivery

After a successful quality job, pushes to `main` trigger the Docker publishing job.

The workflow:

1. Sets up Docker Buildx.
2. Authenticates with GHCR using `GITHUB_TOKEN`.
3. Generates Docker image tags.
4. Builds and publishes the Docker image.
5. Uses GitHub Actions cache for Docker build layers.

### Container Security Scanning

After the Docker image is published, a dedicated security job runs
Trivy against the published GHCR image.

The security scan:

1. Scans operating system packages and application libraries.
2. Checks for CRITICAL and HIGH severity vulnerabilities.
3. Ignores vulnerabilities without available fixes.
4. Fails the workflow if qualifying vulnerabilities are detected.

The security job runs on pushes to `main` after successful Docker publishing.
It uses read-only package permissions to access the published image.

### Published Image Tags

- `latest`
- `sha-<short-commit-sha>`

## GitHub Container Registry

The Docker image is publicly available:

**Image:**

`ghcr.io/tosifsheraz/sk-clinics-management-system`

**Latest tag:**

`ghcr.io/tosifsheraz/sk-clinics-management-system:latest`

### Pull the Image

```bash
docker pull ghcr.io/tosifsheraz/sk-clinics-management-system:latest
```

### Run the Published Image

```bash
docker run -d \
  --name sk-clinics \
  -p 3000:3000 \
  ghcr.io/tosifsheraz/sk-clinics-management-system:latest
```

Open http://localhost:3000.

## Verification

The following have been successfully verified:

- ESLint validation in GitHub Actions.
- TypeScript validation in GitHub Actions.
- Next.js production build in GitHub Actions.
- Docker image build and publishing.
- Public GHCR package visibility.
- Independent pull of the published image.
- Dashboard endpoint returning HTTP 200.
- Patients endpoint returning HTTP 200.
- Local Docker Compose container health check.

Latest successful CI/CD run: `49887489670`.

## Repository

**GitHub:**
https://github.com/tosifsheraz/sk-clinics-management-system

**Container Registry:**
https://github.com/users/tosifsheraz/packages/container/package/sk-clinics-management-system

## Future Improvements

- Automated application tests.
- Dependency updates with Dependabot.
- CodeQL security analysis.
- Software Bill of Materials (SBOM).
- Database integration for persistent application data.
- Enhanced monitoring and observability.

---

**Developed as a practical application and DevOps engineering portfolio project.**