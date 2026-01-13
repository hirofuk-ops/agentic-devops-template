AzD Full-Stack Deployment Guide

This document shows a minimal flow to deploy the repository using `azd` (Azure Developer CLI).

Prerequisites:
- Azure CLI and azd installed
- Logged in: `az login` and `azd auth login`

Quick flow:

1. Initialize (first time)

```bash
cd <repo-root>
azd init
```

2. Provision and deploy

```bash
azd up
```

Notes:
- `azd` will provision infra and deploy components based on `azure.yaml` or templates in the repo.
- If you prefer manual infra, create resources first (resource group, storage, function app) and run `azd deploy` or use `azd up --no-provision`.

Security:
- Prefer OIDC for GitHub Actions; see infra `bicep.instructions.md` for OIDC guidance.
