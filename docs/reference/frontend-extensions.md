---
title: Frontend extensions
icon: mdi:puzzle-outline
createTime: 2026/11/29 12:00:00
permalink: /reference/frontend-extensions/
---

`@spechtlabs/backstage-plugin-tailscale` is a plugin for Backstage's new frontend system, with the plugin ID `tailscale`. Its default export is the plugin. It adds five extensions:

| Extension ID | Kind | What it adds | Shown for |
| --- | --- | --- | --- |
| `api:tailscale` | API | `tailscaleApiRef`, implemented by `TailscaleClient` | |
| `page:tailscale` | page | the policy console at `/tailscale`, titled _Tailscale_ | |
| `entity-content:tailscale/policy` | entity content | the _Policy_ tab, at the entity's `policy` path | Tailscale entities of `spec.type: policy` |
| `entity-card:tailscale/rule` | entity card (content) | the rule an entity is, its problems, and the lines it renders to | Tailscale entities of any other type |
| `entity-card:tailscale/access` | entity card (content) | how the entity is on the tailnet; renders nothing when it isn't | Components, APIs, Resources, Groups and Users |

## Turn an extension off

Like any extension of the new frontend system, each one can be turned off or configured in `app-config.yaml`. To hide the access card, for example:

```yaml
app:
  extensions:
    - entity-card:tailscale/access: false
```

## The API

The package exports `tailscaleApiRef` (ID `plugin.tailscale`), the `TailscaleApi` interface and its default implementation, `TailscaleClient`:

```ts
interface TailscaleApi {
  getOverview(): Promise<Overview>;
  getAccess(entityRef: string): Promise<EntityAccess[]>;
}
```

`getOverview()` calls `GET /api/tailscale/overview` and keeps the result for a minute, since the page, the Policy tab and every entity card read it. `getAccess()` calls `GET /api/tailscale/access`. Both use the discovery and fetch APIs, so requests carry the signed-in user's token. The types come from `@spechtlabs/backstage-plugin-tailscale-common`; see [HTTP API](/reference/http-api/).

## Not supported

There is no export for the legacy frontend system (no `createPlugin`, no routable components to put in `App.tsx`). The frontend needs the backend plugin; without it, every view shows an error from `/api/tailscale`.
