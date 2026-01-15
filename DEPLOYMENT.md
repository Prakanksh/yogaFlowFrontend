# Frontend Deployment Guide

## Deployment to Vercel (Recommended - Free & Fast)

### Prerequisites
- GitHub account
- Vercel account (free, no credit card required)

### Steps

1. **Push frontend to GitHub**
   ```bash
   cd /Users/apple/Desktop/yogaFlowFrontend
   git init
   git add .
   git commit -m "Initial commit - Yoga Flow Frontend"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/yogaFlowFrontend.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to: https://vercel.com
   - Click "Sign Up" (use GitHub to sign in)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Vite
     - **Root Directory**: ./
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
   - Add Environment Variable:
     - Key: `VITE_API_URL`
     - Value: `https://yogaflowbackend.onrender.com/api`
   - Click "Deploy"

3. **Wait for deployment** (usually 1-2 minutes)

4. **Your app will be live!** You'll get a URL like: `https://yoga-flow-frontend.vercel.app`

---

## Alternative: Deploy to Netlify (Also Free)

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**
   - Go to: https://netlify.com
   - Sign up with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository
   - Configure:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Add Environment Variable:
     - Key: `VITE_API_URL`
     - Value: `https://yogaflowbackend.onrender.com/api`
   - Click "Deploy site"

3. **Your app will be live!** You'll get a URL like: `https://yoga-flow-frontend.netlify.app`

---

## Environment Variables

The frontend needs this environment variable:

- `VITE_API_URL` = `https://yogaflowbackend.onrender.com/api`

Make sure to add this in your hosting platform's environment variables section.

---

## Verify Deployment

After deployment, test:
1. Visit your live URL
2. Try logging in
3. Test all features (Profile, Generate Flow, View Flows)
4. Check browser console for any errors

---

## Troubleshooting

- **CORS errors**: Make sure backend CORS allows your frontend domain
- **API not working**: Check that `VITE_API_URL` is set correctly
- **404 on refresh**: Make sure redirect rules are set (Vercel handles this automatically)
