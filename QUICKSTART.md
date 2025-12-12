# 🚀 Quick Start Guide

Get your Sigmatic Labs website running in 60 seconds!

## Step 1: Extract Files

Extract the website package to a folder on your computer.

## Step 2: Start Test Server

### Mac / Linux:
```bash
./start-server.sh
```

### Windows:
```
Double-click: start-server.bat
```

### Manual (Any OS):
```bash
cd website
python3 -m http.server 8080
```

## Step 3: Open Browser

Visit: **http://localhost:8080**

## Step 4: Test Everything

Open the test page first: **http://localhost:8080/test.html**

This will verify all files loaded correctly.

## Step 5: Update Cal.com

Edit `website/index.html` line 257:

```javascript
calLink: "your-username/30min",
```

Change to your Cal.com username:

```javascript
calLink: "don/30min",  // Example
```

## Step 6: Deploy to Firebase

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting
# Choose: website as public directory

# Deploy
firebase deploy --only hosting
```

## ✅ That's It!

Your site is now live at: `https://YOUR-PROJECT.web.app`

## 🆘 Having Issues?

### CSS not showing?
- Make sure you're using a web server (not opening file directly)
- Run: `./start-server.sh`

### Can't start server?
- Install Python: https://www.python.org/downloads/
- Or use Firebase: `firebase serve`

### Need help?
Check the full README.md for detailed instructions.

---

**Next Steps:**
1. ✓ Test locally
2. ✓ Update Cal.com username  
3. ✓ Customize content
4. ✓ Deploy to Firebase
5. ✓ Go live!

Visit: http://localhost:8080/test.html to verify setup
