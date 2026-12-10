// @ts-check
import { defineConfig } from 'astro/config';

// WSM's own website. Static output, no JavaScript shipped by default,
// no third-party requests (docs/tech/showcase-site-spec.md, section 8).
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: {
    // One small stylesheet: inline it so the first view needs no extra request.
    inlineStylesheets: 'always',
  },
  devToolbar: { enabled: false },
});
