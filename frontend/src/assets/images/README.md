# Logo Setup Instructions

## How to Add Your Logo

1. **Add your logo file** to this folder (`src/assets/images/`)
   - Supported formats: PNG, SVG, WebP, JPG
   - Recommended size: 80x80px (for retina displays)
   - Recommended filename: `logo.png` or `logo.svg`

2. **Update the Navbar configuration** in `src/components/Navbar.jsx`:
   ```javascript
   const LOGO_CONFIG = {
     image: '/src/assets/images/your-logo.png', // Update this path
     text: 'YourBrand', // Update brand name
     textHighlight: 'Name', // Update highlighted part
     fallbackIcon: '⚡', // Optional fallback icon
     useImage: true // Set to true to use image logo
   };
   ```

3. **For SVG logos**, you can inline them for better performance:
   - Copy your SVG code
   - Replace the image tag with your SVG content

## Logo Specifications

- **Size**: 40x40px to 80x80px recommended
- **Format**: PNG (with transparency) or SVG preferred
- **Background**: Transparent or white background works best
- **Style**: Simple, clean design that works on dark/light backgrounds

## Examples

### Using PNG Logo:
```javascript
const LOGO_CONFIG = {
  image: '/src/assets/images/logo.png',
  useImage: true
};
```

### Using SVG Logo:
```javascript
const LOGO_CONFIG = {
  image: '/src/assets/images/logo.svg',
  useImage: true
};
```

### Text-only Logo:
```javascript
const LOGO_CONFIG = {
  useImage: false,
  text: 'YourBrand',
  textHighlight: 'Name'
};
```