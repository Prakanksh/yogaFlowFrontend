# Step-by-Step Deployment Instructions

## 🚀 Deploy Frontend to Vercel

### Step 1: Push Frontend to GitHub

```bash
cd /Users/apple/Desktop/yogaFlowFrontend

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Ready for deployment - Yoga Flow Frontend"

# Create a NEW repository on GitHub:
# 1. Go to: https://github.com/new
# 2. Repository name: yogaFlowFrontend
# 3. Make it PUBLIC (required for free Vercel)
# 4. Click "Create repository"

# Then connect and push:
git remote add origin https://github.com/YOUR_USERNAME/yogaFlowFrontend.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. **Go to**: https://vercel.com
2. **Sign up** with GitHub (click "Sign Up" → "Continue with GitHub")
3. **Authorize** Vercel to access your GitHub
4. **Click**: "Add New Project" button
5. **Import** your `yogaFlowFrontend` repository
6. **Configure Project**:
   - Framework Preset: **Vite** (should auto-detect)
   - Root Directory: `./` (leave as default)
   - Build Command: `npm run build` (leave as default)
   - Output Directory: `dist` (leave as default)
7. **Environment Variables**:
   - Click "Environment Variables"
   - Add:
     - **Key**: `VITE_API_URL`
     - **Value**: `https://yogaflowbackend.onrender.com/api`
     - **Environment**: Production, Preview, Development (select all)
8. **Click**: "Deploy" button

### Step 3: Wait for Deployment

- Vercel will build and deploy (usually 1-2 minutes)
- You'll see a success message with your URL
- Your URL will be: `https://yoga-flow-frontend.vercel.app` (or similar)

### Step 4: Update Backend CORS (IMPORTANT!)

Your frontend is live, but backend needs to allow requests from it:

1. **Get your Vercel URL** (from Step 3)
2. **Go to Render Dashboard**: https://dashboard.render.com
3. **Select** your `yogaFlowBackend` service
4. **Go to**: "Environment" tab
5. **Find** `CORS_ORIGIN` environment variable
6. **Update** it to include your Vercel URL:
   ```
   https://your-frontend-url.vercel.app,http://localhost:5173
   ```
   (Replace `your-frontend-url` with your actual Vercel URL)
7. **Save** and wait for redeploy (automatic)

### Step 5: Test Your Live App! 🎉

1. Visit your Vercel URL
2. Try registering a new account
3. Test all features:
   - ✅ Login/Register
   - ✅ Profile Management
   - ✅ Generate Flow
   - ✅ View Flows
   - ✅ Flow Details

---

## ✅ Checklist

- [ ] Frontend pushed to GitHub
- [ ] Frontend deployed to Vercel
- [ ] Environment variable `VITE_API_URL` set in Vercel
- [ ] Got frontend URL from Vercel
- [ ] Updated `CORS_ORIGIN` in Render backend
- [ ] Backend redeployed
- [ ] Tested login/register
- [ ] Tested all features

---

## 🆘 Troubleshooting

### CORS Errors?
- Make sure backend `CORS_ORIGIN` includes your Vercel URL
- Wait for backend to redeploy after updating CORS

### 404 Errors on Page Refresh?
- Vercel handles this automatically with `vercel.json` config

### API Not Working?
- Check `VITE_API_URL` is set correctly in Vercel
- Check backend is running on Render
- Check browser console for errors

---

## 🎉 You're Live!

Your complete Yoga Flow app is now live:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://yogaflowbackend.onrender.com/api`
