---
'@spechtlabs/backstage-plugin-tailscale-backend': minor
'@spechtlabs/backstage-plugin-tailscale': patch
---

The publishing task runs every 10 minutes instead of every hour, and
`tailscale.schedule` (frequency, timeout, initialDelay, as in Backstage's
scheduler config) changes it. A run whose file is already in the
repository only reads the catalog and compares.
