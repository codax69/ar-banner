# AR Promo Banner

Scan the promo banner with your phone camera to unlock an augmented reality video experience. No app required — works directly in the browser.

## 📁 Project Files

| File                     | Purpose                                        |
| ------------------------ | ---------------------------------------------- |
| `index.html`             | Main AR experience (production-ready)          |
| `demo.html`              | Quick demo using Hiro marker (no setup needed) |
| `generate-assets.html`   | Tool to generate banner image & video          |
| `manifest.json`          | PWA manifest for mobile install                |
| `sw.js`                  | Service worker for asset caching               |
| `banner.png`             | The banner image for AR tracking               |
| `banner.fset/fset3/iset` | NFT marker descriptor files                    |
| `promo.mp4`              | Video that plays when banner is detected       |

## 🚀 Deploy to GitHub Pages

### Step 1: Create Repository

```bash
cd "w:/AR Banner"
git init
git add .
git commit -m "Initial deploy"
```

### Step 2: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/ar-banner.git
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to **Settings → Pages** in your repository
2. Source: **Deploy from a branch**
3. Branch: **main** / **(root)**
4. Click **Save**
5. Wait 1-2 minutes — your site will be at: `https://YOUR_USERNAME.github.io/ar-banner/`

### Step 4: Generate QR Code

1. Go to [qrcode-monkey.com](https://www.qrcode-monkey.com/)
2. Enter your GitHub Pages URL
3. Download and print the QR code
4. Place it on or near the physical banner

## 📱 How to Use

1. **Print** `banner.png` or display it on a screen
2. **Scan** the QR code with your phone camera
3. **Allow** camera access when prompted
4. **Point** your camera at the printed banner
5. **Watch** the promo video appear in AR!

## ⚡ Production Features

- ✅ **HTTPS enforcement** — auto-redirects HTTP to HTTPS
- ✅ **Camera error handling** — clear messages for permission denied / unsupported
- ✅ **PWA support** — installable on mobile home screen
- ✅ **Service worker** — caches assets for faster repeat loads
- ✅ **Mobile autoplay** — tap-to-play prompt for iOS/Android
- ✅ **Loading states** — spinner + status messages during AR init
- ✅ **Tracking feedback** — visual indicator for marker detection

## 🔧 Requirements

- **HTTPS** (required for camera access)
- **Modern browser**: Chrome 80+, Safari 14+, Firefox 79+, Edge 80+
- **Camera access** permission
