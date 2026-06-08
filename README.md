# Better Decisions — Deployment Guide

A harm-reduction app for your phone. No judgment, just a smarter way through it.

---

## What's in this folder

```
better-decisions/
├── public/
│   └── index.html      ← the entire app (mobile-first)
├── api/
│   └── suggest.js      ← serverless function that calls Claude
├── vercel.json         ← routing config
├── package.json
└── README.md
```

---

## Step-by-step: Deploy to your phone in ~10 minutes

### 1. Get your Anthropic API key
- Go to https://console.anthropic.com
- Sign in (or create a free account)
- Click **API Keys** → **Create Key**
- Copy the key (starts with `sk-ant-...`) — save it somewhere safe

### 2. Create a GitHub account (if you don't have one)
- Go to https://github.com and sign up (free)

### 3. Create a new GitHub repository
- Click the **+** button → **New repository**
- Name it: `better-decisions`
- Set it to **Private** (recommended — this is personal)
- Click **Create repository**

### 4. Upload the files
- On your new repo page, click **uploading an existing file**
- Upload ALL files keeping the folder structure:
  - `public/index.html`
  - `api/suggest.js`
  - `vercel.json`
  - `package.json`
- Click **Commit changes**

### 5. Deploy on Vercel
- Go to https://vercel.com and sign up with your GitHub account
- Click **Add New → Project**
- Import your `better-decisions` repository
- Click **Deploy** (don't change any settings)
- Wait ~30 seconds for it to build

### 6. Add your API key
- In Vercel, go to your project → **Settings** → **Environment Variables**
- Add:
  - Name: `ANTHROPIC_API_KEY`
  - Value: your key from Step 1
- Click **Save**
- Go to **Deployments** → click the three dots on the latest deployment → **Redeploy**

### 7. Open on your phone
- Vercel gives you a URL like `https://better-decisions-abc123.vercel.app`
- Open it on your phone's browser
- **Add to home screen** (on iPhone: Share → Add to Home Screen) so it feels like a real app

---

## Cost

- Vercel free tier: plenty for personal use
- Anthropic API: roughly $0.001 per request (fractions of a cent). 100 uses = ~10 cents.

---

## Your log

Your decision log is saved in your browser's local storage — it persists across sessions on your phone automatically. The "Past log" tab shows everything grouped by day.
