# Azure Static Web App Deployment Plan

Status: Ready for Azure deployment token configuration

## Intent
Prepare Git branches and a GitHub Actions workflow for deploying the React/Vite app to Azure Static Web Apps when changes are merged into `prod`.

## Repository
- Existing application: React/Vite
- Remote: https://github.com/kierandrichards/internal-frontend-coretez.git
- Current branch: dev
- Default GitHub branch: dev

## Completed Branch Strategy
- Renamed local and remote main branch to dev
- Created prod from dev
- Pushed dev and prod to GitHub
- Deleted remote main
- Configured prod to require one approving review, block force pushes/deletion, enforce approval for admins, and require resolved conversations

## Workflow
- File: .github/workflows/azure-static-web-app-prod.yml
- Trigger: merged pull request targeting prod
- Build: npm ci and npm run build
- Output: dist
- Deploy action: Azure/static-web-apps-deploy@v1
- Required secret: AZURE_STATIC_WEB_APPS_API_TOKEN

## Azure Context
- Azure Static Web App: Not yet created or configured
- Deployment token: Not yet stored as a GitHub Actions secret

## Next Configuration Step
Create or identify the Azure Static Web App, copy its deployment token, and add it to GitHub as the repository secret AZURE_STATIC_WEB_APPS_API_TOKEN. The workflow will then deploy automatically after an approved merge to prod.
