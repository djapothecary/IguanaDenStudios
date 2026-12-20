# Domains and launch

`iguanadenstudios.com` is the site. `iguanadenstudios.net`, `iguanadenstudios.ai` and every `www` address forward to it.

## Today (checked 2026-12-20)

All three domains use GoDaddy's name servers (`domaincontrol.com`) and show parking pages. None has email (MX) records.

## What any host must provide

The site is a folder of static files (`dist/`). It needs no server code or database.

- HTTPS for `iguanadenstudios.com` and `www.iguanadenstudios.com`, with automatic renewal
- `http` to `https`, and `www` to the bare domain, as permanent (301 or 308) redirects
- Build command `npm run build`, output folder `dist`, ideally on each push to `main`

## Launch order

1. Publish the site on the host, and check it at the host's temporary address.
2. Point `iguanadenstudios.com` and `www` at the host with the DNS records it gives you. Check that HTTPS works.
3. Forward `.net` and `.ai`, including their `www` addresses, to `https://iguanadenstudios.com`. Choose **permanent (301)** and plain forwarding. Don't use "masking", which shows the site inside a frame under the wrong address.
4. Run `npm run check:domains`. DNS changes can take a few hours to spread.

Do step 3 last. Permanent redirects are remembered by browsers, so `.com` should be working first.

## The check

`npm run check:domains` tries all 12 starting addresses (three domains, with and without `www`, over `http` and `https`). Each must reach `https://iguanadenstudios.com` by permanent redirects only, with the path and query kept. If GoDaddy's forwarding fails on HTTPS or drops the path, move the `.net` and `.ai` DNS to a service with proper redirect rules, such as Cloudflare.
