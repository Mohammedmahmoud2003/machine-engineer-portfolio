# Deployment Guide - Machine Engineer Portfolio

## Quick Deploy with Vercel (Recommended - 5 minutes)

### Prerequisites:
- GitHub account (free at github.com)
- Vercel account (free at vercel.com)
- This project pushed to GitHub

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Create repository: `machine-engineer-portfolio`
3. Choose "Public" or "Private"
4. Click "Create repository"

### Step 2: Push Code to GitHub

Run these commands in your project folder:

```powershell
cd d:\ITI\JS\project
git init
git add .
git commit -m "Initial commit: Machine engineer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/machine-engineer-portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 3: Deploy Backend on Render.com

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Click "Build and deploy from a Git repository"
5. Connect to your GitHub repository
6. Fill in the form:
   - **Name:** `machine-engineer-backend`
   - **Runtime:** `Node`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
7. Click "Create Web Service"
8. ⏳ Wait 2-3 minutes for deployment
9. Copy your URL (will be: `https://machine-engineer-backend-xxx.onrender.com`)

### Step 4: Deploy Frontend on Vercel

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Add New Project"
4. Select your `machine-engineer-portfolio` repository
5. Fill in the form:
   - **Framework Preset:** React
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Add Environment Variable:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://machine-engineer-backend-xxx.onrender.com/api` (replace with your Render URL)
7. Click "Deploy"
8. ⏳ Wait 1-2 minutes
9. Your site is LIVE! 🎉

### Step 5: Get Your Public URLs

After deployment completes:
- **Frontend URL:** `https://your-project.vercel.app` (shown in Vercel dashboard)
- **Backend URL:** `https://machine-engineer-backend-xxx.onrender.com` (shown in Render dashboard)

---

## Update Production Backend URL

If you change anything, update the frontend environment:

1. Go to Vercel dashboard
2. Settings → Environment Variables
3. Update `VITE_API_URL` with new Render URL
4. Redeploy

---

## Troubleshooting

**Backend not connecting?**
- Check CORS_ORIGIN in backend/.env.production
- Update it to your Vercel frontend URL

**Images not loading?**
- Use full URLs (https://...) in photo fields
- Don't use localhost URLs in production

**Changes not live?**
- Push changes to GitHub: `git push`
- Vercel auto-redeploys on push
- Render auto-redeploys on push

---

## Important Files for Deployment

✅ `vercel.json` - Vercel configuration
✅ `.env.production` - Production environment variables
✅ `.gitignore` - What to exclude from Git
✅ Root `package.json` - Scripts for installation

---

## Need Help?

- **GitHub Help:** https://docs.github.com/en/get-started
- **Vercel Docs:** https://vercel.com/docs
- **Render Docs:** https://render.com/docs

Your site will be accessible worldwide! 🌍
