# DATA AUDIT

What the site actually does, as of the current code. Used to write the privacy policy and decide on a consent banner.

Last updated: 2026-12-19

## Site model

- Static site (Astro, output: static). No server-side code, no database, no user accounts, no login.

## Scripts and network requests

| Feature | Where | Enabled by | Cookies set by site? | Third-party? |
|---|---|---|---|---|
| Analytics | BaseLayout.astro head | `PUBLIC_ANALYTICS_SRC` env var (optional) | No (site sets none) | Yes, if configured |
| Click tracking | go/[slug].astro | `PUBLIC_CLICK_TRACK_URL` env var (optional) | No | Yes, if configured |
| Email signup | EmailSignup.astro (form POST) | `PUBLIC_EMAIL_SIGNUP_URL` env var (optional) | No | Yes, if configured |
| Fonts | global.css | Always | No | No (system fonts only) |
| Embeds | None | n/a | No | No |

## Cookies

- The site code sets no cookies of its own.
- If `PUBLIC_ANALYTICS_SRC` points at a cookie-based analytics provider, that provider may set cookies; the site does not control that. Prefer a cookieless provider (or configure the chosen provider to be cookieless) to avoid a consent banner.
- Affiliate merchants may set their own cookies when a visitor clicks an affiliate link and lands on the merchant site. Those are governed by the merchant's policy.

## Data collected by the site itself

- None. The site collects no personal data directly. Any data collection happens only through the optional third-party services above, which are disabled by default (env vars unset).

## Email signup (when enabled)

- Visitor submits an email address via a form that POSTs to the configured provider URL.
- The provider (chosen by the owner) stores the address and handles delivery/unsubscribe. The site does not store it.

## Click tracking (when enabled)

- On /go/<slug> redirects, the page sends a beacon (sendBeacon or fetch, no-cors) to the configured URL with the slug and a timestamp.
- No personal identifiers are sent by the site code.

## Consent banner decision

- No consent banner is needed as long as analytics is cookieless (or disabled) and no other cookies are set by the site.
- If a cookie-based analytics or tracking tool is later added, add a consent banner before enabling it, or switch to a cookieless option.

## Placeholders for legal pages

- Legal name: [LEGAL NAME]
- Contact email: [CONTACT EMAIL] (site uses hello@workspacelab.co as default contact; owner to confirm)
- Country/jurisdiction: [COUNTRY]

## Environment variables (see .env.example)

- PUBLIC_ANALYTICS_SRC
- PUBLIC_CLICK_TRACK_URL
- PUBLIC_EMAIL_SIGNUP_URL
