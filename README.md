# Oxconfig

A collection of personal and opinionated Oxc configurations.

## Oxfmt

Create `oxfmt.config.ts` to use the default `library` preset:

```ts
import createOxfmtConfig from "@tobyngn/oxconfig";

export default createOxfmtConfig();
```

```ts
import { createOxfmtConfig } from "@tobyngn/oxconfig";

export default createOxfmtConfig({ sortImport: false, sortPackageJson: false, sortTailwind: true });
```

## Oxlint

For JS/TS library project:

```ts
import { createOxlintConfig } from "@tobyngn/oxconfig";

export default createOxlintConfig({ type: "library" });
```

For Vite+:

```ts
import { createOxlintConfig } from "@tobyngn/oxconfig";
import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: createOxlintConfig({ viteplus: true }),
});
```
