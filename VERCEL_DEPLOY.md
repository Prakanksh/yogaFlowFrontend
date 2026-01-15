# Deploy to Vercel - Step by Step

## After pushing to GitHub:

### 1. Go to Vercel
- Visit: https://vercel.com
- Sign up/Login with GitHub (click "Continue with GitHub")

### 2. Import Project
- Click **"Add New Project"** button
- Find and select **"yogaFlowFrontend"** repository
- Click **"Import"**

### 3. Configure Project
- **Framework Preset**: Vite (should auto-detect ✅)
- **Root Directory**: `./` (leave as default)
- **Build Command**: `npm run build` (should be auto-filled)
- **Output Directory**: `dist` (should be auto-filled)

### 4. Add Environment Variable (IMPORTANT!)
- Scroll down to **"Environment Variables"**
- Click **"Add"**
  - **Key**: `VITE_API_URL`
  - **Value**: `https://yogaflowbackend.onrender.com/api`
  - **Environments**: Select all (Production, Preview, Development)
- Click **"Add"** again to save

### 5. Deploy!
- Click **"Deploy"** button
- Wait 1-2 minutes for build
- ✅ Your app will be live!

### 6. Get Your Live URL
- After deployment, Vercel will show your URL
- Example: `https://yoga-flow-frontend.vercel.app`
- **Copy this URL** (you'll need it for next step)

---

## Next: Update Backend CORS

After you get your Vercel URL, we need to update the backend to allow requests from it.
