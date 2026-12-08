import { unified } from "@astrojs/markdown-remark";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

const base = "/benedictus-web";

function remarkSitePaths() {
  return (tree) => {
    function prefixLinks(node) {
      const isDestination = ["link", "image", "definition"].includes(node.type);
      if (isDestination && /^\/(?!\/)/.test(node.url)) {
        node.url = base + node.url;
      }
      node.children?.forEach(prefixLinks);
    }
    prefixLinks(tree);
  };
}

export default defineConfig({
  site: "https://lukaazz.github.io",
  base,
  trailingSlash: "always",
  integrations: [react()],
  markdown: { processor: unified({ remarkPlugins: [remarkSitePaths], smartypants: false }) },
});
