# Quick Start Guide - Restorative Psych Website

## 🚀 Get Running in 3 Steps

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Start Development Server
```bash
pnpm dev
```

### 3. Open in Browser
```
http://localhost:3000
```

Done! 🎉

---

## 📂 Key Files to Edit

### **Homepage Content**
- `components/sections/hero.tsx` - Hero section text & CTA
- `components/sections/features.tsx` - 6 features list
- `components/sections/services.tsx` - Service showcases
- `components/sections/team.tsx` - Team info & contact
- `components/sections/cta.tsx` - Call-to-action

### **About Page**
- `components/about-content.tsx` - Mission, vision, values

### **Services Page**
- `components/services-content.tsx` - Service details

### **Contact Page**
- `components/contact-content.tsx` - Contact form & info

### **Navigation & Footer**
- `components/navbar.tsx` - Navigation menu
- `components/footer.tsx` - Footer links & info

### **Styling**
- `app/globals.css` - Colors, fonts, animations

---

## 🎨 Customization Cheat Sheet

### Change Primary Color (Aqua Blue)
`app/globals.css` line 7:
```css
--primary: oklch(0.55 0.15 240);  /* Change this */
```

### Change Accent Color (Teal)
`app/globals.css` line 15:
```css
--accent: oklch(0.6 0.18 180);  /* Change this */
```

### Update Hero Text
`components/sections/hero.tsx` line 45:
```tsx
<span>Restorative Care</span>  {/* Change this */}
<span>for Your Mind</span>      {/* And this */}
```

### Update Contact Info
Search for these strings and replace:
- `848-309-9360` → Your NJ phone
- `480-853-9709` → Your AZ phone
- `info@restorative-psych.com` → Your email

### Replace Images
Drop new images in `/public/images/`:
- `hero-wellness.jpg`
- `community-care.jpg`
- `therapy-session.jpg`
- `recovery-journey.jpg`

---

## 🔗 Page Structure

```
/ (Home)
├── Navbar
├── Hero Section
├── Features (6 cards)
├── Services (3 detailed)
├── Team (Doctors info)
├── CTA (Call to action)
└── Footer

/about (About)
├── Navbar
├── About Content
│   ├── Mission & Vision
│   ├── Core Values (4 cards)
│   └── Why Choose Us
└── Footer

/services (Services)
├── Navbar
├── Services Content
│   ├── 6 Service Cards
│   └── 3 Approach Sections
└── Footer

/contact (Contact)
├── Navbar
├── Contact Content
│   ├── 4 Info Cards (phone, email, location, hours)
│   └── Contact Form
└── Footer
```

---

## 📱 Responsive Breakpoints

| Device | Screen Width | Behavior |
|--------|------------|----------|
| Mobile | < 640px | Single column, hamburger menu |
| Tablet | 640-1024px | 2 columns, stacked components |
| Desktop | 1024px+ | 3+ columns, full layout |

---

## 🎨 Colors Quick Reference

```
Blue Theme Colors:
- Primary (Aqua): oklch(0.55 0.15 240)
- Secondary (Teal): oklch(0.65 0.12 200)
- Accent (Bright Teal): oklch(0.6 0.18 180)
- Background: oklch(0.98 0.005 220)
- Foreground (Text): oklch(0.15 0.02 240)
```

---

## 🔤 Typography

```
Fonts:
- Headings: Inter (clean, professional)
- Body: Geist (readable, modern)
- Accents: Sora (elegant)

Sizes:
- H1: 48-112px (hero to body)
- H2: 32-48px (section titles)
- H3: 20-24px (card titles)
- Body: 14-18px (text)
```

---

## 🎬 Animation Classes

Add to any element:
```jsx
// Fade in on scroll
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}

// Hover effect
whileHover={{ y: -10 }}

// Click effect
whileTap={{ scale: 0.98 }}
```

---

## 📦 Build & Deploy

### Build for Production
```bash
pnpm build
pnpm start
```

### Deploy to Vercel
```bash
vercel
```

### Deploy Elsewhere
Supports any Node.js hosting:
- AWS, Google Cloud, Azure
- Netlify, Render, Railway
- Docker containers
- Self-hosted VPS

---

## 🆘 Troubleshooting

**Port 3000 already in use?**
```bash
pnpm dev -- -p 3001
```

**Styles not showing?**
```bash
rm -rf .next
pnpm dev
```

**Node modules issues?**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

## 📚 Documentation Links

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript](https://www.typescriptlang.org)
- [Lucide Icons](https://lucide.dev)

---

## 🎯 Common Tasks

### Add a new page
1. Create `app/newpage/page.tsx`
2. Import Navbar and Footer
3. Create content component in `components/`
4. Add to navbar menu in `components/navbar.tsx`

### Update team member
Edit `components/sections/team.tsx` - add/edit team array

### Change footer links
Edit `components/footer.tsx` - modify link arrays

### Add new service
Edit `components/sections/features.tsx` - add to features array

### Update contact form
Edit `components/contact-content.tsx` - modify form fields

---

## 🎁 What's Included

✅ All 4 main pages
✅ Navigation with mobile menu
✅ Contact form with validation
✅ 4 custom generated images
✅ Smooth animations
✅ Dark mode support
✅ Responsive design
✅ Professional footer
✅ SEO metadata
✅ TypeScript types

---

**Ready to go! Deploy with `pnpm build && pnpm start` or `vercel`**
