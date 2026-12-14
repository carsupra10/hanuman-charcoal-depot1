# Security Incident Response Runbook

**System:** Hanuman Charcoal Depot public website
**Platform:** Cloudflare Worker, GitHub repository and third-party resources
**Owner:** Business owner must assign a named incident lead before production approval
**Status:** Operational draft; contact escalation and provider-specific account details must be completed by the owner.

## 1. When to use this runbook

Use this procedure for suspected credential exposure, site defacement, malicious redirects, unauthorized script changes, abusive traffic, a compromised GitHub/Cloudflare account, security-header regressions, service disruption, or confirmed exposure of personal information.

The current website does not store enquiry submissions in an application database. Enquiry details are prepared in the visitor's browser and sent only if the visitor chooses to send them through WhatsApp. Hosting and security providers may still process technical request/security logs.

## 2. Triage and severity

- **Critical:** Cloudflare/GitHub account takeover, exposed credentials with active access, malicious content/scripts deployed, or confirmed material personal-data exposure.
- **High:** Production compromise, persistent unauthorized changes, suspicious redirects, or active exploitation affecting visitors.
- **Medium:** Repeated abuse, security control regression, exposed non-secret operational information, or a contained vulnerability with no confirmed exploitation.
- **Low:** Informational scanner findings, isolated blocked requests, or non-exploitable configuration warnings.

Record when the issue was detected, affected URLs/services, reporter, initial evidence and the person coordinating response. Do not put passwords, tokens, payment data or enquiry contents in the incident record.

## 3. Containment

1. Assign the incident lead and notify the business owner.
2. For a compromised deployment credential, revoke/rotate it in the issuing provider and remove stale GitHub secrets.
3. For a malicious release, stop further deployments and roll back to the last known-good Git revision/Worker version.
4. For abusive traffic, use Cloudflare security controls and temporary WAF/rate-limit rules. Avoid blocking legitimate customers without review.
5. If the GitHub account or repository is compromised, revoke active sessions/tokens, review collaborators and restore trusted branch protections.
6. Preserve logs and deployment metadata before changing settings when doing so does not prolong active harm.

## 4. Evidence handling

Preserve relevant timestamps, request IDs, Cloudflare security events, Worker logs, Git commits, workflow runs, deployment versions, changed DNS/WAF settings and affected URLs. Limit access to people handling the incident. Keep a short timeline of actions and decisions.

Do not copy visitor enquiry text into tickets or chat unless strictly necessary and authorized. Do not publish evidence containing credentials or personal information.

## 5. Assessment and escalation

Determine whether the issue affected only availability, website integrity, credentials, technical logs, or personal information. Identify which provider holds the relevant data (GitHub, Cloudflare, Google Fonts, Cloudinary or WhatsApp/Meta). Escalate provider-side issues through the authenticated provider account.

If personal information may be involved, involve the business owner and qualified privacy/legal counsel promptly. They must determine applicable laws, notification recipients and deadlines. This runbook does not prescribe a legal notification deadline.

## 6. Eradication and recovery

1. Remove the vulnerable code/configuration or revoke compromised access.
2. Patch dependencies and rerun formatting, lint, typecheck, unit tests, browser/accessibility tests, dependency audit and production build.
3. Review the diff and have an authorized maintainer approve the change.
4. Deploy through the protected production workflow.
5. Verify HTTPS, redirects, security headers, cache policy, key routes, enquiry hand-off, robots/sitemap and mobile rendering.
6. Monitor provider logs/security events for recurrence.

## 7. Post-incident review

Within the business's approved review window, document root cause, impact, timeline, decisions, recovery evidence and follow-up owners. Add regression tests or controls. Review exposed credentials, provider access, branch protection, backups and retention settings.

## 8. Owner completion items

- [ ] Name a primary incident lead and backup.
- [ ] Record business-owner escalation contact details in the private operations vault (not this public repository).
- [ ] Confirm GitHub and Cloudflare account recovery owners.
- [ ] Confirm log access, retention and export procedures.
- [ ] Confirm the approved rollback procedure and last-known-good Worker version.
- [ ] Obtain legal review of privacy/breach obligations for the business.
- [ ] Conduct and record one tabletop recovery exercise.
