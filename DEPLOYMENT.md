# Deployment Guide

This guide covers deploying your WhatsApp Clone to Render with Supabase as the backend.

## Prerequisites

- ✅ Completed Supabase setup (see SETUP.md)
- ✅ GitHub account
- ✅ Render account
- ✅ Code pushed to GitHub repository

## Quick Deployment Steps

### 1. Push to GitHub

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: WhatsApp Clone"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/whatsapp-clone.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 2. Deploy to Render

#### Option A: Using render.yaml (Recommended)

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New"** → **"Static Site"**
3. Connect your GitHub repository
4. Render will automatically detect `render.yaml`
5. Add environment variables:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key
6. Click **"Create Static Site"**

#### Option B: Manual Configuration

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New"** → **"Static Site"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: whatsapp-clone
   - **Branch**: main
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
5. Add environment variables (see above)
6. Click **"Create Static Site"**

### 3. Wait for Build

- Build typically takes 2-5 minutes
- Monitor the build logs for any errors
- Once complete, you'll get a live URL like `https://whatsapp-clone.onrender.com`

### 4. Test Your Deployment

1. Visit your Render URL
2. Create a test account
3. Verify all features work:
   - Sign up / Sign in
   - Create new chats
   - Send messages
   - Upload files
   - Real-time updates

## Environment Variables

Required environment variables for Render:

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | `https://xxxxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key | `eyJhbGc...` |

### How to Add Environment Variables on Render

1. Go to your site dashboard
2. Click **"Environment"** in the left sidebar
3. Click **"Add Environment Variable"**
4. Enter key and value
5. Click **"Save Changes"**
6. Site will automatically redeploy

## Custom Domain Setup

### 1. Add Domain in Render

1. Go to your site dashboard
2. Click **"Settings"**
3. Scroll to **"Custom Domains"**
4. Click **"Add Custom Domain"**
5. Enter your domain (e.g., `chat.yourdomain.com`)

### 2. Configure DNS

Add a CNAME record in your DNS provider:

```
Type: CNAME
Name: chat (or @ for root domain)
Value: <your-site>.onrender.com
TTL: 3600 (or automatic)
```

### 3. Wait for DNS Propagation

- Usually takes 5-60 minutes
- Can take up to 48 hours in rare cases
- Check status at: https://dnschecker.org

### 4. Enable HTTPS

Render automatically provisions SSL certificates via Let's Encrypt once DNS is configured.

## Continuous Deployment

Render automatically deploys when you push to your main branch:

```bash
# Make changes to your code
git add .
git commit -m "Add new feature"
git push

# Render will automatically:
# 1. Detect the push
# 2. Run the build
# 3. Deploy the new version
```

### Deploy Previews

For pull requests:
1. Enable deploy previews in Render settings
2. Each PR gets a unique preview URL
3. Test changes before merging

## Troubleshooting

### Build Fails

**Error: "Module not found"**
```bash
# Solution: Ensure all dependencies are in package.json
npm install <missing-package> --save
git add package.json package-lock.json
git commit -m "Add missing dependency"
git push
```

**Error: "Build command failed"**
- Check build logs in Render dashboard
- Verify `npm run build` works locally
- Ensure all TypeScript errors are fixed

### Environment Variables Not Working

1. Verify variables are set in Render dashboard
2. Check variable names match exactly (case-sensitive)
3. Redeploy after adding/changing variables
4. Variables must start with `VITE_` for Vite to expose them

### 404 Errors on Refresh

This is already handled by the `render.yaml` configuration:

```yaml
routes:
  - type: rewrite
    source: /*
    destination: /index.html
```

If you're not using `render.yaml`, add a `_redirects` file:

```
/*    /index.html   200
```

### Slow Initial Load

**Solution: Enable Build Cache**
1. Go to Render dashboard
2. Settings → Build & Deploy
3. Enable "Build Cache"

**Solution: Optimize Bundle Size**
```bash
# Analyze bundle
npm run build
npx vite-bundle-visualizer

# Consider code splitting and lazy loading
```

## Performance Optimization

### 1. Enable Compression

Render automatically enables gzip compression for static sites.

### 2. Add Cache Headers

Create `public/_headers`:

```
/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate

/index.html
  Cache-Control: public, max-age=0, must-revalidate
```

### 3. Optimize Images

- Use WebP format
- Compress images before uploading
- Consider using a CDN for user-uploaded content

### 4. Enable CDN (Pro Plan)

Render Pro plan includes CDN:
1. Upgrade to Pro plan
2. CDN is automatically enabled
3. Assets served from edge locations

## Monitoring

### View Logs

1. Go to Render dashboard
2. Click on your site
3. Click "Logs" tab
4. View real-time deployment and runtime logs

### Set Up Alerts

1. Go to site settings
2. Click "Notifications"
3. Add email or Slack webhook
4. Get notified of:
   - Failed deployments
   - Service downtime
   - Build errors

## Scaling

### Free Plan Limits

- 100 GB bandwidth/month
- Automatic sleep after 15 minutes of inactivity
- Wakes up on first request (cold start ~30s)

### Upgrade to Paid Plan

For production use, consider upgrading:

**Starter Plan ($7/month)**
- No sleep/cold starts
- 100 GB bandwidth
- Custom domains
- Better performance

**Pro Plan ($25/month)**
- Everything in Starter
- CDN included
- Priority support
- 1 TB bandwidth

## Security Best Practices

### 1. Environment Variables

- Never commit `.env` files
- Use Render's environment variables
- Rotate keys regularly

### 2. Supabase Security

- Enable RLS on all tables ✅ (already done)
- Use anon key for frontend ✅ (already done)
- Never expose service_role key
- Enable email verification in production

### 3. HTTPS

- Always use HTTPS (automatic on Render)
- Enable HSTS headers
- Set secure cookie flags in Supabase

### 4. Content Security Policy

Add to `public/_headers`:

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
```

## Backup and Recovery

### Database Backups

Supabase automatically backs up your database:
- Free plan: 7 days of backups
- Pro plan: 30 days of backups
- Manual backups available in dashboard

### Code Backups

- Code is in GitHub (version controlled)
- Render keeps deployment history
- Can rollback to previous deployments

## Cost Estimation

### Free Tier (Development)

- Render: Free static site
- Supabase: Free tier (500 MB database, 1 GB storage)
- **Total: $0/month**

### Production (Small Scale)

- Render Starter: $7/month
- Supabase Pro: $25/month
- **Total: $32/month**

### Production (Medium Scale)

- Render Pro: $25/month
- Supabase Pro: $25/month
- Custom domain: ~$12/year
- **Total: ~$51/month**

## Post-Deployment Checklist

- [ ] Test sign up/login
- [ ] Test creating chats
- [ ] Test sending messages
- [ ] Test file uploads
- [ ] Test real-time updates
- [ ] Verify on mobile devices
- [ ] Check browser console for errors
- [ ] Test with multiple users
- [ ] Verify environment variables
- [ ] Set up custom domain (optional)
- [ ] Enable monitoring/alerts
- [ ] Configure email verification (production)
- [ ] Update README with live URL
- [ ] Share with users!

## Support

### Render Support
- Documentation: https://render.com/docs
- Community: https://community.render.com
- Status: https://status.render.com

### Supabase Support
- Documentation: https://supabase.com/docs
- Discord: https://discord.supabase.com
- Status: https://status.supabase.com

## Next Steps

After successful deployment:

1. **Enable Email Verification**
   - Go to Supabase Auth settings
   - Enable email confirmations
   - Configure email templates

2. **Set Up Analytics**
   - Add Google Analytics
   - Or use Plausible/Umami for privacy-friendly analytics

3. **Add Error Tracking**
   - Integrate Sentry or similar
   - Track and fix production errors

4. **Performance Monitoring**
   - Use Lighthouse for audits
   - Monitor Core Web Vitals
   - Optimize based on real user data

5. **User Feedback**
   - Add feedback mechanism
   - Monitor user issues
   - Iterate based on feedback

---

Congratulations! Your WhatsApp Clone is now live! 🎉
