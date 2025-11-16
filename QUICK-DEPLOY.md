# Quick Deployment Reference

**Site:** https://chudi-nnorukam-portfolio.vercel.app/
**Current Status:** ✅ Ready to Deploy

---

## 🚀 4-Step Deployment (15 minutes)

### Step 1: Set GTM ID in Vercel (5 min)

1. Get GTM Container ID: https://tagmanager.google.com/
2. Go to Vercel: https://vercel.com/dashboard
3. Settings → Environment Variables
4. Set: `PUBLIC_GTM_ID = GTM-XXXXXXX` (your real ID)
5. Save → Redeploy

**Verify:**
```javascript
// In browser console after deploy:
window.dataLayer // Should return array, not undefined
```

---

### Step 2: Verify Sitemap URLs ✅ (Already Done)

URLs are already configured correctly:
- ✅ `static/sitemap.xml` uses production domain
- ✅ `static/robots.txt` uses production domain

**Verify after deploy:**
- Visit: https://chudi-nnorukam-portfolio.vercel.app/sitemap.xml
- Visit: https://chudi-nnorukam-portfolio.vercel.app/robots.txt

---

### Step 3: Test Functionality (5 min)

**Critical Tests:**
- [ ] Navigation header links work
- [ ] Mobile menu opens/closes
- [ ] Signup form submits (check email)
- [ ] Contact form submits
- [ ] Loading spinners appear
- [ ] Footer social links open in new tabs
- [ ] Legal pages load (/privacy, /terms)

**Full checklist:** See `DEPLOYMENT-GUIDE.md`

---

### Step 4: Submit to Google Search Console (5 min)

1. Go to: https://search.google.com/search-console
2. Add property: `https://chudi-nnorukam-portfolio.vercel.app`
3. Verify ownership (HTML tag method - already added ✅)
4. Sitemaps → Add sitemap: `sitemap.xml`
5. Submit

**Note:** Indexing takes 24-48 hours

---

## Environment Variables Checklist

### ✅ Already Configured
- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `FROM_EMAIL`
- `CONTACT_EMAIL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `PUBLIC_APP_URL`
- `LEAD_MAGNET_URL`

### ⚠️ Needs Your Action
- `PUBLIC_GTM_ID` - Replace `GTM-XXXXXXX` with real ID

---

## Quick Verification Commands

### After Deployment

```bash
# Check sitemap
curl https://chudi-nnorukam-portfolio.vercel.app/sitemap.xml

# Check robots.txt
curl https://chudi-nnorukam-portfolio.vercel.app/robots.txt

# Check GTM loads (in browser console)
window.dataLayer

# Check page view event (in browser console)
window.dataLayer.find(e => e.event === 'page_view')
```

---

## Success Indicators

✅ **Site is live:** Homepage loads without errors
✅ **GTM working:** dataLayer exists in console
✅ **Forms work:** Test submission succeeds
✅ **SEO ready:** Sitemap/robots.txt accessible
✅ **Google verified:** Search Console shows "Verified"

---

## If Something Breaks

**GTM not loading?**
→ Check Vercel env var, redeploy, clear cache

**Forms not submitting?**
→ Check Supabase/Resend env vars in Vercel

**404 on sitemap?**
→ Rebuild and redeploy

**Google verification failed?**
→ Wait 5 min, try again (cache delay)

---

## Post-Deployment Monitoring

**Day 1:**
- Test all forms with real email
- Check GTM events in real-time
- Verify Google verification succeeded

**Day 2:**
- Check Google Search Console for crawl errors
- Monitor email deliverability

**Week 1:**
- Check Search Console for indexed pages
- Review GTM conversion data
- Run Lighthouse audit

---

**Full Documentation:** `DEPLOYMENT-GUIDE.md`
**Testing Checklist:** `DEPLOYMENT-GUIDE.md` (Step 3)
**Troubleshooting:** `DEPLOYMENT-GUIDE.md` (Troubleshooting section)
