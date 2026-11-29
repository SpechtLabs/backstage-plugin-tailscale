import { docsKitPlugin } from "@spechtlabs/docs-kit";
import { viteBundler } from "@vuepress/bundler-vite";
import { defineUserConfig } from "vuepress";
import { plumeTheme } from "vuepress-theme-plume";

// Where the site is served. The sitemap, the SEO tags and every page's
// canonical link are built from it.
const hostname = "https://backstage-tailscale.specht-labs.de";

export default defineUserConfig({
  base: "/",
  lang: "en-US",
  title: "Tailscale for Backstage",
  description:
    "Keep your tailnet policy in the Backstage software catalog. Backstage renders the policy file, shows who reaches what, and publishes the file to GitHub.",

  head: [
    [
      "meta",
      {
        name: "description",
        content:
          "Tailscale for Backstage is a set of Backstage plugins that keep a tailnet policy in the software catalog. Grants come from the APIs and Components the catalog already knows and from kind: Tailscale entities. Backstage renders the policy file, shows it with an access map, and keeps a pull request open with it in the repository it is applied from.",
      },
    ],
    ["link", { rel: "icon", type: "image/png", href: "/images/specht.png" }],
  ],

  bundler: viteBundler(),
  shouldPrefetch: false,

  plugins: [
    // The shared components (contributors, releases, list comparison, terminal
    // and the rest), with contributors and releases fetched from GitHub at
    // build time
    docsKitPlugin({ github: { repos: ["SpechtLabs/backstage-plugin-tailscale"] } }),
  ],

  theme: plumeTheme({
    hostname,
    plugins: {
      // Every page's canonical link is the hostname plus its path.
      seo: { canonical: hostname },
    },

    docsRepo: "https://github.com/SpechtLabs/backstage-plugin-tailscale",
    docsDir: "docs",
    docsBranch: "main",

    editLink: true,
    lastUpdated: false,
    contributors: false,

    cache: "filesystem",
    search: { provider: "local" },

    sidebar: {
      // Getting Started: from "what is this" to a first rendered policy.
      "/getting-started/": [
        {
          text: "Getting Started",
          icon: "mdi:rocket-launch",
          prefix: "/getting-started/",
          items: [
            { text: "What it is", link: "overview", icon: "mdi:eye" },
            { text: "Install the plugins", link: "install", icon: "mdi:package-variant-closed" },
            { text: "Your first policy", link: "first-policy", icon: "mdi:file-document-edit-outline", badge: "10 min" },
          ],
        },
      ],

      // How-to Guides: task-oriented recipes.
      "/guides/": [
        {
          text: "Modelling a tailnet",
          icon: "mdi:sitemap-outline",
          collapsed: false,
          prefix: "/guides/",
          items: [
            { text: "The policy and its parts", link: "model-a-tailnet", icon: "mdi:file-tree-outline" },
            { text: "Users and groups", link: "users-and-groups", icon: "mdi:account-group" },
            { text: "Grants from the catalog", link: "catalog-grants", icon: "mdi:api" },
            { text: "Destinations", link: "destinations", icon: "mdi:target" },
          ],
        },
        {
          text: "Shipping a policy",
          icon: "mdi:source-pull",
          collapsed: false,
          prefix: "/guides/",
          items: [
            { text: "Publish to GitHub", link: "publish", icon: "mdi:github" },
            { text: "Check a change locally", link: "check-locally", icon: "mdi:console" },
            { text: "Restrict where policies come from", link: "restrict-locations", icon: "mdi:shield-lock-outline" },
          ],
        },
        {
          text: "Using the frontend",
          icon: "mdi:monitor-dashboard",
          collapsed: false,
          prefix: "/guides/",
          items: [{ text: "Read the policy console", link: "policy-console", icon: "mdi:view-dashboard-outline" }],
        },
      ],

      // Understanding: why the plugin works the way it does.
      "/understanding/": [
        {
          text: "Understanding",
          icon: "mdi:lightbulb",
          collapsed: false,
          prefix: "/understanding/",
          items: [
            { text: "From catalog to policy file", link: "catalog-to-policy", icon: "mdi:transit-connection-variant" },
            { text: "Why destinations are classified", link: "destination-classes", icon: "mdi:shape-outline" },
            { text: "How catalog grants are merged", link: "grant-merging", icon: "mdi:call-merge" },
          ],
        },
      ],

      // Reference: every field, annotation, key, endpoint and flag.
      "/reference/": [
        {
          text: "Catalog",
          icon: "mdi:book",
          collapsed: false,
          prefix: "/reference/",
          items: [
            { text: "kind: Tailscale", link: "tailscale-entity", icon: "mdi:file-certificate-outline" },
            { text: "Annotations", link: "annotations", icon: "mdi:tag-text-outline" },
            { text: "Relations", link: "relations", icon: "mdi:graph-outline" },
            { text: "Problems", link: "problems", icon: "mdi:alert-outline" },
          ],
        },
        {
          text: "Backend",
          icon: "mdi:server",
          collapsed: false,
          prefix: "/reference/",
          items: [
            { text: "Configuration", link: "configuration", icon: "mdi:file-cog-outline" },
            { text: "HTTP API", link: "http-api", icon: "mdi:api" },
            { text: "backstage-tailscale-diff", link: "cli", icon: "mdi:console" },
          ],
        },
        {
          text: "Frontend",
          icon: "mdi:application-outline",
          collapsed: false,
          prefix: "/reference/",
          items: [{ text: "Extensions", link: "frontend-extensions", icon: "mdi:puzzle-outline" }],
        },
      ],
    },

    markdown: {
      collapse: true,
      timeline: true,
      mermaid: true,
      image: {
        figure: true,
        lazyload: true,
        mark: true,
        size: true,
      },
    },

    watermark: false,
  }),
});
