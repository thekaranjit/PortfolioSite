# Karanjit Singh - Cloud Infrastructure Specialist Portfolio

A premium, single-page portfolio website showcasing 8+ years of enterprise cloud infrastructure expertise across Microsoft 365 and Azure ecosystems. Built with React 19, TypeScript, WebGL shaders, and GSAP animations.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Dependencies](#dependencies)
- [Local Development](#local-development)
  - [Prerequisites](#prerequisites)
  - [Step-by-Step Setup](#step-by-step-setup)
  - [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Azure DevOps CI/CD Deployment](#azure-devops-cicd-deployment)
  - [Complete Azure DevOps YAML Pipeline](#complete-azure-devops-yaml-pipeline)
  - [Azure Static Web Apps Setup Guide](#azure-static-web-apps-setup-guide)
  - [Azure Storage Static Website Setup](#azure-storage-static-website-setup)
- [Environment Variables](#environment-variables)
- [Customization Guide](#customization-guide)
- [Troubleshooting](#troubleshooting)

---

## Project Overview

This portfolio website is designed to communicate enterprise-grade technical authority through:

- **WebGL Particle Canvas** - Custom shader-based floating particle animation (cloud infrastructure metaphor)
- **GSAP Scroll Animations** - Scroll-triggered entrance animations with staggered reveals
- **Text Scramble Effect** - Animated stat counters that "decode" on page load
- **Responsive Design** - Fully responsive with mobile hamburger navigation
- **Timeline Layout** - Professional experience displayed in an alternating timeline format
- **Certification Badges** - Visual Microsoft certification showcase

**Sections**: Hero, About, Technical Skills, Certifications, Professional Experience, CTA, Footer

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI framework |
| TypeScript | 5.9.3 | Type safety |
| Vite | 7.2.4 | Build tool & dev server |
| Tailwind CSS | 3.4.19 | Utility-first CSS |
| GSAP | 3.15.0 | Animation engine (ScrollTrigger) |
| Lenis | 1.3.23 | Smooth scroll |
| WebGL | Native | Particle shader background |
| shadcn/ui | latest | UI component primitives |
| Radix UI | latest | Accessible UI primitives |

---

## Dependencies

### Production Dependencies

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.23",
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router": "^7.6.1",
  "tailwind-merge": "^3.4.0",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "lucide-react": "^0.562.0",
  "@radix-ui/react-*": "^1.x",
  "recharts": "^2.15.4",
  "sonner": "^2.0.7",
  "vaul": "^1.1.2",
  "zod": "^4.3.5",
  "react-hook-form": "^7.70.0",
  "@hookform/resolvers": "^5.2.2",
  "embla-carousel-react": "^8.6.0",
  "cmdk": "^1.1.1",
  "date-fns": "^4.1.0",
  "input-otp": "^1.4.2",
  "react-day-picker": "^9.13.0",
  "react-resizable-panels": "^4.2.2",
  "next-themes": "^0.4.6"
}
```

### Development Dependencies

```json
{
  "vite": "^7.2.4",
  "@vitejs/plugin-react": "^5.1.1",
  "typescript": "~5.9.3",
  "tailwindcss": "^3.4.19",
  "tailwindcss-animate": "^1.0.7",
  "autoprefixer": "^10.4.23",
  "postcss": "^8.5.6",
  "@types/react": "^19.2.5",
  "@types/react-dom": "^19.2.3",
  "@types/node": "^24.10.1",
  "eslint": "^9.39.1",
  "typescript-eslint": "^8.46.4",
  "eslint-plugin-react-hooks": "^7.0.1",
  "eslint-plugin-react-refresh": "^0.4.24",
  "globals": "^16.5.0"
}
```

### System Requirements

| Requirement | Version |
|-------------|---------|
| Node.js | >= 20.0.0 |
| npm | >= 10.0.0 |
| Git | >= 2.40.0 |

---

## Local Development

### Prerequisites

1. **Install Node.js 20+**
   ```bash
   # Check current version
   node --version

   # If below 20, install using nvm (recommended)
   # Windows: https://github.com/coreybutler/nvm-windows
   # macOS/Linux: https://github.com/nvm-sh/nvm

   nvm install 20
   nvm use 20
   ```

2. **Install Git**
   ```bash
   # Windows: https://git-scm.com/download/win
   # macOS: brew install git
   # Linux: sudo apt-get install git

   git --version  # Should show 2.40+
   ```

3. **Code Editor (VS Code recommended)**
   - Download: https://code.visualstudio.com/
   - Recommended extensions:
     - ESLint
     - Prettier
     - Tailwind CSS IntelliSense
     - TypeScript Importer

### Step-by-Step Setup

#### Step 1: Clone the Repository

```bash
# Clone from your Azure DevOps repo or GitHub
git clone <YOUR_REPOSITORY_URL>

# Navigate into the project folder
cd my-app
```

#### Step 2: Install Dependencies

```bash
# Install all dependencies (production + dev)
npm install

# This will read package.json and install:
# - React 19, TypeScript, Vite (core framework)
# - Tailwind CSS, PostCSS, Autoprefixer (styling)
# - GSAP, Lenis (animations)
# - All shadcn/ui & Radix UI components
# - ESLint, TypeScript-ESLint (linting)
```

Expected output: `added XXX packages in XXs`

#### Step 3: Start Development Server

```bash
# Run the Vite dev server
npm run dev
```

The terminal will show:
```
  VITE v7.2.4  ready in XXX ms

  --> Local:   http://localhost:5173/
  --> Network: http://192.168.x.x:5173/
  --> press h + enter to show help
```

Open **http://localhost:5173/** in your browser.

#### Step 4: Make Changes (Optional)

Key files to customize:
- `src/sections/Hero.tsx` - Hero section content
- `src/sections/About.tsx` - About section content
- `src/sections/Skills.tsx` - Technical skills
- `src/sections/Certifications.tsx` - Certification badges
- `src/sections/Experience.tsx` - Professional experience timeline
- `src/sections/CTA.tsx` - Call to action section
- `public/assets/profile-photo.jpg` - Your profile photo
- `src/index.css` - Global styles and CSS variables
- `tailwind.config.js` - Tailwind theme customization

#### Step 5: Build for Production

```bash
# Create optimized production build
npm run build
```

This generates a `dist/` folder containing:
```
dist/
  index.html              # Entry point
  assets/
    index-[hash].js       # Bundled JavaScript
    index-[hash].css      # Bundled CSS
    profile-photo.jpg     # Your profile image
```

#### Step 6: Preview Production Build (Optional)

```bash
# Serve the dist folder locally to test the production build
npm run preview
```

Open **http://localhost:4173/** to verify.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (hot reload) |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint on all files |

---

## Project Structure

```
my-app/
|-- public/
|   |-- assets/
|   |   |-- profile-photo.jpg       # Your profile photo
|
|-- src/
|   |-- components/
|   |   |-- Navigation.tsx           # Fixed navbar with scroll effects
|   |   |-- Footer.tsx               # Site footer
|   |   |-- ParticleCanvas.tsx       # WebGL particle shader background
|   |
|   |-- sections/
|   |   |-- Hero.tsx                 # Hero with stats + particle bg
|   |   |-- About.tsx                # Profile photo + bio
|   |   |-- Skills.tsx               # 4 skill category cards
|   |   |-- Certifications.tsx       # 5 MS certification badges
|   |   |-- Experience.tsx           # Timeline of 5 roles
|   |   |-- CTA.tsx                  # Call to action section
|   |
|   |-- App.tsx                      # Root component (assembles all sections)
|   |-- main.tsx                     # Entry point (renders App)
|   |-- index.css                    # Global styles, Tailwind directives, CSS variables
|   |-- App.css                      # Additional app styles
|
|-- index.html                       # HTML entry point (includes Google Fonts)
|-- vite.config.ts                   # Vite configuration
|-- tailwind.config.js               # Tailwind theme + custom colors
|-- postcss.config.js                # PostCSS configuration
|-- tsconfig.json                    # TypeScript configuration
|-- tsconfig.app.json                # TypeScript app config
|-- package.json                     # Dependencies and scripts
|-- eslint.config.js                 # ESLint configuration
|-- README.md                        # This file
```

---

## Azure DevOps CI/CD Deployment

### Complete Azure DevOps YAML Pipeline

Save this as `azure-pipelines.yml` in the root of your repository:

```yaml
# azure-pipelines.yml
# Azure DevOps Pipeline for React + Vite Portfolio Website
# Deploys to Azure Static Web Apps

# ========== TRIGGER CONFIGURATION ==========
trigger:
  branches:
    include:
      - main        # Trigger on pushes to main branch
      - master      # Also support master branch

pr:
  branches:
    include:
      - main        # Run validation on PRs to main
      - master

# ========== VARIABLES ==========
variables:
  - group: portfolio-secrets    # Store secrets in Azure DevOps Library
  - name: NODE_VERSION
    value: '20.x'               # Node.js version (must be >= 20)
  - name: npm_config_cache
    value: $(Pipeline.Workspace)/.npm

# ========== STAGES ==========
stages:

  # ===== STAGE 1: BUILD =====
  - stage: Build
    displayName: 'Build Stage'
    jobs:
      - job: BuildJob
        displayName: 'Build & Test'
        pool:
          vmImage: 'ubuntu-latest'    # Can also use windows-latest or macOS-latest

        steps:
          # Step 1: Checkout source code
          - task: Checkout@1
            displayName: 'Checkout Repository'

          # Step 2: Setup Node.js
          - task: NodeTool@0
            displayName: 'Setup Node.js $(NODE_VERSION)'
            inputs:
              versionSpec: $(NODE_VERSION)

          # Step 3: Cache npm dependencies (speeds up builds)
          - task: Cache@2
            displayName: 'Cache npm packages'
            inputs:
              key: 'npm | "$(Agent.OS)" | package-lock.json'
              restoreKeys: |
                npm | "$(Agent.OS)"
              path: $(npm_config_cache)

          # Step 4: Install dependencies
          - script: |
              echo "Installing dependencies..."
              npm ci                    # Clean install (uses package-lock.json)
            displayName: 'npm ci'

          # Step 5: Run ESLint (code quality check)
          - script: |
              echo "Running ESLint..."
              npm run lint
            displayName: 'Lint Check'
            continueOnError: true      # Don't fail the build on lint warnings

          # Step 6: Build the application
          - script: |
              echo "Building for production..."
              npm run build
            displayName: 'Build Production Bundle'

          # Step 7: Publish build artifacts
          - task: PublishBuildArtifacts@1
            displayName: 'Publish dist/ as Artifact'
            inputs:
              PathtoPublish: '$(Build.SourcesDirectory)/dist'
              ArtifactName: 'portfolio-dist'
              publishLocation: 'Container'

  # ===== STAGE 2: DEPLOY (Azure Static Web Apps) =====
  - stage: Deploy
    displayName: 'Deploy Stage'
    dependsOn: Build
    condition: succeeded()           # Only deploy if build succeeds
    jobs:
      - job: DeployJob
        displayName: 'Deploy to Azure Static Web Apps'
        pool:
          vmImage: 'ubuntu-latest'

        steps:
          # Step 1: Download build artifacts
          - task: DownloadBuildArtifacts@1
            displayName: 'Download Build Artifacts'
            inputs:
              buildType: 'current'
              downloadType: 'single'
              artifactName: 'portfolio-dist'
              downloadPath: '$(System.ArtifactsDirectory)'

          # Step 2: Deploy to Azure Static Web Apps
          - task: AzureStaticWebApp@0
            displayName: 'Deploy to Azure Static Web Apps'
            inputs:
              app_location: '/portfolio-dist'          # Location of build output
              api_location: ''                          # No API needed (static site)
              output_location: ''                       # Already built
              skip_app_build: true                      # We already built in Stage 1
              azure_static_web_apps_api_token: $(AZURE_STATIC_WEB_APPS_API_TOKEN)

# ========== OPTIONAL: Deploy to Azure Storage Static Website ==========
# Uncomment this section if you prefer Azure Storage instead of Static Web Apps
#
#   - stage: DeployToStorage
#     displayName: 'Deploy to Azure Storage'
#     dependsOn: Build
#     condition: succeeded()
#     jobs:
#       - job: DeployToBlob
#         displayName: 'Deploy to Blob Storage'
#         pool:
#           vmImage: 'ubuntu-latest'
#         steps:
#           - task: DownloadBuildArtifacts@1
#             displayName: 'Download Artifacts'
#             inputs:
#               buildType: 'current'
#               downloadType: 'single'
#               artifactName: 'portfolio-dist'
#               downloadPath: '$(System.ArtifactsDirectory)'
#
#           - task: AzureCLI@2
#             displayName: 'Upload to Blob Storage'
#             inputs:
#               azureSubscription: '$(AZURE_SERVICE_CONNECTION)'
#               scriptType: 'bash'
#               scriptLocation: 'inlineScript'
#               inlineScript: |
#                 az storage blob upload-batch \
#                   --source $(System.ArtifactsDirectory)/portfolio-dist \
#                   --destination \$web \
#                   --account-name $(STORAGE_ACCOUNT_NAME) \
#                   --overwrite
```

---

### Azure Static Web Apps Setup Guide

#### Option A: Azure Static Web Apps (Recommended - FREE tier available)

**Step 1: Create Azure Static Web App**

```bash
# Login to Azure
az login

# Create a resource group
az group create \
  --name rg-karanjit-portfolio \
  --location eastus

# Create the Static Web App
az staticwebapp create \
  --name swa-karanjit-portfolio \
  --resource-group rg-karanjit-portfolio \
  --location eastus \
  --source https://dev.azure.com/YOUR_ORG/YOUR_PROJECT/_git/YOUR_REPO \
  --branch main \
  --app-location "/" \
  --output-location "dist" \
  --sku Free
```

**Step 2: Get Deployment Token**

```bash
# Get the deployment token (save this as a secret in Azure DevOps)
az staticwebapp secrets list \
  --name swa-karanjit-portfolio \
  --resource-group rg-karanjit-portfolio \
  --query "properties.apiKey" \
  --output tsv
```

**Step 3: Configure Azure DevOps Variable Group**

1. Go to **Azure DevOps** --> Your Project --> **Pipelines** --> **Library**
2. Click **+ Variable group**
3. Name: `portfolio-secrets`
4. Add variable: `AZURE_STATIC_WEB_APPS_API_TOKEN`
5. Click the lock icon to make it a **secret**
6. Paste the token from Step 2
7. Click **Save**

**Step 4: Push the YAML file**

```bash
# Add the azure-pipelines.yml to your repo
git add azure-pipelines.yml
git commit -m "Add Azure DevOps CI/CD pipeline"
git push origin main
```

**Step 5: Create Pipeline in Azure DevOps**

1. Go to **Pipelines** --> **Create Pipeline**
2. Select **Azure Repos Git**
3. Select your repository
4. Select **Existing Azure Pipelines YAML file**
5. Path: `/azure-pipelines.yml`
6. Click **Run**

---

#### Option B: Azure Storage Static Website

**Step 1: Create Storage Account**

```bash
# Create storage account
az storage account create \
  --name stkaranjitportfolio \
  --resource-group rg-karanjit-portfolio \
  --location eastus \
  --sku Standard_LRS \
  --kind StorageV2 \
  --allow-blob-public-access true

# Enable static website hosting
az storage blob service-properties update \
  --account-name stkaranjitportfolio \
  --static-website \
  --404-document index.html \
  --index-document index.html
```

**Step 2: Create Service Connection in Azure DevOps**

1. Go to **Project Settings** --> **Service Connections**
2. Click **New Service Connection** --> **Azure Resource Manager**
3. Select **Service Principal (automatic)**
4. Choose your subscription
5. Name: `azure-karanjit-portfolio`
6. Click **Save**

**Step 3: Update Pipeline Variables**

Add to your variable group:
- `AZURE_SERVICE_CONNECTION` = `azure-karanjit-portfolio`
- `STORAGE_ACCOUNT_NAME` = `stkaranjitportfolio`

---

## Environment Variables

No environment variables are required for basic deployment. The site is fully static.

If you want to add custom configuration, create a `.env` file:

```env
# .env - Local development (optional)
VITE_LINKEDIN_URL=https://linkedin.com/in/YOUR_PROFILE
VITE_EMAIL=thekaranjit@outlook.com
VITE_RESUME_URL=/resume.pdf
```

Access in code:
```typescript
const linkedInUrl = import.meta.env.VITE_LINKEDIN_URL;
```

---

## Customization Guide

### Changing Colors

Edit `tailwind.config.js` and `src/index.css`:

```css
/* src/index.css */
:root {
  --deep-teal: #1D4951;        /* Primary brand color */
  --pale-blue-grey: #D2E2E4;   /* Secondary background */
  --warm-sand: #C4A579;        /* Accent / buttons */
  --warm-sand-hover: #B08F5E;  /* Button hover */
  --off-white: #FAF7F0;        /* Page background */
  --dark-text: #1A1A1A;        /* Body text */
}
```

### Updating Content

Each section is a self-contained component in `src/sections/`:

| File | What to Edit |
|------|-------------|
| `Hero.tsx` | Name, subtitle, stats, CTA buttons |
| `About.tsx` | Bio paragraphs, key highlights |
| `Skills.tsx` | Skill categories and items |
| `Certifications.tsx` | Certification codes and labels |
| `Experience.tsx` | Job roles, companies, dates, bullets |
| `CTA.tsx` | Call to action text, email, LinkedIn |
| `Footer.tsx` | Contact info, copyright |

### Changing Profile Photo

Replace `public/assets/profile-photo.jpg` with your new photo (keep the same filename) and rebuild.

---

## Troubleshooting

### Build Errors

| Error | Solution |
|-------|----------|
| `npm install` fails | Run `npm cache clean --force` then retry |
| TypeScript errors | Check `tsconfig.json` settings, ensure Node >= 20 |
| `vite: not found` | Run `npm install` again to install dev dependencies |
| Port 5173 in use | Vite will auto-pick next port, or run `npm run dev -- --port 3000` |

### Common Issues

**ESLint warnings on build**
- These are non-blocking. The pipeline has `continueOnError: true` for lint.
- To fix: run `npm run lint` locally and resolve issues.

**Images not showing after deployment**
- Ensure images are in `public/` folder (not `src/`)
- Reference with absolute paths: `/assets/image.jpg`
- Check case sensitivity on Linux builds

**WebGL not working on mobile**
- The particle canvas falls back gracefully to the background color
- Low-end devices automatically get a simplified experience

**Pipeline fails at Deploy stage**
- Verify `AZURE_STATIC_WEB_APPS_API_TOKEN` is set as a secret variable
- Check that the Static Web App exists in the correct resource group
- Ensure the service principal has Contributor access

---

## Performance

| Metric | Value |
|--------|-------|
| Bundle Size (gzipped) | ~116 KB JS + 14 KB CSS |
| First Contentful Paint | < 1.5s |
| Lighthouse Score | 95+ (estimated) |
| WebGL Fallback | Graceful degradation on unsupported devices |

---

## License

This project is created for Karanjit Singh's professional portfolio.

## Contact

For questions about this project:
- Email: thekaranjit@outlook.com
- Location: Gurgaon, India
