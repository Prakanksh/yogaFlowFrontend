# Quick Deployment Guide - Frontend

## Deploy to Vercel (Recommended - 5 minutes)

### Step 1: Push to GitHub

```bash
cd /Users/apple/Desktop/yogaFlowFrontend

# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Deploy Yoga Flow Frontend"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/yogaFlowFrontend.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. **Go to**: https://vercel.com
2. **Sign up** with GitHub (free, no credit card)
3. **Click**: "Add New Project"
4. **Import** your `yogaFlowFrontend` repository
5. **Configure**:
   - Framework Preset: **Vite**
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `dist` (default)
6. **Add Environment Variable**:
   - Key: `VITE_API_URL`
   - Value: `https://yogaflowbackend.onrender.com/api`
7. **Click**: "Deploy"

### Step 3: Done! 🎉

Your app will be live at: `https://yoga-flow-frontend.vercel.app` (or similar)

---

## Important Notes

✅ **Backend is already live**: https://yogaflowbackend.onrender.com/api  
✅ **CORS is configured** to accept requests from any origin  
✅ **Build tested** and working  

---

## Verify Deployment

1. Visit your Vercel URL
2. Test login/register
3. Test all features

---

## Need Help?

If you encounter issues:
- Check browser console for errors
- Verify environment variable is set in Vercel
- Make sure backend is running (check Render dashboard)
