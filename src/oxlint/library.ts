import { recommended } from "oxlint-plugin-case-police";

export default function library(): typeof recommended {
  return {
    extends: [recommended],
    categories: { correctness: "error" },
    options: { typeAware: true, typeCheck: true },
    plugins: ["unicorn", "typescript", "oxc", "import", "promise", "node"],
  };
}
