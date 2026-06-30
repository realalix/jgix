# JGIX Launch Checklist - Step-by-Step Action Plan

## 🔴 **URGENT: FIRST 24 HOURS - CRITICAL SECURITY FIX**

### Step 1: Rotate Exposed Resend API Key (MUST DO FIRST)
1. Go to https://resend.com/ and login to your account
2. Navigate to API Keys section
3. **Delete the exposed key**: `re_31otxr3e_JemWkzzGWESsX5WerHsE8WoX`
4. Create a **new API key**
5. Update `.env.local` with the new key:
   ```
   RESEND_API_KEY=your_new_key_here
   ```

---

## 🟠 **WEEK 1: PRODUCTION CONFIGURATION**

### Step 2: Configure Resend for Production
1. In Resend dashboard, add and verify your domain (jgix.global)
2. Update `app/api/contact/route.ts` with your verified domain:
   ```typescript
   from: 'JGIX Contact Form <contact@jgix.global>', // instead of onboarding@resend.dev
   ```
3. Test the contact form to ensure emails deliver properly

### Step 3: Update All Placeholder Content
Edit `lib/siteData.ts` and replace all placeholders:

**Contact Information:**
```typescript
export const contactMethods: ContactMethod[] = [
  { icon: Mail, label: 'Email', value: 'partnerships@jgix.global' }, // ✓ Already good
  { icon: MapPin, label: 'Headquarters', value: 'San Francisco, California, USA' }, // Verify actual address
  { icon: Phone, label: 'Direct Line', value: '+1 (555) 123-4567' }, // Add real phone number
];
```

**Social Links:**
```typescript
export const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/your_real_handle', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/your-company', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/your-org', label: 'GitHub' },
];
```

**Portfolio Companies:**
Replace the placeholder company names in the `companies` array with your ACTUAL portfolio companies and their real website URLs.

### Step 4: Fix All Broken Links
Search and replace all `href: '#contact'` in portfolio items with actual company websites.
Update footer resource links to point to real pages.

---

## 🟡 **WEEK 1: DEPLOYMENT SETUP**

### Step 5: Choose a Hosting Platform (Recommended: Vercel)
1. Push your code to GitHub/GitLab
2. Connect to Vercel (https://vercel.com/) - easiest for Next.js
3. Add environment variable in Vercel dashboard:
   - `RESEND_API_KEY` = your new API key
4. Deploy!

**Alternative hosting:** Netlify, AWS Amplify, or any Node.js hosting

### Step 6: Domain Configuration
1. Point your domain (jgix.global) to your hosting provider
2. Enable SSL (automatically handled by Vercel/Netlify)
3. Test www and non-www redirects

---

## 🟢 **PRE-LAUNCH: FINAL CHECKS (1-2 DAYS BEFORE GOING LIVE)**

### Step 7: Add SEO & Social Meta Tags
Update `app/layout.tsx` with comprehensive metadata:
```typescript
export const metadata: Metadata = {
  title: "JGIX | Jagadeesh Global Industries - Premium Parent Company",
  description: "The premier parent company powering a diverse portfolio of innovative software companies.",
  openGraph: {
    title: "JGIX | Jagadeesh Global Industries",
    description: "Driving global digital transformation through strategic investments.",
    url: "https://jgix.global",
    siteName: "JGIX",
    images: ["/og-image.jpg"], // Create this image
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JGIX | Jagadeesh Global Industries",
    description: "The premier parent company powering innovative software companies.",
    images: ["/twitter-image.jpg"], // Create this image
  },
};
```

### Step 8: Add Essential Static Files
Create these files in `/public/`:
- `sitemap.xml` - XML sitemap for search engines
- `robots.txt` - Search engine crawling rules
- `favicon.ico`, `apple-touch-icon.png` - Icons
- `og-image.jpg` (1200x630) - Social sharing image

### Step 9: Add Spam Protection
Install and configure reCAPTCHA v2 or hCaptcha on the contact form to prevent spam.

### Step 10: Add Analytics
Add Google Analytics, Plausible, or Cloudflare Analytics to track visitors.

---

## ✅ **LAUNCH DAY!**

### Final Pre-Launch Tests:
- [ ] Contact form submits successfully and you receive the email
- [ ] All links work correctly (internal and external)
- [ ] Mobile responsiveness tested on iOS and Android
- [ ] Page load times are fast (use Lighthouse to audit)
- [ ] All images load properly
- [ ] SSL certificate is valid
- [ ] No console errors in browser dev tools

### Post-Launch Monitoring:
- Monitor server logs for errors
- Check that emails are still being delivered
- Track analytics for first visitor traffic
- Set up uptime monitoring (UptimeRobot, Pingdom)

---

## 📊 **Estimated Timeline**
- Day 1: Fix API key + Resend domain verification
- Day 2-3: Update all content and links
- Day 4: Setup hosting and deploy staging
- Day 5: Final testing
- Day 6-7: GO LIVE!

Total time to launch: ~1 week
```