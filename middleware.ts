import {
  clerkMiddleware,
  createRouteMatcher,
  clerkClient,
} from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isEmailWhitelisted, isWhitelistEnabled } from './lib/whitelist';

// Define public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/access-denied',
  '/api/webhooks(.*)', // Webhooks should be public but secured differently
]);

const HTTPS_BLOCK_RESPONSE = (req: NextRequest) => {
  const requestUrl = new URL(req.url);
  return new NextResponse(
    `<!DOCTYPE html>
<html>
<head>
  <title>HTTPS Required</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-align: center;
      padding: 20px;
    }
    .container {
      max-width: 600px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 40px;
      border-radius: 20px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    }
    h1 { font-size: 3em; margin: 0 0 20px 0; }
    code {
      background: rgba(0, 0, 0, 0.3);
      padding: 10px 20px;
      border-radius: 8px;
      display: inline-block;
      margin: 10px 0;
      font-size: 1.1em;
    }
    .warning { font-size: 4em; margin-bottom: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="warning">🚫</div>
    <h1>HTTP Blocked</h1>
    <p style="font-size: 1.2em; margin: 20px 0;">
      This application <strong>REQUIRES HTTPS</strong> for all connections.
    </p>
    <p>HTTP is blocked for security reasons (including localhost).</p>
    <p style="margin-top: 30px;"><strong>To run this app:</strong></p>
    <code>npm run dev:secure</code>
    <p style="margin-top: 20px; font-size: 0.9em; opacity: 0.9;">
      Then access via the HTTPS ngrok URL (e.g., https://abc123.ngrok-free.app)
    </p>
    <p style="margin-top: 30px; font-size: 0.85em; opacity: 0.7;">
      Current connection: ${requestUrl.protocol}//${requestUrl.host}
    </p>
  </div>
</body>
</html>`,
    {
      status: 403,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    }
  );
};

const enforceHttps = (req: NextRequest) => {
  const requestUrl = new URL(req.url);
  const isHttps = requestUrl.protocol === 'https:';
  const forwardedProto = req.headers.get('x-forwarded-proto');
  return isHttps || forwardedProto === 'https' ? null : HTTPS_BLOCK_RESPONSE(req);
};

const clerkHandler = clerkMiddleware(async (auth, req: NextRequest) => {
  if (isPublicRoute(req)) {
    return NextResponse.next();
  }

  const { userId, sessionClaims } = await auth();
  if (!userId) {
    const signInUrl = new URL('/sign-in', req.url);
    signInUrl.searchParams.set('redirect_url', req.url);
    return NextResponse.redirect(signInUrl);
  }

  if (isWhitelistEnabled()) {
    const clerkInstance = await clerkClient();
    const user = await clerkInstance.users.getUser(userId);
    const userEmail = user.emailAddresses[0]?.emailAddress;
    if (!isEmailWhitelisted(userEmail)) {
      return NextResponse.redirect(new URL('/access-denied?reason=not-whitelisted', req.url));
    }
  }

  return NextResponse.next();
});

export default async function middleware(req: NextRequest) {
  const httpsResponse = enforceHttps(req);
  if (httpsResponse) return httpsResponse;
  return clerkHandler(req, null as any);
}

export const config = {
  matcher: [
    // Match all routes except static files and _next internals
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};

