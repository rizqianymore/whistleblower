import type { Config } from "@react-router/dev/config";

export default {
  // Pre-render static pages so index.html exists for Cloudflare Static Assets
  async prerender() {
    return ["/", "/developer", "/lapor", "/publikasi", "/staff"];
  },
} satisfies Config;
