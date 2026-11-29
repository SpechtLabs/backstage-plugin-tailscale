# @spechtlabs/backstage-plugin-tailscale-backend

## 0.2.0

### Minor Changes

- a092994: The publishing task runs every 10 minutes instead of every hour, and
  `tailscale.schedule` (frequency, timeout, initialDelay, as in Backstage's
  scheduler config) changes it. A run whose file is already in the
  repository only reads the catalog and compares.

### Patch Changes

- 7a05522: The policy console's overview has a _Publishing_ card: the repository and file a policy is published to, whether as a pull request or a commit to the branch, the last run's outcome, time and error, and a button that opens the pull request or commit the last run left. `PublishStatus.last` is now typed as `PublishRun`, with its outcome one of `up-to-date`, `opened`, `updated`, `pushed` or `failed`; a failed run's error no longer starts with `Error: `.
- Updated dependencies [7a05522]
  - @spechtlabs/backstage-plugin-tailscale-common@0.1.2

## 0.1.1

### Patch Changes

- c978c8d: `backstage-tailscale-diff` says which path doesn't exist, or isn't a directory, instead of failing with `spawnSync git ENOENT`.
- c978c8d: Published through npm trusted publishing, with provenance. No other change.
- Updated dependencies [c978c8d]
  - @spechtlabs/backstage-plugin-tailscale-common@0.1.1
