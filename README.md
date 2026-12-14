# Hanuman Charcoal Depot Website

Production website for Hanuman Charcoal Depot, Chennai. Built with React, TypeScript, TanStack Start, Vite, Tailwind CSS and Bun.

## Requirements

- Bun 1.4.4 (see `package.json` and `bun.lock`)
- Node.js 20+ for auxiliary scripts and compatible deployment tooling

## Local development

```bash
bun install --frozen-lockfile
bun run dev
```

The Vite development server is available at the URL printed in the terminal.

## Configuration

Set `VITE_SITE_URL` to the canonical HTTPS production origin, without a trailing slash. Example:

```bash
VITE_SITE_URL=https://www.example.com
```

Configure this as a build-time environment variable in the hosting provider. The production build generates `public/sitemap.xml` and adds its absolute URL to `public/robots.txt` when this value is present. Without it, sitemap generation is intentionally skipped rather than publishing a placeholder domain.

Business contact details, product catalogue, brand assets and media sources are centralized in `src/config/site.ts`. Product photographs are locally hosted responsive WebP files; their Pexels source pages and license record are in `ASSET_CREDITS.md`.

## Quality gates

```bash
bun run format:check
bun run lint
bunx tsc --noEmit
bun run test
bun run test:e2e
bun audit
bun run build
```

All five checks are required before release. GitHub Actions runs the checks on pushes and pull requests. Separate workflows run Gitleaks, CodeQL, dependency review, scheduled uptime checks and manual Lighthouse audits. Dependabot checks npm/Bun dependency updates weekly.

## Engineering and incident readiness

- The detailed control-by-control assessment is in WEBSITE_ENGINEERING_CHECKLIST_2027.md.
- The response procedure is in SECURITY_INCIDENT_RUNBOOK.md.
- Items marked external action or review required are not automatically satisfied by a passing local build; they require production account access or business/legal approval.

## Enquiry flow

Enquiry forms validate in the browser and prepare a WhatsApp message addressed to the configured business number. The visitor must explicitly send the message in WhatsApp. The website does not currently persist enquiry form submissions in its own database or send transactional email.

## Security and deployment

- Cloudflare Pages-compatible response headers are defined in `public/_headers`.
- Configure the production domain and HTTPS at Cloudflare. The manual GitHub deployment workflow expects `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository/environment secrets.
- Set `VITE_SITE_URL` in the production build environment.
- Enable branch protection on `main`: require pull requests, at least one approval, and successful CI, CodeQL and dependency-review checks; block force pushes and deletion.
- Store deployment credentials only in the hosting provider or GitHub Actions secrets. Never commit `.env`, `.dev.vars` or credentials.
- Configure the GitHub `production` environment with required reviewers if deployment approval is required. Configure GitHub repository rulesets/branch protection manually: require pull requests, one approval, and successful `quality-security-build`, `secret-scan`, `CodeQL` and `Dependency Review` checks. Require conversation resolution; block force pushes and branch deletion.
- Test the deployed site, forms, responsive layouts, accessibility and security headers before launch.

## Privacy and legal pages

The `/privacy` and `/terms` pages describe the current website behavior. They are implementation drafts and must be reviewed against the business's actual practices and applicable law before being treated as legal advice or final compliance approval.

## Deployment output

`bun run build` creates the production output in `.output/`. The Vite/Nitro configuration targets Cloudflare Workers. Run `bun run preview` to test the built Worker locally with Wrangler, or `bun run deploy:cloudflare` after authenticating Wrangler and confirming the production account/configuration. The GitHub manual deployment workflow is also available once Cloudflare secrets and the `production` environment are configured.
