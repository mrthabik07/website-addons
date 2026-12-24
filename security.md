# Security holes to fix

For a developer or AI tool. Fix on the server, not only in the browser. Test only sites you own or have permission to test.
Never print or commit secrets. Back up before database changes. Report each rule as Fixed, Already OK, Not applicable or Needs owner.

1. **Row level security.** Turn it on for every user-data table and write policies. Test: user A cannot read or change user B's rows.
2. **Log admin actions.** Who, what, when, which record. No passwords or tokens in logs.
3. **Auth on every API route.** Check login and role on the server. List public routes on purpose.
4. **Private storage buckets.** Share files with short-lived signed URLs.
5. **Never trust the frontend.** Re-check prices, roles, ownership and all input on the server.
7. **Hide admin pages properly.** Server-side role check on the page and its APIs. A secret URL is not protection.
8. **Rate limiting.** Login, OTP, password reset, forms and costly APIs.
9. **Update vulnerable packages.** Run `npm audit` (or the equivalent), update, then test.
10. **Sanitize user input.** Validate on the server and escape on output to stop XSS.
11. **Check file uploads.** Allow-list types, check real content, limit size, rename files, store outside the web root.
12. **Parameterized queries.** Never build SQL by joining strings.
13. **Claude security review.** Ask: "Review this project for security holes. List each with file, line and fix." A person still checks the result.
14. **Lock down CORS.** Allow only your own domains; never `*` with credentials.
15. **Security headers.** CSP, Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, frame-ancestors.
16. **HTTPS everywhere.** Redirect HTTP; Secure, HttpOnly, SameSite cookies.
17. **Verify webhook signatures** and reject old or repeated events.
18. **Stop IDOR bugs.** Check the record belongs to the user on every request.
19. **Debug mode off in production.** No stack traces or public source of secrets.
20. **CAPTCHA on public forms.** Verify the token on the server.

## Extra checks from OWASP Top 10:2025
These are additions, not part of the owner's list.
- **Software supply chain:** keep a lock file, pin versions, add only packages you trust, protect your GitHub and hosting accounts with two-step login.
- **Errors and unusual cases:** handle failures safely. If a check fails or crashes, refuse access; never allow it by default.

Source: https://owasp.org/Top10/2025/
