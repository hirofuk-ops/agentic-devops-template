Back-end Deployment


This document describes how to deploy the Azure Functions backend.

Prerequisites:
- An Azure subscription with permission to create resources
- Azure CLI installed and logged in (`az login`)
- Azure Functions Core Tools (optional, for local publish)
- `azd` (Azure Developer CLI) recommended for full-stack quick deploy

1) Build locally

```bash
cd back
npm ci
npm run build
```

2) Deploy using Azure CLI (function app already created)

- Prepare an App Service Plan / Function App and resource group (example):

```bash
# create resource group
az group create -n my-rg -l japaneast

# create storage account (required for function app)
az storage account create -n mystorageacct123 -g my-rg -l japaneast --sku Standard_LRS

# create function app (Node 18)
az functionapp create -g my-rg -n my-func-app --storage-account mystorageacct123 --runtime node --runtime-version 18
```

- Deploy using `func` (from `back` directory):

```bash
cd back
npm ci
npm run build
func azure functionapp publish my-func-app --node
```

3) Deploy using Azure Developer CLI (`azd`) — recommended for full-stack

- Pre-requirements: define `azure.yaml` or follow `azd init` prompts. A minimal flow:

```bash
cd back
azd init --location japaneast
azd up
```

4) CI / GitHub Actions deployment (recommended automated flow)

- Add a GitHub Actions workflow that builds the `back` code and deploys when appropriate (e.g., push to `main` after PR checks pass). Use `azure/functions-action@v1` or `azure/webapps-deploy@v2`.

Example workflow snippet (inside .github/workflows/deploy-back.yml):

```yaml
name: Deploy backend
on:
	push:
		branches: [ main ]

jobs:
	build-and-deploy:
		runs-on: ubuntu-latest
		steps:
			- uses: actions/checkout@v4
			- uses: actions/setup-node@v4
				with:
					node-version: '18'
			- name: Install and build
				run: |
					cd back
					npm ci
					npm run build
			- name: Deploy to Azure Functions
				uses: azure/functions-action@v1
				with:
					app-name: ${{ secrets.AZURE_FUNCTIONAPP_NAME }}
					package: './back'
				env:
					AZURE_CLIENT_ID: ${{ secrets.AZURE_CLIENT_ID }}
					AZURE_CLIENT_SECRET: ${{ secrets.AZURE_CLIENT_SECRET }}
					AZURE_TENANT_ID: ${{ secrets.AZURE_TENANT_ID }}
```

Notes on secrets and permissions:
- Configure a Service Principal with Contributor role on the resource group (or narrower role) and store `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `AZURE_TENANT_ID`, and `AZURE_FUNCTIONAPP_NAME` in GitHub Secrets.
- Alternatively use OIDC (recommended) and grant the GitHub OIDC identity the appropriate role in the subscription. See the Bicep / infra instructions for OIDC guidance.

5) Local testing

- Use `local.settings.json` for local-only values (never commit secrets). Example values:

```json
{
	"IsEncrypted": false,
	"Values": {
		"FUNCTIONS_WORKER_RUNTIME": "node",
		"AzureWebJobsStorage": "UseDevelopmentStorage=true",
		"DB_CONN": "Server=(local);Database=mydb;User Id=sa;Password=yourpassword;"
	}
}
```

6) Rollback / redeploy

- Redeploy the previous commit or keep a release tag and deploy that tag via `func` or the Actions workflow. Consider adding a staging slot for zero-downtime swap.

Reference: follow Azure official docs for function app deployment and `azd` docs for full-stack deployments.

