================================================================================
                         GOOGLY PET - PROJECT OVERVIEW
================================================================================

PROJECT NAME: Googly Pet
DESCRIPTION:  Professional dog grooming, boarding, training, and veterinary 
              care services platform with admin management dashboard.

REPOSITORY:   https://github.com/Tanishktewetia/Googly.git
BRANCH:       main
LAST UPDATE:  October 25, 2025

================================================================================
                              PROJECT STRUCTURE
================================================================================

/frontend/        - Public-facing React website (customer portal)
                   - Main pages: Home, Services, Gallery, About, Contact, etc.
                   - Built with Vite, TypeScript, React, Tailwind CSS
                   - Dev server: npm run dev (port 5173)

/Admin/           - Admin dashboard for business management
                   - Manage bookings, services, team, banners, deals, galleries
                   - React 18 + TypeScript + Vite + Tailwind CSS
                   - Dev server: npm run dev (port 5174)

/backend/         - Node.js/Express API server
                   - Supabase (PostgreSQL) database integration
                   - Email notifications via nodemailer
                   - Routes: admin auth, bookings, services, gallery, etc.
                   - Dev server: npm run dev (port 5002)

/docs/            - Documentation (currently unused)
/LICENSE          - Project license

================================================================================
                            QUICK START GUIDE
================================================================================

PREREQUISITES:
  - Node.js v18+ and npm
  - PostgreSQL (via Supabase)
  - Environment variables configured (.env files)

SETUP INSTRUCTIONS:

1. CLONE REPOSITORY:
   git clone https://github.com/Tanishktewetia/Googly.git
   cd Googly

2. INSTALL DEPENDENCIES:
   
   Frontend:
     cd frontend
     npm install
   
   Admin Dashboard:
     cd Admin
     npm install
   
   Backend:
     cd backend
     npm install

3. CONFIGURE ENVIRONMENT VARIABLES:
   
   Create .env files in each folder:
   
   frontend/.env:
     VITE_API_URL=http://localhost:5002/api
   
   Admin/.env:
     VITE_API_URL=http://localhost:5002/api
   
   backend/.env:
     DATABASE_URL=<your-supabase-connection-string>
     JWT_SECRET=<your-secret-key>
     SMTP_HOST=<your-smtp-host>
     SMTP_PORT=<your-smtp-port>
     SMTP_USER=<your-smtp-user>
     SMTP_PASS=<your-smtp-password>

4. START DEVELOPMENT SERVERS:
   
   Option A - Run each in separate terminal:
     Frontend:
       cd frontend && npm run dev
     
     Admin Dashboard:
       cd Admin && npm run dev
     
     Backend:
       cd backend && npm run dev
   
   Option B - From root directory (if using concurrently):
     npm run dev:all

5. ACCESS APPLICATIONS:
   - Frontend:       http://localhost:5173
   - Admin:          http://localhost:5174
   - Backend API:    http://localhost:5002

================================================================================
                           PRODUCTION DEPLOYMENT
================================================================================

BUILD FOR PRODUCTION:

1. Frontend:
   cd frontend
   npm run build
   Output: frontend/dist/

2. Admin Dashboard:
   cd Admin
   npm run build
   Output: Admin/dist/

3. Backend:
   Node.js runs directly (no build step required).
   Use process manager (PM2) for production:
     pm2 start backend/src/server.js --name "googly-api"

DEPLOYMENT PLATFORMS (RECOMMENDED):

Frontend & Admin:
  - Vercel (https://vercel.com) - Recommended for Vite apps
  - Netlify (https://netlify.com)
  - AWS S3 + CloudFront
  - GitHub Pages (static only)

Backend API:
  - Heroku (node.js hosting)
  - Railway (https://railway.app)
  - Fly.io (https://fly.io)
  - AWS EC2 / ECS
  - DigitalOcean App Platform

Database:
  - Supabase (already integrated)
  - PostgreSQL managed service

CDN & Storage:
  - Cloudflare (DNS & CDN)
  - AWS CloudFront
  - Supabase Storage for media assets

================================================================================
                              SEO & METADATA
================================================================================

SITE INFORMATION:
  - Domain: https://googlypet.com
  - Primary Keyword: "googlypet" + related pet care keywords
  - Target Services: dog grooming, pet boarding, dog training, veterinary care

SEO FILES:
  - robots.txt          - Allows all bots, links to sitemap
  - sitemap.xml         - Lists main website routes for search engines
  - Meta tags in:
    * frontend/index.html  - Public site SEO metadata
    * Admin/index.html     - Admin portal (noindex, nofollow)

JSON-LD STRUCTURED DATA:
  - Organization/LocalBusiness schema embedded in frontend/index.html
  - Helps search engines understand site purpose and locality

OPTIMIZATION CHECKLIST:
  [✓] Meta descriptions on all pages
  [✓] Meta keywords list (curated for "googlypet" & related terms)
  [✓] Canonical URLs
  [✓] robots.txt configured
  [✓] sitemap.xml generated
  [✓] JSON-LD structured data
  [✓] OpenGraph tags for social sharing
  [✓] Twitter Card meta tags
  [ ] Image optimization (alt text, lazy loading)
  [ ] Mobile responsiveness testing
  [ ] Page speed optimization (Core Web Vitals)
  [ ] Backlink building

================================================================================
                            GIT & VERSION CONTROL
================================================================================

CURRENT STATUS:
  Branch:     main
  Remote:     origin (GitHub)
  .gitignore: Configured to exclude node_modules, dist, build, *.log

COMMON COMMANDS:

View status:
  git status

Add changes:
  git add .
  git add <filename>

Commit changes:
  git commit -m "Describe your changes"

Push to GitHub:
  git push origin main

Pull latest changes:
  git pull origin main

Create feature branch:
  git checkout -b feature/your-feature-name

================================================================================
                            MAINTENANCE & TROUBLESHOOTING
================================================================================

CLEAR BUILD CACHE & REINSTALL:
  rm -rf node_modules package-lock.json
  npm install

KILL STUCK DEV SERVERS:
  Windows PowerShell:
    Get-Process node | Stop-Process -Force
  
  Mac/Linux:
    pkill -f node

DATABASE MIGRATION:
  If schema changes required, manually run migrations in Supabase:
  - Navigate to Supabase dashboard
  - Create migration in SQL editor
  - Run migration script

CHECK PORT CONFLICTS:
  Windows PowerShell:
    netstat -ano | findstr :5002
    netstat -ano | findstr :5174
  
  Mac/Linux:
    lsof -i :5002
    lsof -i :5174

VIEW BACKEND LOGS:
  cd backend
  npm run dev

================================================================================
                              TECH STACK
================================================================================

FRONTEND:
  - React 18
  - TypeScript
  - Vite (build tool)
  - Tailwind CSS
  - React Router
  - Chart.js & react-chartjs-2 (data visualization)
  - Radix UI (component primitives)

ADMIN DASHBOARD:
  - React 18
  - TypeScript
  - Vite
  - Tailwind CSS
  - React Router
  - Chart.js
  - Context API (state management)

BACKEND:
  - Node.js
  - Express.js
  - Supabase (PostgreSQL database)
  - Nodemailer (email service)
  - JWT authentication
  - CORS support

DEVTOOLS:
  - Git version control
  - VS Code (recommended editor)
  - npm (package manager)

================================================================================
                            SUPPORT & CONTACT
================================================================================

GITHUB:    https://github.com/Tanishktewetia/Googly
ISSUES:    Create GitHub issue for bug reports
EMAIL:     (Add your support email)

================================================================================
                         END OF README.TXT
================================================================================
