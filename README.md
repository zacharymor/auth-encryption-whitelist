# 🔒 Secure Next.js Boilerplate

A production-ready Next.js application with **Clerk authentication**, **HTTPS enforcement**, and **email-based whitelist** security. This boilerplate ensures that only authenticated and whitelisted users can access your application over secure connections.

## 🚀 Features

- ✅ **Clerk Authentication** - Secure user authentication and session management
- 🔐 **HTTPS Enforcement** - Mandatory HTTPS in production (HTTP connections are blocked)
- 📋 **Email Whitelist** - Restrict access to specific email addresses
- 🛡️ **Protected Routes** - All routes require authentication by default
- 🚫 **Access Denied Screen** - Beautiful error pages for unauthorized access
- 🎨 **Modern UI** - Built with Tailwind CSS and beautiful components
- ⚡ **Next.js 16** - Latest Next.js with App Router

## 🔒 Security Features

### 1. HTTPS-Only Connections (STRICTLY ENFORCED)
- **ALWAYS enforces HTTPS** - NO EXCEPTIONS
- ❌ **HTTP is completely blocked** (even on localhost)
- ✅ **You MUST use tunneling** (ngrok/Cloudflare) for ALL development
- 🔒 **NO bypass option** - HTTP connections are denied immediately

### 2. Authentication Required
- All routes (except sign-in/sign-up) require authentication
- Powered by Clerk for secure session management
- Automatic redirect to sign-in for unauthenticated users

### 3. Email Whitelist
- Restrict access to specific email addresses
- Configurable via environment variable
- Users not on the whitelist are denied access even if authenticated

## 📋 Prerequisites

- Node.js 18.17.0 or higher
- npm or yarn
- A Clerk account ([sign up here](https://dashboard.clerk.com/sign-up))

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd auth-encryption-whitelist
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Clerk

1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Create a new application
3. Copy your API keys

### 4. Configure environment variables

Create a `.env.local` file in the root directory (or copy from `.env.example`):

```bash
cp .env.example .env.local
```

Update the `.env.local` file with your Clerk keys:

```env
# Clerk API Keys (Get these from https://dashboard.clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here

# Clerk URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Whitelist Configuration (comma-separated email addresses)
WHITELIST_EMAILS=admin@example.com,user@example.com,another@example.com

# Environment (set to 'production' to enforce HTTPS)
NODE_ENV=development
```

### 5. Configure the whitelist

Add the email addresses you want to whitelist in the `WHITELIST_EMAILS` environment variable:

```env
WHITELIST_EMAILS=john@company.com,jane@company.com,admin@company.com
```

**Important:** 
- Use comma-separated values
- Emails are case-insensitive
- Leave empty to disable whitelist (allows all authenticated users)

### 6. Run with Secure Tunnel (REQUIRED)

⚠️ **IMPORTANT:** This app requires HTTPS for ALL connections. You MUST use a tunnel.

```bash
# Option 1: Run both Next.js and ngrok together
npm run dev:secure

# Option 2: Run manually in two terminals
npm run dev        # Terminal 1: Start Next.js
npm run tunnel     # Terminal 2: Start ngrok tunnel
```

**Setup Steps:**
1. Run the command above
2. Copy the ngrok HTTPS URL from terminal (e.g., `https://abc123.ngrok-free.app`)
3. Go to [Clerk Dashboard](https://dashboard.clerk.com) → Domains
4. Add the ngrok URL to allowed domains
5. Access your app ONLY via the HTTPS ngrok URL

❌ **DO NOT** try to access `http://localhost:3000` - it will be blocked

✅ **ONLY ACCESS** via the HTTPS tunnel URL

**See [SETUP.md](./SETUP.md) for detailed setup instructions.**

## 🌐 Deployment

### Environment Configuration

When deploying to production:

1. HTTPS is automatically enforced (no configuration needed)
2. Your hosting platform should provide HTTPS automatically (Vercel, Netlify, etc.)
3. Add all environment variables to your hosting platform
4. Add your production domain to Clerk's allowed domains

### Recommended Platforms

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any platform with HTTPS support

### Vercel Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the button above or run:
   ```bash
   npm run build
   vercel
   ```

2. Add environment variables in Vercel dashboard:
   - Go to Settings → Environment Variables
   - Add all variables from `.env.local`

## 📁 Project Structure

```
auth-encryption-whitelist/
├── app/
│   ├── access-denied/       # Access denied page
│   ├── dashboard/           # Protected dashboard
│   ├── sign-in/            # Sign-in page
│   ├── sign-up/            # Sign-up page
│   ├── layout.tsx          # Root layout with ClerkProvider
│   └── page.tsx            # Home page (redirects to dashboard)
├── lib/
│   └── whitelist.ts        # Whitelist utility functions
├── middleware.ts           # HTTPS & authentication middleware
├── .env.local              # Environment variables (not in git)
└── .env.example            # Example environment variables
```

## 🔧 How It Works

### Middleware Flow

1. **HTTPS Check** (STRICTLY ENFORCED - NO EXCEPTIONS)
   - Checks if connection is HTTPS
   - ❌ **Blocks ALL HTTP connections** (including localhost)
   - 🔒 **NO bypass option available**
   - Redirects to `/access-denied?reason=insecure` if not HTTPS

2. **Public Routes**
   - Allows access to `/sign-in`, `/sign-up`, `/access-denied`
   - No authentication required

3. **Authentication Check**
   - Verifies user is authenticated
   - Redirects to `/sign-in` if not

4. **Whitelist Check** (if enabled)
   - Verifies user's email is in whitelist
   - Redirects to `/access-denied?reason=not-whitelisted` if not

### Whitelist Configuration

The whitelist is managed in `lib/whitelist.ts`:

- `getWhitelistedEmails()` - Returns array of whitelisted emails
- `isEmailWhitelisted(email)` - Checks if email is whitelisted
- `isWhitelistEnabled()` - Checks if whitelist is active

To disable the whitelist, simply set `WHITELIST_EMAILS` to an empty string or remove it from your environment variables.

## 🎨 Customization

### Adding Protected Routes

All routes are protected by default. To add a new protected page:

```tsx
// app/my-page/page.tsx
import { currentUser } from '@clerk/nextjs/server';

export default async function MyPage() {
  const user = await currentUser();
  
  return <div>Hello {user?.firstName}</div>;
}
```

### Adding Public Routes

To make a route public, update the middleware:

```typescript
// middleware.ts
const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/access-denied',
  '/your-public-route(.*)', // Add your route here
]);
```

### Customizing the Access Denied Page

Edit `app/access-denied/page.tsx` to customize the error messages and styling.

## 🧪 Testing

### Test Whitelist Functionality

1. Set `WHITELIST_EMAILS=test@example.com` in `.env.local`
2. Sign up with a different email
3. You should be redirected to the access denied page
4. Sign up with `test@example.com`
5. You should be able to access the dashboard

### Test HTTPS Enforcement

1. Run with ngrok tunnel: `npm run dev:secure`
2. Access via HTTPS ngrok URL → Success ✅
3. Try accessing via HTTP or localhost → Access Denied ✅

**Note:** ALL HTTP connections are blocked. The app is only accessible via HTTPS tunnels.

## 🐛 Troubleshooting

### "Access Denied - Not Whitelisted"

- Check that your email is in the `WHITELIST_EMAILS` environment variable
- Ensure there are no typos or extra spaces
- Remember emails are case-insensitive

### "Insecure Connection Detected"

- This occurs when accessing via ANY HTTP connection (including localhost)
- **Solution:** You MUST use a secure tunnel
  ```bash
  npm run dev:secure
  ```
- Access ONLY via the HTTPS ngrok URL
- ❌ **There is NO bypass option** - this is intentional for security
- Ensure your hosting platform has HTTPS enabled
- Check that `x-forwarded-proto` header is set correctly

### Clerk Authentication Issues

- Verify your Clerk API keys are correct
- Check that you're using the correct environment (development/production keys)
- Ensure your domain is added to Clerk's allowed domains

### Middleware Not Working

- Ensure `middleware.ts` is in the root directory (not in `/app`)
- Check that the file is named exactly `middleware.ts`
- Verify the matcher configuration in the middleware

## 📝 Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | Clerk publishable key |
| `CLERK_SECRET_KEY` | Yes | Clerk secret key |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | Yes | Sign-in page URL |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Yes | Sign-up page URL |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` | Yes | Redirect after sign-in |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` | Yes | Redirect after sign-up |
| `WHITELIST_EMAILS` | No | Comma-separated whitelisted emails |

## 🔐 Security Best Practices

1. **Never commit `.env.local`** - Keep your secrets secret
2. **Use strong Clerk passwords** - Enable 2FA for Clerk dashboard
3. **Regularly review whitelist** - Remove users who no longer need access
4. **Monitor access logs** - Use Clerk's dashboard to monitor authentication
5. **Keep dependencies updated** - Run `npm audit` regularly

## 📚 Additional Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

If you have any questions or run into issues:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review [Clerk's documentation](https://clerk.com/docs)
3. Open an issue in this repository

---

**Built with ❤️ using Next.js, Clerk, and Tailwind CSS**
