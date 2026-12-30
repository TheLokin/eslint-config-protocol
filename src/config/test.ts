import type { TypedFlatConfigItem } from "../types/config"
import { GLOB_TESTS } from "../lib/globs"
import { interopDefault } from "../lib/utils"

export async function test(
  options: {
    isInEditor?: boolean
  } = {},
): Promise<TypedFlatConfigItem[]> {
  const { isInEditor = false } = options

  const pluginVitest = await interopDefault(import("@vitest/eslint-plugin"))

  return [
    {
      name: "protocol/test/setup",
      plugins: {
        test: pluginVitest,
      },
    },
    {
      name: "protocol/test/rules",
      files: [GLOB_TESTS],
      rules: {
        "test/consistent-test-it": ["error", { fn: "it", withinDescribe: "it" }],
        "test/no-focused-tests": [isInEditor ? "warn" : "error", { fixable: false }],
        "test/no-identical-title": "error",
        "test/no-import-node-test": "error",
        "test/prefer-hooks-in-order": "error",
        "test/prefer-lowercase-title": "error",
        "e18e/prefer-static-regex": "off",
        "no-unused-expressions": "off",
        "node/prefer-global/process": "off",
        "ts/explicit-function-return-type": "off",
      },
    },
  ]
}
