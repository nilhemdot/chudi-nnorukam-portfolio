# Production Deployment Guide

**Site:** Chudi Nnorukam Portfolio
**Domain:** https://chudi-nnorukam-portfolio.vercel.app/
**Status:** Ready for deployment

---

## Pre-Deployment Checklist

### ✅ Step 1: Configure Google Tag Manager in Vercel

**Current Status:** GTM placeholder (`GTM-XXXXXXX`) is set

**Action Required:**

1. **Get your GTM Container ID:**
   - Go to https://tagmanager.google.com/
   - Sign in with your Google account
   - Create a new container (if you haven't already):
     - Click "Create Account"
     - Account Name: "Chudi Nnorukam Portfolio"
     - Container Name: "chudi-nnorukam-portfolio.vercel.app"
     - Target Platform: **Web**
     - Click "Create"
   - Copy your Container ID (format: `GTM-XXXXXXX`)

2. **Set Environment Variable in Vercel:**
   - Go to https://vercel.com/dashboard
   - Select your project: `prompt-pack-landing`
   - Navigate to: **Settings** → **Environment Variables**
   - Find `PUBLIC_GTM_ID` (or add it if missing)
   - Set value to your real GTM Container ID (e.g., `GTM-ABC1234`)
   - Environment: Select **Production**, **Preview**, and **Development**
   - Click **Save**

3. **Redeploy (if needed):**
   - Go to **Deployments** tab
   - Click **"..." menu** on latest deployment
   - Click **Redeploy** to apply new environment variable

**Verification:**
- After deployment, visit your site
- Open browser DevTools → Network tab
- Refresh page
- Search for `gtm.js` - you should see it loading
- Check Console for `dataLayer` - should exist

---

### ✅ Step 2: Verify Sitemap & Robots.txt

**Current Status:** ✅ Already configured correctly

**Files:**
- `static/sitemap.xml` - 8 URLs indexed
- `static/robots.txt` - Crawler directives set

**Verification:**
1. After deployment, visit:
   - https://chudi-nnorukam-portfolio.vercel.app/sitemap.xml
   - https://chudi-nnorukam-portfolio.vercel.app/robots.txt
2. Both should display without 404 errors

---

### ✅ Step 3: Functionality Testing Checklist

Use this checklist after deployment to ensure everything works:

#### Navigation Tests
- [ ] Click **"Chudi Nnorukam"** logo → scrolls to top
- [ ] Click **Home** in header → scrolls to hero section
- [ ] Click **About** → scrolls to about section
- [ ] Click **Experience** → scrolls to experience section
- [ ] Click **Projects** → scrolls to projects section
- [ ] Click **Get Templates** → scrolls to offer section
- [ ] Click **Contact** → scrolls to contact section
- [ ] Open mobile menu (< 768px width) → hamburger icon appears
- [ ] Click hamburger → menu opens
- [ ] Click nav link in mobile menu → menu closes and scrolls

#### Footer Tests
- [ ] Click **LinkedIn** → opens in new tab
- [ ] Click **Twitter** → opens in new tab
- [ ] Click **GitHub** → opens in new tab
- [ ] Click **Privacy Policy** → navigates to /privacy
- [ ] Click **Terms of Service** → navigates to /terms
- [ ] Copyright year displays correctly (2025)

#### Form Tests - Signup Form
- [ ] Type invalid email (e.g., "test") → browser shows validation error
- [ ] Type valid email → no validation error
- [ ] Submit form → loading spinner appears
- [ ] During submission → button shows "Sending..." with spinner
- [ ] After success → green success message appears
- [ ] After success → email field clears
- [ ] After success → form is ready for new submission
- [ ] Test error: submit with backend down → red error message

#### Form Tests - Contact Form
- [ ] Leave name empty → submit → browser validation error
- [ ] Leave email empty → submit → browser validation error
- [ ] Leave message empty → submit → browser validation error
- [ ] Fill all fields → submit → loading spinner appears
- [ ] During submission → button shows "Sending..." with spinner
- [ ] After success → green success message appears
- [ ] After success → all fields clear
- [ ] After success → form is ready for new submission

#### Accessibility Tests
- [ ] Press **Tab** from page load → "Skip to main content" link appears
- [ ] Press **Enter** on skip link → jumps to main content
- [ ] Tab through header nav → all links receive focus
- [ ] Tab through signup form → email field receives focus
- [ ] Tab through contact form → all fields receive focus
- [ ] All form fields have visible labels
- [ ] All interactive elements have focus indicators

#### SEO Tests
- [ ] View page source → `<title>` tag present and correct
- [ ] View source → `<meta name="description">` present
- [ ] View source → Google verification meta tag present
- [ ] View source → Open Graph tags present (og:title, og:description)
- [ ] View source → Twitter card tags present
- [ ] View source → Canonical URL present
- [ ] View source → JSON-LD Person schema present
- [ ] View source → JSON-LD WebSite schema present

#### Legal Pages Tests
- [ ] Visit `/privacy` → Privacy Policy displays
- [ ] Privacy page → click "Back to Home" → returns to homepage
- [ ] Visit `/terms` → Terms of Service displays
- [ ] Terms page → click "Back to Home" → returns to homepage
- [ ] Both pages have proper meta tags (title, description)

#### Error Handling Tests
- [ ] Visit `/invalid-page` → 404 page displays
- [ ] 404 page → click navigation links → navigate correctly
- [ ] 404 page → click "Report This Issue" → scrolls to contact
- [ ] 404 page → click "Back to Home" → returns to homepage

#### Analytics Tests (GTM Required)
- [ ] Open browser DevTools → Console
- [ ] Type `window.dataLayer` → should return array (not undefined)
- [ ] Scroll to 25% → check dataLayer for scroll event
- [ ] Scroll to 50% → check dataLayer for scroll event
- [ ] Submit signup form → check dataLayer for `signup_form_submit`
- [ ] Submit contact form → check dataLayer for `contact_form_submit`

**How to check dataLayer events:**
```javascript
// In browser console:
window.dataLayer.forEach((event, index) => {
  console.log(index, event);
});
```

#### Mobile Responsiveness Tests
- [ ] Test on mobile device (< 768px) → hamburger menu appears
- [ ] Test on tablet (768px - 1024px) → desktop nav appears
- [ ] Test on desktop (> 1024px) → all content displays properly
- [ ] Forms are usable on mobile
- [ ] Footer stacks correctly on mobile

#### Performance Tests
- [ ] Run Lighthouse audit (DevTools → Lighthouse)
- [ ] Performance score ≥ 85
- [ ] Accessibility score ≥ 90
- [ ] SEO score ≥ 90
- [ ] Best Practices score ≥ 90

---

### ✅ Step 4: Submit Sitemap to Google Search Console

**Prerequisites:**
- Site must be deployed to production
- Google Site Verification meta tag is already added ✅

**Instructions:**

1. **Verify Domain Ownership:**
   - Go to https://search.google.com/search-console
   - Click **"Add property"**
   - Choose **"URL prefix"** (not domain property)
   - Enter: `https://chudi-nnorukam-portfolio.vercel.app`
   - Click **Continue**
   - Verification method: **HTML tag** (already added to site)
   - Click **Verify**
   - If successful, you'll see "Ownership verified" ✅

2. **Submit Sitemap:**
   - In Search Console left sidebar → **Sitemaps**
   - In "Add a new sitemap" field, enter: `sitemap.xml`
   - Click **Submit**
   - Status should change to "Success" (may take a few minutes)

3. **Monitor Indexing:**
   - In Search Console → **Overview**
   - Check "Performance" for impressions/clicks
   - Check "Coverage" for indexed pages
   - Initial indexing typically takes **24-48 hours**

**Expected Results:**
- Within 24-48 hours: 8 URLs should be indexed
  - Homepage (/)
  - 5 sections (#about, #experience, #projects, #offer, #contact)
  - Privacy Policy (/privacy)
  - Terms of Service (/terms)

---

## Post-Deployment Verification

### Immediate (0-15 minutes after deploy)

1. **Site Loads:**
   - Visit: https://chudi-nnorukam-portfolio.vercel.app/
   - Verify page loads without errors

2. **Static Files Accessible:**
   - Visit: https://chudi-nnorukam-portfolio.vercel.app/sitemap.xml
   - Visit: https://chudi-nnorukam-portfolio.vercel.app/robots.txt
   - Both should display XML/text (not 404)

3. **Forms Work:**
   - Test signup form (use your email)
   - Test contact form
   - Verify emails are received

4. **Analytics Initialize:**
   - Open DevTools Console
   - Type: `window.dataLayer`
   - Should return array (if GTM configured)

### Within 24 Hours

1. **Google Search Console:**
   - Domain verified
   - Sitemap submitted
   - No critical errors reported

2. **Email Delivery:**
   - Signup emails delivering via Resend
   - Contact form notifications arriving

3. **Performance:**
   - Run Lighthouse audit
   - Verify scores meet targets

### Within 48 Hours

1. **Indexing:**
   - Google Search Console shows indexed pages
   - Sitemap status: "Success"
   - No crawl errors

2. **Analytics Data:**
   - GTM showing page views
   - Events tracking correctly
   - No errors in GTM debug console

---

## Troubleshooting

### GTM Not Loading

**Symptom:** `window.dataLayer` is undefined

**Solutions:**
1. Check Vercel environment variable is set correctly
2. Verify GTM ID format: `GTM-XXXXXXX` (not `UA-` or `G-`)
3. Redeploy to apply new environment variable
4. Clear browser cache and hard refresh (Cmd+Shift+R / Ctrl+Shift+F5)

### Sitemap 404 Error

**Symptom:** Visiting /sitemap.xml returns 404

**Solutions:**
1. Verify file exists in `static/sitemap.xml`
2. Rebuild and redeploy
3. Check Vercel build logs for errors
4. Ensure file is not in `.gitignore`

### Forms Not Submitting

**Symptom:** Form submission fails with error

**Solutions:**
1. Check Vercel environment variables for Supabase/Resend
2. Verify API routes are deployed (`/api/signup`, `/api/contact`)
3. Check browser console for network errors
4. Test API routes directly via curl/Postman

### Google Verification Failed

**Symptom:** "Ownership verification failed"

**Solutions:**
1. View page source, verify meta tag is present:
   ```html
   <meta name="google-site-verification" content="nZW4GhD0aYvN4wHNlyfcA1umv8gdP26ol7Rk9yG8ZjU" />
   ```
2. Ensure you're verifying exact URL (with/without www)
3. Wait a few minutes and try again
4. Clear browser cache

---

## Environment Variables Summary

### Required for Production

```bash
# Analytics
PUBLIC_GTM_ID=GTM-XXXXXXX  # ← Replace with real GTM Container ID

# Supabase (already configured)
PUBLIC_SUPABASE_URL=https://jigvejfipzusthundkoj.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...

# Resend Email (already configured)
RESEND_API_KEY=re_VTuWexUW_FBWjfov6mffycqn7jDGVNoT7
FROM_EMAIL=noreply@chudinnorukam.com
CONTACT_EMAIL=nnorukamchudi@gmail.com

# Upstash Redis (already configured)
UPSTASH_REDIS_REST_URL=https://direct-prawn-31872.upstash.io
UPSTASH_REDIS_REST_TOKEN=AXyAAAIncDJjMD...

# App Configuration (already configured)
PUBLIC_APP_URL=https://chudi-nnorukam-portfolio.vercel.app
LEAD_MAGNET_URL=https://chudi-nnorukam-portfolio.vercel.app/downloads/50-prompt-templates.pdf
```

---

## Success Criteria

✅ **Deployment Successful:**
- Site loads at production URL
- No console errors
- All pages accessible

✅ **SEO Configured:**
- Sitemap.xml accessible
- Robots.txt accessible
- Google Search Console verified
- Sitemap submitted

✅ **Analytics Working:**
- GTM container loads
- dataLayer exists
- Events tracking correctly

✅ **Forms Functional:**
- Signup form submits
- Contact form submits
- Emails deliver successfully
- Loading states work

✅ **Accessibility:**
- Skip navigation works
- Keyboard navigation functional
- WCAG 2.1 Level A compliant

✅ **Performance:**
- Lighthouse Performance ≥ 85
- Lighthouse Accessibility ≥ 90
- Lighthouse SEO ≥ 90
- Bundle size < 50KB

---

## Next Steps After Deployment

1. **Monitor Analytics:**
   - Check GTM daily for event data
   - Review conversion funnel performance
   - Identify drop-off points

2. **Monitor Search Console:**
   - Check for crawl errors weekly
   - Monitor indexed pages count
   - Review search performance

3. **Gather Feedback:**
   - Test on multiple devices
   - Ask colleagues to test
   - Note any issues for iteration

4. **Plan Phase 2:**
   - Image optimization (WebP)
   - Testimonials section
   - Blog infrastructure
   - A/B testing setup

---

**Created:** 2025-11-15
**Last Updated:** 2025-11-15
**Status:** Ready for Production Deployment
