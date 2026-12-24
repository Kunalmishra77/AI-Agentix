# nginx and security notes (Task 4 and Task 14)

Config files: `deploy/nginx-recommended.conf` (server blocks) and `deploy/nginx-agx-security-headers.conf` (headers snippet, copy to `/etc/nginx/snippets/`). Nothing is applied automatically: compare with `sudo nginx -T` on the VPS, merge, then `sudo nginx -t && sudo systemctl reload nginx`. The server is nginx only, so `.htaccess` is not used: `frontend/public/.htaccess` (an Apache SPA fallback that would have turned every wrong URL into a 200 homepage) was removed.

## What the config does

| Requirement | How |
|---|---|
| HTTP to HTTPS, www to non-www, 301 | Port 80 block returns `301 https://ai-agentix.com$request_uri` for both hosts (one hop). The `https://www` block does the same. |
| HSTS | `Strict-Transport-Security: max-age=31536000; includeSubDomains` (no preload). Only enable once every subdomain works on HTTPS. |
| MIME sniffing | `X-Content-Type-Options: nosniff` |
| Clickjacking | `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'` (the Maps embed is something WE frame, so this does not affect it) |
| Referrer | `Referrer-Policy: strict-origin-when-cross-origin` |
| CSP | Enforced `Content-Security-Policy` (since 24 Dec 2026). Allows self, Google Tag Manager, Google Analytics, Google Ads / DoubleClick, Google Maps embed (`frame-src https://www.google.com https://maps.google.com`). Fonts are self-hosted so Google Fonts is NOT allowed; YouTube is not needed. |
| Real 404 | `try_files $uri $uri/index.html =404;` plus `error_page 404 /404.html`. No SPA fallback to `/index.html`: the build prerenders an `index.html` for every route (`dist/<route>/index.html`), so unknown URLs get status 404 and the custom page. Trailing slashes get a 301 to the slash-less URL. |
| Plain-text files | `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/.well-known/security.txt` are served with `text/plain; charset=utf-8` and `=404` if missing (never the homepage). `sitemap.xml` is `application/xml; charset=utf-8`. |
| Compression | `gzip_static on` serves the `.gz` files made by `scripts/compress-dist.mjs`. Brotli: the build also writes `.br` files; uncomment `brotli_static on;` once `nginx -V` shows `ngx_brotli` (on Ubuntu: `sudo apt install libnginx-mod-http-brotli-static libnginx-mod-http-brotli-filter`). |
| Caching | `/assets/*` (hashed): `max-age=31536000, immutable`. `/fonts/*`: 1 year immutable. Images and hero video: 30 days. HTML: `no-cache`. |
| Dotfiles | Denied except `/.well-known/`. |

## Switching CSP from Report-Only to enforced
1. Deploy with the Report-Only header. Open Home, `/book-a-demo`, `/contact` (Maps), a software page and `/thank-you` with the browser console open; note every `[Report Only] Refused to ...` line.
2. Ask the marketing team which tags live in GTM (container GTM-52VWQFQV). Add the hosts those tags need to `script-src`, `connect-src` and `img-src`.
3. When the console is clean for a week, rename the header to `Content-Security-Policy` in the snippet and reload nginx.
Done 24 Dec 2026: enforced. `script-src` needs `'unsafe-inline'` (GTM Custom HTML tags), `'unsafe-eval'` (GTM Custom JavaScript variables) and `https://www.gstatic.com` (Google Ads call tracking); without them the lead-source split and call tracking break. `style-src` keeps `'unsafe-inline'` (React inline styles and the critical-CSS block in `index.html`). Before publishing a GTM tag that calls a new host, add the host to the snippet.

## Test commands (after deploy)
```
curl -sI http://ai-agentix.com/software/crm            # 301 -> https://ai-agentix.com/software/crm
curl -sI https://www.ai-agentix.com/contact            # 301 -> https://ai-agentix.com/contact
curl -sI https://ai-agentix.com/definitely-wrong       # HTTP/2 404
curl -sI https://ai-agentix.com/llms.txt               # 200, content-type: text/plain; charset=utf-8
curl -sI https://ai-agentix.com/llms-full.txt          # same
curl -sI https://ai-agentix.com/.well-known/security.txt
curl -sI https://ai-agentix.com/does-not-exist.txt     # 404, not 200 + homepage
curl -sI -H 'Accept-Encoding: br' https://ai-agentix.com/assets/<hashed>.js   # content-encoding: br, cache-control immutable
curl -sI https://ai-agentix.com/ | grep -i -E 'strict-transport|x-content-type|x-frame|referrer|content-security'
```

## Secrets
No API keys or passwords are in the repo or the frontend: only `server/.env.example` (empty values) is tracked, and `server/.env` is git-ignored. The GTM container ID, GA/Ads IDs and the Maps embed URL are public by design. SMTP/API credentials stay in `server/.env` on the VPS. Re-check with `git grep -nE "(sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|-----BEGIN|password\s*[:=]\s*['\"][^'\"]+)"`.

## Owner to-dos
- Merge the config on the VPS, issue/renew the TLS certificate for both `ai-agentix.com` and `www.ai-agentix.com` (the www redirect needs a valid cert too).
- Install the nginx Brotli module (optional but recommended).
- Review the CSP Report-Only console output with the marketing team, then enforce.
- If Traefik/Caddy terminates TLS in front of nginx, move the redirects and HSTS there (one place only).
