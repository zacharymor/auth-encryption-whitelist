# 🔒 Security Policy - HTTPS-Only Enforcement

## Overview

This application implements **STRICT HTTPS-ONLY** enforcement with **ZERO EXCEPTIONS**.

## Security Principles

### 1. Zero Trust Network Model

- ❌ **HTTP is NEVER allowed** (not even on localhost)
- ✅ **HTTPS is ALWAYS required**
- 🔒 **No bypass mechanisms** (intentional design)
- 🛡️ **Every connection is encrypted**

### 2. Why NO HTTP Support?

**Security Rationale:**

1. **Man-in-the-Middle Prevention** - Unencrypted HTTP can be intercepted
2. **Data Protection** - All credentials and data must be encrypted in transit
3. **Zero Trust** - Assume all networks are hostile, even local/dev
4. **Production Parity** - Development must match production security
5. **Compliance** - Many security standards require encryption everywhere

### 3. Attack Vectors Prevented

This HTTPS-only policy prevents:

- ✅ **Credential Sniffing** - Passwords/tokens can't be intercepted
- ✅ **Session Hijacking** - Encrypted session cookies
- ✅ **MITM Attacks** - All traffic is encrypted
- ✅ **Data Tampering** - TLS integrity checks prevent modification
- ✅ **Downgrade Attacks** - No HTTP means no downgrade possible

## Implementation Details

### Middleware Enforcement

Located in: `middleware.ts`

```typescript
// HTTPS is checked BEFORE any authentication
// If not HTTPS → immediate redirect to access denied
if (protocol !== 'https') {
  return NextResponse.redirect('/access-denied?reason=insecure');
}
```

**Key Features:**
- Runs on EVERY request
- Checks BEFORE authentication
- NO bypass mechanisms
- Blocks at edge/middleware level

### Environment-Agnostic

Unlike typical apps that relax security in development:

❌ **Traditional Approach:**
```javascript
if (process.env.NODE_ENV === 'production') {
  enforceHTTPS(); // Only in production
}
```

✅ **Our Approach:**
```javascript
// ALWAYS enforce HTTPS - no environment checks
if (protocol !== 'https') {
  block();
}
```

## Development Workflow

### Required: Secure Tunneling

Developers MUST use one of these options:

#### Option 1: ngrok (Recommended)
```bash
npm run dev:secure
# Access via: https://xxxxx.ngrok-free.app
```

#### Option 2: Cloudflare Tunnel
```bash
cloudflared tunnel --url http://localhost:3000
# Access via: https://xxxxx.trycloudflare.com
```

#### Option 3: Local HTTPS Certificates (Advanced)

For teams needing offline development:

```bash
# Generate self-signed cert
mkcert -install
mkcert localhost 127.0.0.1 ::1

# Update next.config.ts to use HTTPS
# (requires custom server setup)
```

## Compliance & Standards

This implementation helps meet:

- ✅ **OWASP Top 10** - A02:2021 Cryptographic Failures
- ✅ **PCI DSS** - Requirement 4: Encrypt transmission of cardholder data
- ✅ **HIPAA** - 164.312(e)(1) Transmission Security
- ✅ **GDPR** - Article 32: Security of processing
- ✅ **SOC 2** - CC6.7: Encryption in transit

## Threat Model

### Threats Mitigated

| Threat | Mitigation |
|--------|-----------|
| Network Sniffing | All traffic encrypted with TLS |
| Credential Theft | Login data never sent over HTTP |
| Session Hijacking | Encrypted session cookies |
| DNS Spoofing | HTTPS cert validation |
| MITM Proxy | Certificate pinning (can be added) |

### Threats NOT Mitigated

This policy does NOT protect against:

- ❌ XSS attacks (requires CSP, input sanitization)
- ❌ CSRF attacks (Clerk handles this)
- ❌ Server-side vulnerabilities
- ❌ Social engineering
- ❌ Client-side malware

## Frequently Asked Questions

### Q: Why block localhost HTTP?

**A:** Localhost is NOT immune to attacks:
- Malware can run on localhost
- Browser extensions can intercept localhost traffic
- DNS rebinding attacks can target localhost
- Multiple users on same machine (shared dev environments)
- Consistency: Dev should match production exactly

### Q: Isn't this overkill for development?

**A:** No - Benefits outweigh inconvenience:
- ✅ Catches HTTPS issues early (mixed content, CSP, etc.)
- ✅ Tests real security behavior
- ✅ Prevents "works on dev, breaks in prod"
- ✅ Enforces security-first culture
- ✅ Modern browsers require HTTPS for many APIs

### Q: What if I need to bypass for testing?

**A:** You don't. Use tunneling:
```bash
npm run dev:secure
```

If you're encountering issues:
1. Check Clerk domain configuration
2. Verify ngrok is running
3. Use HTTPS URL, not HTTP

### Q: Performance impact?

**A:** Minimal:
- TLS overhead: <10ms latency
- ngrok: ~20-50ms (acceptable for dev)
- Production: Native HTTPS (no tunnel)

### Q: What about offline development?

**A:** Use local certificates:
```bash
mkcert -install
mkcert localhost
```

Or use ngrok's static domains (works offline after initial setup).

## Security Audit Checklist

✅ HTTPS enforced in middleware  
✅ NO bypass mechanisms in code  
✅ Environment variables don't affect HTTPS  
✅ Access denied page for HTTP attempts  
✅ Documentation clearly states HTTPS requirement  
✅ npm scripts warn about HTTPS requirement  
✅ Clerk configured with HTTPS-only domains  

## Reporting Security Issues

If you find a way to bypass HTTPS enforcement:

1. **DO NOT** open a public issue
2. Email: [security contact]
3. Include: reproduction steps, impact assessment
4. We'll acknowledge within 24 hours

## Version History

- **v1.0** - Initial HTTPS-only enforcement
- No plans to add HTTP support (by design)

---

**Remember:** Security is not a feature you add later - it's a foundation you build on.

This HTTPS-only policy is intentional, non-negotiable, and protecting you from real threats.

