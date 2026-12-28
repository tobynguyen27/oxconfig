# Oxconfig

A collection of personal and opinionated Oxc configurations.

## Oxfmt

Create `oxfmt.config.ts` to use the default `library` preset:

```ts
import createOxfmtConfig from "@tobyngn/oxconfig";

export default createOxfmtConfig();
```

Import and `package.json` sorting are on by default. Tailwind class sorting is off. Pass options
to change these settings. The factory is also available as a named export:

```ts
import { createOxfmtConfig } from "@tobyngn/oxconfig";

export default createOxfmtConfig({ sortImport: false, sortPackageJson: false, sortTailwind: true });
```

## Oxlint

Use Node.js 24 or newer for the bundled Case Police plugin.

For standalone Oxlint, install `@tobyngn/oxconfig`, `oxlint`, and `oxlint-tsgolint` as dev
dependencies. Create `oxlint.config.ts` and run `oxlint` from your project:

```ts
import { createOxlintConfig } from "@tobyngn/oxconfig";

export default createOxlintConfig({ type: "library" });
```

For Vite+, install `@tobyngn/oxconfig` and `vite-plus` as dev dependencies. Set `lint` in
`vite.config.ts` and run `vp lint` from your project:

```ts
import { createOxlintConfig } from "@tobyngn/oxconfig";
import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: createOxlintConfig({ viteplus: true }),
});
```

`type` defaults to `"library"`. This preset treats Oxlint's default correctness rules as errors and
always enables type-aware linting and TypeScript compiler checks. It enables the `import`,
`promise`, and `node` plugins alongside Oxlint's defaults, and includes Case Police's recommended
casing warnings. Pass `viteplus: true` to register the Vite+ plugin and disable
`vite-plus/prefer-vite-plus-imports`. The preset omits both Vite+ settings by default.

The preset applies the same rules to source, tests, and config files. Include the files you lint in
a TypeScript project with a `tsconfig.json`.
