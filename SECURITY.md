# Security Policy

## Supported Versions

Currently supported versions with security updates:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please follow these steps:

### 1. Do NOT Open a Public Issue

Security vulnerabilities should not be disclosed publicly until they have been addressed.

### 2. Contact

Send an email to: **[your.email@example.com]**

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### 3. Response Time

- **Acknowledgment**: Within 48 hours
- **Initial Assessment**: Within 1 week
- **Fix Timeline**: Depends on severity (Critical: 1-7 days, High: 1-2 weeks)

### 4. Disclosure Policy

- Vulnerabilities will be fixed before public disclosure
- Credit will be given to security researchers (if desired)
- CVE will be requested for critical vulnerabilities

## Security Best Practices

When using this application:

### Environment Variables
- ✅ Never commit `.env` files to Git
- ✅ Use strong MongoDB passwords
- ✅ Rotate API keys regularly
- ✅ Use environment variables for all secrets

### MongoDB
- ✅ Enable authentication in production
- ✅ Use MongoDB Atlas with IP whitelisting
- ✅ Keep MongoDB version updated
- ✅ Regular backups

### API Keys
- ✅ OpenWeatherMap API key has usage limits
- ✅ Don't expose API keys in frontend code
- ✅ Use backend proxy for API calls

### Node.js Security
- ✅ Keep dependencies updated: `npm audit`
- ✅ Use `npm audit fix` to patch vulnerabilities
- ✅ Avoid `eval()` and unsafe functions
- ✅ Validate all user inputs

### Angular Security
- ✅ Sanitize user inputs
- ✅ Use Angular's built-in XSS protection
- ✅ Enable Content Security Policy (CSP)
- ✅ Keep Angular CLI and packages updated

## Known Security Considerations

### Current Limitations (Academic Project)
- ❌ No user authentication implemented
- ❌ No role-based access control (RBAC)
- ❌ API endpoints are publicly accessible
- ❌ No rate limiting on APIs
- ❌ No HTTPS enforcement

### Production Recommendations
If deploying to production:
1. Implement JWT authentication
2. Add rate limiting (express-rate-limit)
3. Enable HTTPS with SSL certificates
4. Use Helmet.js for security headers
5. Implement CSRF protection
6. Add input validation and sanitization
7. Set up monitoring and logging
8. Use environment-specific configurations

## Dependency Security

Check for vulnerabilities regularly:

```bash
# Backend
cd backend
npm audit

# Frontend
cd frontend
npm audit
```

## Secure Deployment Checklist

- [ ] Environment variables secured
- [ ] MongoDB authentication enabled
- [ ] HTTPS configured
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation implemented
- [ ] Error messages don't expose sensitive info
- [ ] Logging configured (no sensitive data)
- [ ] Regular security updates scheduled
- [ ] Backup strategy in place

## Updates

This security policy was last updated on: **October 29, 2025**

For questions about security, contact: **[your.email@example.com]**
