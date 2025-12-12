# Sigmatic Labs Website - Complete Package

This package contains your fully functional website with properly separated HTML, CSS, and JavaScript files.

## 📁 Package Contents

```
website-package/
├── website/
│   ├── index.html          # Main HTML structure
│   ├── styles.css          # All CSS styles
│   └── script.js           # JavaScript functionality
├── start-server.sh         # Quick test server (Mac/Linux)
└── README.md               # This file
```

## ✅ Files Are Properly Connected

All files reference each other correctly:
- `index.html` loads `styles.css` and `script.js`
- All paths are relative (`./ `)
- Works on any web server

## 🚀 How to Test Locally

### Option 1: Quick Test Script (Recommended)
```bash
./start-server.sh
```
Then open: http://localhost:8080

### Option 2: Python (Most Common)
```bash
cd website
python3 -m http.server 8080
```
Then open: http://localhost:8080

### Option 3: Node.js
```bash
cd website
npx http-server -p 8080
```
Then open: http://localhost:8080

### Option 4: PHP
```bash
cd website
php -S localhost:8080
```
Then open: http://localhost:8080

### Option 5: Firebase (Production-Ready)
```bash
# From project root
firebase serve
```
Then open: http://localhost:5000

## 🎯 Before You Test

### 1. Update Cal.com Username

Edit `website/index.html` around line 257:

```javascript
calLink: "your-username/30min",  // Change this!
```

Replace with your actual Cal.com booking link, for example:
```javascript
calLink: "don/30min",
```

### 2. Test Everything Works

Once the server is running, check:
- ✓ Dark theme with green/cyan accents shows
- ✓ Navigation menu works
- ✓ Mobile hamburger menu toggles
- ✓ Smooth scrolling when clicking links
- ✓ Service cards have hover effects
- ✓ Cal.com widget loads in Mentoring section
- ✓ Contact form displays correctly
- ✓ All animations work

## 📦 Deploy to Firebase

### Setup (First Time)

```bash
# 1. Install Firebase CLI
npm install -g firebase-tools

# 2. Login
firebase login

# 3. Initialize (from project root)
firebase init hosting

# Select options:
# - Public directory: website
# - Single-page app: No
# - Overwrite files: No

# 4. Deploy
firebase deploy --only hosting
```

### Update Site (After Changes)

```bash
# 1. Test locally first
cd website
python3 -m http.server 8080

# 2. Deploy when ready
firebase deploy --only hosting
```

## 🎨 Customization

### Change Colors

Edit `website/styles.css` lines 2-9:

```css
:root {
    --bg-dark: #0a0e1a;              /* Background color */
    --accent-primary: #00ff88;        /* Green accent */
    --accent-secondary: #00d4ff;      /* Cyan accent */
    --text-primary: #ffffff;          /* Main text */
    --text-secondary: #a0a8c0;        /* Secondary text */
}
```

### Update Content

Edit `website/index.html`:
- Services descriptions (lines 45-85)
- Stats section (lines 93-110)
- About section (lines 135-145)
- Contact info (lines 160-170)

### Modify Behavior

Edit `website/script.js`:
- Mobile menu behavior
- Form submission
- Scroll animations
- Contact form backend integration

## 🔧 File Structure Explained

### index.html
- Clean semantic HTML5
- Proper meta tags for SEO
- Loads external CSS and JS with relative paths
- Cal.com integration included

### styles.css
- CSS custom properties (variables) for easy theming
- Mobile-first responsive design
- Smooth animations and transitions
- Glassmorphism effects
- All breakpoints for mobile, tablet, desktop

### script.js
- Mobile menu toggle
- Smooth scroll navigation
- Intersection Observer for scroll animations
- Contact form handler
- Cal.com scroll helper

## 🌐 Browser Compatibility

Works on:
- ✓ Chrome (latest)
- ✓ Firefox (latest)
- ✓ Safari (latest)
- ✓ Edge (latest)
- ✓ Mobile browsers (iOS/Android)

## 📱 Mobile Features

- Hamburger menu for navigation
- Touch-friendly tap targets
- Responsive typography
- Mobile-optimized layouts
- Fast loading on mobile networks

## 🔒 Security

The package includes:
- Content Security headers (when deployed via Firebase)
- XSS protection
- No external dependencies (except Cal.com and fonts)
- Form validation
- HTTPS enforced (when on Firebase)

## 💡 Common Issues

### CSS Not Loading?
**Problem:** Opening `index.html` directly in browser (file://)
**Solution:** Must use a web server (see testing options above)

### Mobile Menu Not Working?
**Problem:** JavaScript not loading
**Solution:** Check browser console, ensure running via web server

### Cal.com Widget Not Showing?
**Problem:** Username not updated or incorrect event type
**Solution:** Update `calLink` in `index.html` with your Cal.com username

### Styles Look Different?
**Problem:** Browser cache
**Solution:** Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## 🎓 Why You Need a Web Server

When you open HTML files directly (`file://`):
- ❌ CSS files won't load (CORS security)
- ❌ JavaScript files won't load
- ❌ External resources may fail
- ❌ Some features won't work

When you use a web server (`http://`):
- ✅ All files load correctly
- ✅ JavaScript executes properly
- ✅ CSS applies as expected
- ✅ Mimics production environment

## 📊 Performance

The website is optimized for:
- Fast loading (minimal dependencies)
- Smooth animations (CSS-based)
- Efficient JavaScript (vanilla JS, no libraries)
- Mobile-first approach
- CDN delivery (when on Firebase)

## 🚀 Production Checklist

Before going live:
- [ ] Update Cal.com username
- [ ] Test all links work
- [ ] Test on mobile device
- [ ] Verify contact form
- [ ] Check all service descriptions
- [ ] Test Cal.com booking flow
- [ ] Verify SSL certificate (Firebase auto-provides)
- [ ] Add Google Analytics (optional)
- [ ] Set up custom domain (optional)

## 📞 Support

For issues or questions:
- Check browser console for errors
- Verify you're using a web server
- Ensure all files are in the same directory
- Test with `start-server.sh` script

## 🔄 Making Updates

1. Edit files in `website/` directory
2. Test locally with web server
3. Verify changes work correctly
4. Deploy to Firebase

## 📈 Next Steps

1. **Test locally** - Use `start-server.sh` or any web server
2. **Update Cal.com** - Add your username to index.html
3. **Customize content** - Edit HTML for your business details
4. **Deploy** - Push to Firebase Hosting
5. **Go live** - Point your domain to Firebase

## ⚡ Quick Commands Reference

```bash
# Test locally
./start-server.sh

# Or manually
cd website && python3 -m http.server 8080

# Deploy to Firebase
firebase deploy --only hosting

# View logs
firebase hosting:logs

# Test different devices
# Visit: http://your-ip:8080 from phone on same network
```

## 🎉 You're All Set!

Your website is production-ready with:
- ✓ Separated, maintainable code
- ✓ Professional file structure
- ✓ Mobile-responsive design
- ✓ Modern aesthetics
- ✓ Cal.com integration
- ✓ Easy to customize
- ✓ Fast and efficient

**Ready to go live? Start with:** `./start-server.sh`

---

© 2025 Sigmatic Labs Consulting
