# @spechtlabs/backstage-plugin-tailscale-common

## 0.1.2

### Patch Changes

- 7a05522: The policy console's overview has a _Publishing_ card: the repository and file a policy is published to, whether as a pull request or a commit to the branch, the last run's outcome, time and error, and a button that opens the pull request or commit the last run left. `PublishStatus.last` is now typed as `PublishRun`, with its outcome one of `up-to-date`, `opened`, `updated`, `pushed` or `failed`; a failed run's error no longer starts with `Error: `.

## 0.1.1

### Patch Changes

- c978c8d: Published through npm trusted publishing, with provenance. No other change.
