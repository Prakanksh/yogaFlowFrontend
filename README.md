# Yoga Flow Frontend

A modern, responsive React web application for personalized yoga practice flows.

## 🚀 Live Demo

**Frontend**: [Your Vercel URL]  
**Backend**: https://yogaflowbackend.onrender.com/api

## ✨ Features

- 🔐 Authentication (Login/Register)
- 👤 Profile Management (Level, Diseases, Body Parts, Injuries)
- ✨ Flow Generation (Practice & Heal flows)
- 📋 Flow List with Filtering & Search
- 📖 Flow Detail View
- 📱 Fully Responsive (Mobile-first design)
- 🎨 Clean & Minimalistic UI

## 🛠️ Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - API calls
- **Modern CSS** - Responsive design

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

The app will start at `http://localhost:5173`

## 🏗️ Build

```bash
npm run build
```

Build output will be in the `dist/` directory.

## 🌐 Deployment

See [DEPLOY_STEPS.md](./DEPLOY_STEPS.md) for detailed deployment instructions.

Quick deploy to Vercel:
1. Push to GitHub
2. Import to Vercel
3. Add environment variable: `VITE_API_URL=https://yogaflowbackend.onrender.com/api`
4. Deploy!

## 📝 Environment Variables

Create a `.env` file:

```env
VITE_API_URL=https://yogaflowbackend.onrender.com/api
```

## 📱 Responsive Design

- **Mobile**: Bottom navigation, touch-friendly
- **Desktop**: Top navigation, larger layouts
- **Tablet**: Optimized middle ground

## 🎯 Project Structure

```
src/
  ├── components/    # Reusable UI components
  ├── pages/         # Page components
  ├── services/      # API services
  ├── contexts/      # React contexts (Auth)
  └── styles/        # Global styles
```

## 📄 License

ISC
