# Logo Setup Guide

## 🎨 How to Add Your Logo to Evoltep

Your logo can be easily added to both the Navbar and Footer components. Follow these simple steps:

### 📁 Step 1: Add Your Logo File

1. Place your logo file in: `src/assets/images/`
2. Supported formats: PNG, SVG, WebP, JPG
3. Recommended size: 80x80px (for retina displays)
4. Recommended filename: `logo.png` or `logo.svg`

### ⚙️ Step 2: Configure the Logo

Update the `LOGO_CONFIG` in both files:

#### In `src/components/Navbar.jsx`:
```javascript
const LOGO_CONFIG = {
  image: '/src/assets/images/your-logo.png', // ← Update this path
  text: 'YourBrand', // ← Update brand name
  textHighlight: 'Name', // ← Update highlighted part
  fallbackIcon: '⚡', // ← Optional fallback icon
  useImage: true // ← Set to true to use image logo
};
```

#### In `src/components/Footer.jsx`:
```javascript
const LOGO_CONFIG = {
  image: '/src/assets/images/your-logo.png', // ← Update this path
  text: 'YourBrand', // ← Update brand name
  textHighlight: 'Name', // ← Update highlighted part
  fallbackIcon: '⚡', // ← Optional fallback icon
  useImage: true // ← Set to true to use image logo
};
```

### 🎯 Step 3: Logo Specifications

**Recommended Settings:**
- **Size**: 40x40px to 80x80px
- **Format**: PNG with transparency or SVG
- **Background**: Transparent or solid color
- **Style**: Clean, professional design

**File Examples:**
- `logo.png` - PNG with transparent background
- `logo.svg` - Scalable vector graphics
- `logo.webp` - Modern web format

### 🔄 Step 4: Fallback System

The system includes automatic fallbacks:
- If image fails to load → Shows fallback icon
- If `useImage: false` → Shows text-only logo
- Always maintains brand consistency

### 📝 Examples

#### Image Logo:
```javascript
const LOGO_CONFIG = {
  image: '/src/assets/images/logo.png',
  text: 'YourBrand',
  textHighlight: 'Logo',
  useImage: true
};
```

#### Text-Only Logo:
```javascript
const LOGO_CONFIG = {
  text: 'YourBrand',
  textHighlight: 'Logo',
  useImage: false
};
```

#### SVG Logo:
```javascript
const LOGO_CONFIG = {
  image: '/src/assets/images/logo.svg',
  useImage: true
};
```

### 🚀 Quick Start

1. **Add your logo**: `src/assets/images/logo.png`
2. **Change one line**: Set `useImage: true` in both files
3. **Update paths**: Point to your logo file
4. **Done!** Your logo will appear in navbar and footer

### 📂 File Structure

```
src/
├── assets/
│   └── images/
│       ├── logo.png          ← Your logo here
│       ├── README.md         ← This guide
│       └── logo-placeholder.txt
├── components/
│   ├── Navbar.jsx            ← Logo config here
│   └── Footer.jsx            ← Logo config here
```

### 💡 Pro Tips

- **Test on mobile**: Make sure logo looks good on small screens
- **Dark/light modes**: Ensure logo works on both backgrounds
- **File size**: Keep under 50KB for fast loading
- **Backup**: Keep original high-res version for future use

---

**Need help?** The system is designed to be flexible - you can always switch back to text-only by setting `useImage: false`!