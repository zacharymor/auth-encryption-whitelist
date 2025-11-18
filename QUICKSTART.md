# ⚡ QUICKSTART - HTTPS-Only App

## 🚨 CRITICAL: NO HTTP ALLOWED

This app **blocks ALL HTTP connections** (including `http://localhost:3000`).

You **MUST** use HTTPS tunneling for development.

## 🚀 5-Minute Setup

### 1. Install & Configure

```bash
# Install dependencies
npm install

# Get Clerk keys from https://dashboard.clerk.com
# Copy them to .env.local
```

### 2. Update `.env.local`

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
WHITELIST_EMAILS=your-email@example.com
```

### 3. Start with HTTPS Tunnel

```bash
npm run dev:secure
```

### 4. Configure Clerk

1. Copy the ngrok HTTPS URL from terminal (e.g., `https://abc123.ngrok-free.app`)
2. Go to [Clerk Dashboard](https://dashboard.clerk.com)
3. Navigate to: **Domains** section
4. Click **Add domain**
5. Paste your ngrok URL
6. Also add to **Allowed redirect URLs**

### 5. Access Your App

✅ **USE:** `https://abc123.ngrok-free.app` (from ngrok terminal)  
❌ **DON'T USE:** `http://localhost:3000` (will be blocked)

## 📋 What You'll See

1. **On HTTP Access:** 🚫 "Access Denied - Insecure Connection"
2. **On HTTPS (not authenticated):** 🔑 Sign-in page
3. **On HTTPS (not whitelisted):** 🚫 "Access Denied - Not Whitelisted"
4. **On HTTPS (whitelisted):** ✅ Dashboard

## 🛠️ Commands

```bash
# Primary command (starts app + tunnel)
npm run dev:secure

# Or separately:
npm run dev        # Terminal 1: Next.js server
npm run tunnel     # Terminal 2: ngrok tunnel

# Build for production
npm build

# Start production server
npm start
```

## 🔒 Security Features Active

✅ HTTPS-only (NO HTTP allowed)  
✅ Authentication required (Clerk)  
✅ Email whitelist enforcement  
✅ Protected routes  
✅ Secure session management  

## 🐛 Common Issues

### "Access Denied - Insecure"
→ You're using HTTP. Use the HTTPS ngrok URL

### "Invalid Clerk Configuration"
→ Add ngrok domain to Clerk Dashboard → Domains

### "Access Denied - Not Whitelisted"
→ Add your email to `WHITELIST_EMAILS` in `.env.local`

### ngrok tunnel closes
→ Restart: `npm run tunnel` and update Clerk domain if URL changed

## 💡 Pro Tips

1. **Get ngrok static domain** (free tier)
   - Sign up at [ngrok.com](https://ngrok.com)
   - Get a free static domain
   - No need to update Clerk every time

2. **Alternative: Cloudflare Tunnel**
   ```bash
   brew install cloudflare/cloudflare/cloudflared
   cloudflared tunnel --url http://localhost:3000
   ```

3. **Disable whitelist** (allow all authenticated users)
   ```env
   # Remove or leave empty
   WHITELIST_EMAILS=
   ```

## 📚 Full Documentation

- **SETUP.md** - Detailed setup guide
- **README.md** - Complete documentation
- **SECURITY.md** - Security policy & rationale

## ⚠️ Remember

- ❌ NO HTTP (ever)
- ✅ HTTPS only (always)
- 🔒 No bypass options (intentional)

---

**Need help?** Check [SETUP.md](./SETUP.md) for detailed instructions.

