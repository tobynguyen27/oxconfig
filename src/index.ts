import library from "./oxfmt/library.ts";

const presets = { library };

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

export default createOxfmtConfig;
