# AGENTiX: go-live checklist (2026-12 release)

Do the steps in order. Details live in `DEPLOY_STEPS.md` and `NGINX_SECURITY_NOTES.md`.

## 0. Before you touch the server (marketing / owner)
1. **GTM (decided 2026-12-03):** the site loads **both** containers, as before. Inspecting them showed `GTM-WD65DKC2` holds the Google Ads conversion tags (account AW-18596728896, five conversion labels) and `GTM-52VWQFQV` holds GA4 (G-SV1FY45ZZ9). Do not remove WD65DKC2 until those Ads conversions are rebuilt inside 52VWQFQV; then drop it from `public/agx-tags.js` and `index.html`.
2. In the containers check: Conversion Linker (All Pages); one conversion per event, fired from `generate_lead`, `whatsapp_click`, `phone_click` (never twice); `agx_page_view` for page views.
3. The popup widget used to push `lead_form_submit`; it now pushes `generate_lead` (`form_type: popup`). Remove any trigger that still depends on the old name.
4. Leave `analytics.googleAdsId` empty in `frontend/src/data/site.js` (otherwise the thank-you page double-counts the conversion).
5. Confirm or remove the claims listed in the release notes (200+ businesses, 400+ automations, 97%, "4-hour SLA", "within 4 business hours", ROI/revenue figures).

## 1. Merge
Merge the PR into `master`.

## 2. VPS: code + app
```bash
ssh root@76.13.250.173
cd /var/www/ai-agentix        # APP_DIR
nano server/.env              # add/confirm: SMTP_PASS (Gmail app password), SMTP_USER, LEAD_FROM,
                              # LEAD_NOTIFY_TO=aiagentix2025@gmail.com, LEAD_RATE_PER_MIN, LEAD_RATE_PER_DAY, LEAD_MIN_FILL_SECONDS
APP_DIR=/var/www/ai-agentix BRANCH=master PM2_APP=<name from pm2 ls> bash deploy/deploy.sh
```
deploy.sh builds into `dist-next`, swaps it in (old build kept as `dist-prev`), restarts the API and checks it.

## 3. VPS: nginx + TLS (one time)
1. `sudo nginx -T` and compare with `deploy/nginx-recommended.conf`; merge it. Copy `deploy/nginx-agx-security-headers.conf` to `/etc/nginx/snippets/`.
2. TLS certificates for **both** `ai-agentix.com` and `www.ai-agentix.com` (the www to apex 301 needs a valid cert).
3. `sudo nginx -t && sudo systemctl reload nginx`.
4. Keep the CSP in **Report-Only** for a week; read the console reports, then enforce.

## 4. Verify on the live site
```bash
curl -sI https://ai-agentix.com/does-not-exist | head -1        # HTTP/2 404
curl -s  https://ai-agentix.com/software/crm | grep -i "<h1"      # H1 present in raw HTML
curl -sI https://ai-agentix.com/llms.txt | grep -i content-type  # text/plain; charset=utf-8
curl -sI https://ai-agentix.com/.well-known/security.txt | head -3
curl -s  https://ai-agentix.com/784d692d3c71c0d42c1d5e95ce3b2a97.txt
curl -sI http://www.ai-agentix.com/ | grep -i location           # 301 to https://ai-agentix.com/
```
- Incognito: banner appears; Accept all gives `gcs=G111`; Reject gives `gcs=G100` and no `_gcl` cookie (Tag Assistant).
- Submit one test lead from **every** form (contact, audit, demo, `/book-a-demo`, newsletter, popup). Wait 3+ seconds before submitting. Confirm each arrives at aiagentix2025@gmail.com (check Spam; mark "Not spam" once). `cd server && npm run leads:test-email`.
- Tag Assistant: `generate_lead` appears **once** per submit; `phone_click` and `whatsapp_click` once per click.
- Run PageSpeed Insights on `/`, `/software/crm`, `/book-a-demo` (mobile target: 90+, LCP 2.5s or less).

## 5. After deploy
1. `cd frontend && npm run seo:indexnow` (key file must open first).
2. Verify the site in Google Search Console and Bing Webmaster Tools; submit `https://ai-agentix.com/sitemap.xml` in both; give the developer access.
3. Check JSON-LD in Rich Results Test and validator.schema.org.
4. `npm run seo:promote` locally and commit `frontend/seo/lastmod.json`.

## Rollback
```bash
cd /var/www/ai-agentix/frontend && mv dist dist-bad && mv dist-prev dist
git -C /var/www/ai-agentix reset --hard <previous-commit>   # only if the API needs the old code too
pm2 reload <PM2_APP>
```
If tracking misbehaves, restoring GTM-WD65DKC2 only needs the container ID back in `public/agx-tags.js` and the noscript tag in `index.html`.

## Status: deployed 2026-12-03 (commit a31c5c6)
- Live nginx site file = `deploy/nginx-vps-live.conf` (port 8090 behind the TLS proxy, API on 127.0.0.1:3001); install to `/etc/nginx/sites-available/ai-agentix`, headers snippet to `/etc/nginx/snippets/`.
- Next deploys: `APP_DIR=/var/www/ai-agentix BRANCH=master PM2_APP=ai-agentix-backend API_PORT=3001 bash deploy/deploy.sh`
- Lead mail: `server/.env` uses aiagentix2025@gmail.com (Gmail app password) for SMTP_USER, LEAD_FROM and LEAD_NOTIFY_TO. If email stops, run `cd server && npm run leads:test-email` and `npm run leads -- --pending`.
- Backups from the deploy: `/root/backups/20261203-1220/` (env, old nginx file, old dist).
