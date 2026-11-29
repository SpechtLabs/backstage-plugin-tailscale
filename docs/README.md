---
pageLayout: home
externalLinkIcon: false
config:
  - type: doc-hero
    hero:
      name: Tailscale for Backstage
      text: Your tailnet policy, kept in the software catalog
      tagline: >-
        Grants come from what the catalog already knows, such as which Component
        consumes which API and where that API is reached. Everything else comes
        from kind Tailscale entities. Backstage renders the policy file, shows
        who reaches what, and keeps a pull request open with it.
      image: /logo.png
      actions:
        - text: Get started →
          link: /getting-started/overview/
          theme: brand
          icon: mdi:rocket-launch
        - text: Write your first policy
          link: /getting-started/first-policy/
          theme: alt
          icon: mdi:file-document-edit-outline
        - text: Read the reference
          link: /reference/tailscale-entity/
          theme: alt
          icon: mdi:book-open-page-variant
  - type: features
    title: What the plugins do
    description: Four npm packages for the new backend and frontend systems of Backstage.
    features:
      - title: The policy as catalog entities
        icon: mdi:file-tree-outline
        details: >-
          One kind Tailscale entity per grant, SSH rule, tag, node attribute,
          auto approver or test, each with an owner. The catalog validates them
          and relates them to their policy, owner, system and the entities they
          are about.
      - title: Grants from the catalog
        icon: mdi:api
        details: >-
          Annotate an API with where it is reached and on which ports. Every
          Component that consumes it across the tailnet gets a grant to it, made
          from the Component's own tags. Consumers in the same Kubernetes
          cluster get none.
      - title: People from the catalog
        icon: mdi:account-group
        details: >-
          A tailnet group is a Backstage Group with an annotation, and its
          members are that Group's Users. A user:alice in a rule renders as
          Alice's Tailscale login.
      - title: Destinations, classified
        icon: mdi:target
        details: >-
          Every grant destination is a Service, a peer mesh, a capability
          target, an autogroup, everything, or a device. A device reached
          without a stated reason is a warning.
      - title: A pull request, kept up to date
        icon: mdi:source-pull
        details: >-
          Every 10 minutes the rendered file goes to the GitHub repository it is
          applied from, as one pull request that always holds a single commit,
          or as a direct push.
      - title: A check before you push
        icon: mdi:console
        details: >-
          backstage-tailscale-diff renders a policy from local checkouts and
          compares it with a policy file by what each section allows, not by its
          text.
  - type: VPListCompare
    title: A hand-edited policy file vs. the catalog
    description: The same tailnet, kept two ways.
    left:
      title: One big HuJSON file
      description: Edited by hand, reviewed as text
      items:
        - title: Grants drift from reality
          description: >-
            A service changes its port or its consumers, and nobody updates the
            file
        - title: Group members are copied
          description: >-
            Membership is kept twice: in the identity provider or catalog, and
            in the policy
        - title: No owner per rule
          description: Nobody knows who a grant is for or who may remove it
        - title: Devices reached directly
          description: Grants to tags pile up, with no record of why they aren't Services
    right:
      title: Tailscale for Backstage
      description: Rendered from entities, reviewed as a pull request
      items:
        - title: Grants follow the catalog
          description: Consumption and the API's annotations make the grant
        - title: Groups come from the catalog
          description: The Group's Users are the tailnet group's members
        - title: Every rule has an owner
          description: Each entity has spec.owner and shows up on the owner's pages
        - title: Devices need a reason
          description: >-
            A tag reached as a device without a reason is a warning in the
            console
  - type: custom
  - type: VPReleases
    repo: SpechtLabs/backstage-plugin-tailscale
  - type: VPContributors
    repo: SpechtLabs/backstage-plugin-tailscale
title: Home
---

## A grant, start to finish

An API says where it is reached. A Component that consumes it says which tag its traffic comes from. Backstage writes the grant.

::: steps

1. Annotate the API and the consuming Component

   ```yaml
   apiVersion: backstage.io/v1alpha1
   kind: API
   metadata:
     name: payments-api
     annotations:
       specht-labs.de/tailnet-dst: svc:payments
       specht-labs.de/tailnet-ports: tcp:443
   spec:
     type: openapi
     lifecycle: production
     owner: group:platform
     definition: '{}'
   ---
   apiVersion: backstage.io/v1alpha1
   kind: Component
   metadata:
     name: reporting
     annotations:
       specht-labs.de/tailnet-src: tag:reporting
   spec:
     type: service
     lifecycle: production
     owner: group:platform
     consumesApis: [payments-api]
   ```

2. Turn on catalog grants in the policy entity

   ```yaml
   apiVersion: specht-labs.de/v1alpha1
   kind: Tailscale
   metadata:
     name: my-tailnet
   spec:
     type: policy
     owner: group:platform
     tailnet: example.ts.net
     catalogGrants: true
   ```

3. Backstage renders the grant into the policy file

   ```json5
   "grants": [
   	// From the catalog: payments-api
   	// Consumed by reporting.
   	{
   		"src": ["tag:reporting"],
   		"dst": ["svc:payments"],
   		"ip":  ["tcp:443"],
   	},
   ],
   ```

:::

[Your first policy](/getting-started/first-policy/) builds a complete policy from scratch, and [Grants from the catalog](/guides/catalog-grants/) covers the annotations in full.

::: info Not affiliated with Tailscale Inc.
This is a community plugin by SpechtLabs. It is not made, endorsed or supported by Tailscale Inc. "Tailscale" is a trademark of Tailscale Inc.
:::
