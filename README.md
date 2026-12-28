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
