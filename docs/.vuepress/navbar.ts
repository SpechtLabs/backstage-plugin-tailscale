import { defineNavbarConfig } from "vuepress-theme-plume";

export const navbar = defineNavbarConfig([
  { text: "Home", link: "/", icon: "mdi:home" },

  {
    text: "Getting Started",
    icon: "mdi:rocket-launch",
    items: [
      { text: "What it is", link: "/getting-started/overview", icon: "mdi:eye" },
      { text: "Install the plugins", link: "/getting-started/install", icon: "mdi:package-variant-closed" },
      { text: "Your first policy", link: "/getting-started/first-policy", icon: "mdi:file-document-edit-outline" },
    ],
  },

  {
    text: "Guides",
    icon: "mdi:compass",
    items: [
      {
        text: "Modelling a tailnet",
        items: [
          { text: "The policy and its parts", link: "/guides/model-a-tailnet", icon: "mdi:file-tree-outline" },
          { text: "Users and groups", link: "/guides/users-and-groups", icon: "mdi:account-group" },
          { text: "Grants from the catalog", link: "/guides/catalog-grants", icon: "mdi:api" },
          { text: "Destinations", link: "/guides/destinations", icon: "mdi:target" },
        ],
      },
      {
        text: "Shipping a policy",
        items: [
          { text: "Publish to GitHub", link: "/guides/publish", icon: "mdi:github" },
          { text: "Check a change locally", link: "/guides/check-locally", icon: "mdi:console" },
          { text: "Restrict where policies come from", link: "/guides/restrict-locations", icon: "mdi:shield-lock-outline" },
        ],
      },
      {
        text: "Using the frontend",
        items: [
          { text: "Read the policy console", link: "/guides/policy-console", icon: "mdi:view-dashboard-outline" },
        ],
      },
    ],
  },

  {
    text: "Understanding",
    icon: "mdi:lightbulb",
    items: [
      { text: "From catalog to policy file", link: "/understanding/catalog-to-policy", icon: "mdi:transit-connection-variant" },
      { text: "Why destinations are classified", link: "/understanding/destination-classes", icon: "mdi:shape-outline" },
      { text: "How catalog grants are merged", link: "/understanding/grant-merging", icon: "mdi:call-merge" },
    ],
  },

  {
    text: "Reference",
    icon: "mdi:book",
    items: [
      {
        text: "Catalog",
        items: [
          { text: "kind: Tailscale", link: "/reference/tailscale-entity", icon: "mdi:file-certificate-outline" },
          { text: "Annotations", link: "/reference/annotations", icon: "mdi:tag-text-outline" },
          { text: "Relations", link: "/reference/relations", icon: "mdi:graph-outline" },
          { text: "Problems", link: "/reference/problems", icon: "mdi:alert-outline" },
        ],
      },
      {
        text: "Backend",
        items: [
          { text: "Configuration", link: "/reference/configuration", icon: "mdi:file-cog-outline" },
          { text: "HTTP API", link: "/reference/http-api", icon: "mdi:api" },
          { text: "backstage-tailscale-diff", link: "/reference/cli", icon: "mdi:console" },
        ],
      },
      {
        text: "Frontend",
        items: [{ text: "Extensions", link: "/reference/frontend-extensions", icon: "mdi:puzzle-outline" }],
      },
    ],
  },

  {
    text: "More",
    icon: "mdi:dots-horizontal",
    items: [
      {
        text: "npm packages",
        link: "https://www.npmjs.com/search?q=%40spechtlabs%2Fbackstage-plugin",
        target: "_blank",
        rel: "noopener noreferrer",
        icon: "mdi:npm",
      },
      {
        text: "Releases",
        link: "https://github.com/SpechtLabs/backstage-plugin-tailscale/releases",
        target: "_blank",
        rel: "noopener noreferrer",
        icon: "mdi:tag-outline",
      },
      {
        text: "Report an issue",
        link: "https://github.com/SpechtLabs/backstage-plugin-tailscale/issues/new",
        target: "_blank",
        rel: "noopener noreferrer",
        icon: "mdi:bug-outline",
      },
    ],
  },
]);
