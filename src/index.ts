import library from "./oxfmt/library.ts";
import oxlintLibrary from "./oxlint/library.ts";

const presets = { library };
const oxlintPresets = { library: oxlintLibrary };

export function createOxfmtConfig({
  type = "library",
  sortImport,
  sortPackageJson,
  sortTailwind,
}: {
  type?: keyof typeof presets;
  sortImport?: boolean;
  sortPackageJson?: boolean;
  sortTailwind?: boolean;
} = {}) {
  const preset = presets[type];
  return {
    ...preset,
    sortImports: sortImport ?? preset.sortImports,
    sortPackageJson: sortPackageJson ?? preset.sortPackageJson,
    sortTailwindcss: sortTailwind ?? preset.sortTailwindcss,
  };
}

export function createOxlintConfig({
  type = "library",
  viteplus = false,
}: {
  type?: keyof typeof oxlintPresets;
  viteplus?: boolean;
} = {}): ReturnType<typeof oxlintLibrary> {
  const preset = oxlintPresets[type]();
  if (!viteplus) return preset;

  return {
    ...preset,
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { ...preset.rules, "vite-plus/prefer-vite-plus-imports": "off" },
  };
}

export default createOxfmtConfig;
