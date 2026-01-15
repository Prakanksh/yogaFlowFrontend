# ✅ Complete Deployment Checklist

## Current Status:
- ✅ Frontend code complete
- ✅ Git initialized & committed
- ✅ Remote added: https://github.com/Prakanksh/yogaFlowFrontend.git
- ⏳ Waiting: Push to GitHub (needs authentication)

---

## Step 1: Push to GitHub
- [ ] Push code using GitHub Desktop/VS Code OR Personal Access Token
- [ ] Verify files appear at: https://github.com/Prakanksh/yogaFlowFrontend

## Step 2: Deploy to Vercel
- [ ] Go to: https://vercel.com
- [ ] Sign up/Login with GitHub
- [ ] Import `yogaFlowFrontend` repository
- [ ] Add environment variable: `VITE_API_URL = https://yogaflowbackend.onrender.com/api`
- [ ] Deploy
- [ ] Get your Vercel URL (example: `https://yoga-flow-frontend.vercel.app`)

## Step 3: Update Backend CORS
- [ ] Go to: https://dashboard.render.com
- [ ] Select `yogaFlowBackend` service
- [ ] Go to "Environment" tab
- [ ] Find `CORS_ORIGIN` variable
- [ ] Update to: `https://YOUR-VERCEL-URL.vercel.app,http://localhost:5173`
- [ ] Save (backend will auto-redeploy)

## Step 4: Test Live App
- [ ] Visit your Vercel URL
- [ ] Test registration/login
- [ ] Test profile setup
- [ ] Test flow generation
- [ ] Test viewing flows

---

## 🎉 You're Live!

**Frontend**: `https://your-app.vercel.app`  
**Backend**: `https://yogaflowbackend.onrender.com/api`

---

## Need Help?
Tell me which step you're on and I'll help!
