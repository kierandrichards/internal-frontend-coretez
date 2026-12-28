# Coretez (`coretez.io`) — React Web Application

Modern, enterprise-grade React application built with **Vite**, **React 18**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, pre-configured for local **Docker** execution and **Azure Static Web Apps** deployment.

## Quick Start with Docker

### Option 1: Production Build Preview (Nginx on Port 8080)
```bash
docker compose up --build web
```
Open [http://localhost:8080](http://localhost:8080) in your browser.

### Option 2: Live-Reload Dev Server for Local Tweaks (Port 5173)
```bash
docker compose --profile dev up --build dev
```
Open [http://localhost:5173](http://localhost:5173). Any edits to `src/` will hot-reload automatically.

## Customising Content & Links
All core copy, GitHub/LinkedIn URLs, services, case studies, and metrics are centralised in:
- `src/data/siteData.js`

Update `BRAND.githubUrl`, `BRAND.linkedinUrl`, and `BRAND.email` there before deploying.

Service subpages and their content are defined in `src/data/serviceAreas.js`; their optional architecture diagrams are rendered by `src/components/ServiceArchitectureDiagram.jsx`.

## Deploying to Azure Static Web Apps
1. Push this repository to GitHub or Azure DevOps.
2. Create an **Azure Static Web App** in the Azure Portal and connect your repository.
3. Use the following build settings:
   - **App location:** `/`
   - **Api location:** *(leave blank)*
   - **Output location:** `dist`
4. `public/staticwebapp.config.json` is already included to handle client-side SPA routing and HTTP security headers automatically.
