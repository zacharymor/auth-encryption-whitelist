# 🚀 Quick Setup Guide - Secure Tunneling (REQUIRED)

## ⚠️ CRITICAL: HTTPS IS MANDATORY

This app **STRICTLY ENFORCES HTTPS** for ALL connections - **NO EXCEPTIONS**.

❌ **HTTP is completely blocked** (even on localhost)  
✅ **You MUST use tunneling** for development  
🔒 **There is NO bypass option** - this is intentional for maximum security

## 🔐 Why HTTPS-Only?

- 🔒 **Maximum Security** - No unencrypted connections ever
- 🛡️ **Zero Trust** - Every connection must be encrypted
- ✅ **Production Parity** - Dev matches production exactly
- 🚫 **Attack Prevention** - Prevents man-in-the-middle attacks

## 📋 Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Clerk

1. Go to [https://dashboard.clerk.com](https://dashboard.clerk.com)
2. Create a new application
3. Copy your API keys
4. Update `.env.local` with your keys

### 3. Set Whitelist Emails

Edit `.env.local` and add your authorized emails:

```env
WHITELIST_EMAILS=your-email@example.com,admin@example.com
```

### 4. Add ngrok Domain to Clerk

**Important:** You need to add your ngrok domain to Clerk's allowed domains.

#### Option A: Use ngrok Free (Random URL)

1. Run the app with tunnel:
   ```bash
   npm run dev:secure
   ```
   Or in separate terminals:
   ```bash
   npm run dev        # Terminal 1
   npm run tunnel     # Terminal 2
   ```

2. Copy the ngrok HTTPS URL (e.g., `https://abc123.ngrok-free.app`)

3. In Clerk Dashboard:
   - Go to **"Domains"** (or "Environment Settings")
   - Add the ngrok URL to allowed domains
   - Also add it to **"Allowed redirect URLs"**

4. Access your app at the ngrok HTTPS URL

#### Option B: Use ngrok Static Domain (Recommended)

1. Sign up for ngrok (free tier available): [https://dashboard.ngrok.com/signup](https://dashboard.ngrok.com/signup)

2. Get your authtoken:
   ```bash
   ngrok authtoken YOUR_AUTH_TOKEN
   ```

3. Get a static domain (ngrok free tier includes one)
   - Go to [https://dashboard.ngrok.com/domains](https://dashboard.ngrok.com/domains)
   - Create a free static domain (e.g., `your-app.ngrok-free.app`)

4. Run with your static domain:
   ```bash
   npm run dev
   ngrok http --domain=your-app.ngrok-free.app 3000
   ```

5. Add your static domain to Clerk (one-time setup):
   - In Clerk Dashboard → **Domains**
   - Add `https://your-app.ngrok-free.app`
   - Add to **Allowed redirect URLs**

6. Always access your app at: `https://your-app.ngrok-free.app`

### 5. Alternative: Cloudflare Tunnel (Free Forever)

```bash
# Install cloudflared
brew install cloudflare/cloudflare/cloudflared

# Run your app
npm run dev

# In another terminal, create tunnel
cloudflared tunnel --url http://localhost:3000
```

Add the cloudflare URL to Clerk domains.

## 🔒 HTTPS Enforcement

The app has **ONE MODE ONLY**:

1. **HTTPS ONLY** (https://xxx.ngrok.io) - STRICTLY ENFORCED ✅

❌ **Blocked:** `http://localhost:3000`  
❌ **Blocked:** `http://` anything  
✅ **Allowed:** `https://` tunnel URLs only

## 🧪 Testing the Security

### Test 1: Whitelist Works
```bash
# Set in .env.local
WHITELIST_EMAILS=allowed@test.com

# Sign up with different email → Access Denied ✅
# Sign up with allowed@test.com → Success ✅
```

### Test 2: HTTPS Enforced
```bash
# Access via ngrok HTTP (if possible) → Access Denied ✅
# Access via ngrok HTTPS → Success ✅
```

### Test 3: Auth Required
```bash
# Sign out → Redirected to sign-in ✅
# Try to access /dashboard directly → Redirected to sign-in ✅
```

## ⚡ Quick Start Commands

```bash
# Standard development (localhost only)
npm run dev

# With ngrok tunnel (HTTPS enforced)
npm run dev:secure

# Or manually in two terminals:
npm run dev        # Terminal 1
npm run tunnel     # Terminal 2
```

## 🐛 Troubleshooting

### "Access Denied - Insecure Connection"

✅ Make sure you're using the **HTTPS** ngrok URL, not HTTP  
✅ **DO NOT** try to access localhost directly - it will be blocked  
✅ **ONLY** access via HTTPS tunnel URLs

### "Invalid Clerk Configuration"

✅ Add your ngrok/cloudflare domain to Clerk's allowed domains  
✅ Make sure your Clerk keys are correct in `.env.local`  
✅ Wait a few seconds for Clerk to update after adding domains

### "Access Denied - Not Whitelisted"

✅ Check your email is in `WHITELIST_EMAILS`  
✅ No spaces or typos in email addresses  
✅ Emails are comma-separated

## 🌐 Production Deployment

When deploying to Vercel/Netlify/etc:

1. ✅ Use `BYPASS_HTTPS_CHECK=false` (or remove it)
2. ✅ Platform provides HTTPS automatically
3. ✅ Add production domain to Clerk
4. ✅ Update `WHITELIST_EMAILS` with production users

---

**Need help?** Check the main [README.md](./README.md) for full documentation.

