# Push to GitHub - Authentication Required

## 🔐 You need to authenticate to push

### Option 1: Using Personal Access Token (Recommended)

1. **Create a Personal Access Token**:
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Name: "Yoga Flow Frontend"
   - Expiration: 90 days (or no expiration)
   - Select scopes: ✅ `repo` (Full control of private repositories)
   - Click "Generate token"
   - **Copy the token** (you won't see it again!)

2. **Push using token**:
   ```bash
   cd /Users/apple/Desktop/yogaFlowFrontend
   git push -u origin main
   ```
   When prompted:
   - Username: `Prakanksh`
   - Password: **Paste your token** (not your GitHub password!)

---

### Option 2: Using SSH (Alternative)

1. **If you have SSH keys set up**, change remote:
   ```bash
   cd /Users/apple/Desktop/yogaFlowFrontend
   git remote set-url origin git@github.com:Prakanksh/yogaFlowFrontend.git
   git push -u origin main
   ```

---

### Option 3: Use GitHub Desktop / VS Code

- Open the project in GitHub Desktop or VS Code
- Use the built-in Git UI to push

---

## ✅ After Successful Push

Once pushed, proceed to **Vercel deployment**!
