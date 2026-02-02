# Custom Domain Setup for GitHub Pages

## 🌐 Your Current GitHub Pages URL
**Default URL:** https://sahilchaubey31.github.io/crypto-dashboard

---

## 📋 Option 1: Use GitHub Pages Default Domain (No Setup Needed)

Your site is already accessible at:
```
https://sahilchaubey31.github.io/crypto-dashboard
```

**Steps to Enable:**
1. Go to: https://github.com/sahilchaubey31/crypto-dashboard
2. Click **Settings** tab
3. Click **Pages** (left sidebar)
4. Under **Source**, select: `gh-pages` branch
5. Click **Save**
6. Wait 2-3 minutes
7. Your site will be live at: https://sahilchaubey31.github.io/crypto-dashboard

---

## 📋 Option 2: Add Custom Domain (e.g., cryptodashboard.com)

### Prerequisites:
- You need to **purchase a domain** from:
  - Namecheap (https://www.namecheap.com)
  - GoDaddy (https://www.godaddy.com)
  - Google Domains (https://domains.google)
  - Cloudflare (https://www.cloudflare.com)

### Step 1: Configure GitHub Pages

1. Go to: https://github.com/sahilchaubey31/crypto-dashboard
2. Click **Settings** → **Pages**
3. Under **Custom domain**, enter your domain:
   - Example: `cryptodashboard.com` or `www.cryptodashboard.com`
4. Click **Save**
5. Check **Enforce HTTPS** (after DNS propagates)

### Step 2: Update package.json

Replace the homepage URL:
```json
"homepage": "https://cryptodashboard.com"
```

### Step 3: Create CNAME File

Create `public/CNAME` file with your domain:
```
cryptodashboard.com
```

### Step 4: Configure DNS Records (At Your Domain Provider)

**For Apex Domain (cryptodashboard.com):**

Add these **A Records**:
```
Type: A
Name: @
Value: 185.199.108.153

Type: A
Name: @
Value: 185.199.109.153

Type: A
Name: @
Value: 185.199.110.153

Type: A
Name: @
Value: 185.199.111.153
```

**For WWW Subdomain (www.cryptodashboard.com):**

Add **CNAME Record**:
```
Type: CNAME
Name: www
Value: sahilchaubey31.github.io
```

### Step 5: Wait for DNS Propagation
- DNS changes take 5 minutes to 48 hours
- Check status: https://dnschecker.org

### Step 6: Redeploy
```bash
npm run deploy
```

---

## 📋 Option 3: Use Free Subdomain Services

### Vercel (Recommended - Free Custom Domain)

1. Go to: https://vercel.com
2. Sign up with GitHub
3. Import your repository: `sahilchaubey31/crypto-dashboard`
4. Deploy (automatic)
5. You get: `crypto-dashboard.vercel.app`
6. Can add custom domain for free

### Netlify (Alternative)

1. Go to: https://netlify.com
2. Sign up with GitHub
3. Import repository
4. Build command: `npm run build`
5. Publish directory: `build`
6. You get: `crypto-dashboard.netlify.app`

---

## 🎯 Recommended Approach

### For Testing/Portfolio:
✅ **Use GitHub Pages default domain**
- URL: https://sahilchaubey31.github.io/crypto-dashboard
- Free, no setup needed
- Perfect for portfolio projects

### For Production/Professional:
✅ **Use Vercel with custom domain**
- Free hosting + free SSL
- Better performance
- Easy custom domain setup
- Automatic deployments

---

## 📝 Quick Setup Commands

### Deploy to GitHub Pages:
```bash
npm run deploy
```

### After deployment, visit:
```
https://sahilchaubey31.github.io/crypto-dashboard
```

---

## ⚠️ Important Notes

1. **CNAME file**: If using custom domain, create `public/CNAME` with your domain name
2. **package.json**: Update homepage to match your domain
3. **DNS**: Wait 24-48 hours for full propagation
4. **HTTPS**: Enable after DNS is configured
5. **Redeploy**: Run `npm run deploy` after any domain changes

---

## 🔗 Useful Links

- GitHub Pages Docs: https://docs.github.com/en/pages
- Custom Domain Guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
- DNS Checker: https://dnschecker.org
- Vercel: https://vercel.com
- Netlify: https://netlify.com

---

## ✅ Current Configuration

**Repository:** sahilchaubey31/crypto-dashboard
**Homepage:** https://sahilchaubey31.github.io/crypto-dashboard
**Status:** Ready to deploy

**To go live, run:**
```bash
npm run deploy
```

Then enable GitHub Pages in repository settings!
