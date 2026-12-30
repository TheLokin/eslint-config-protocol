import type { TypedFlatConfigItem } from "../types/config"
import { GLOB_MDX, GLOB_SRC } from "../lib/globs"
import { interopDefault } from "../lib/utils"
import { createMarkdownCodeBlocksConfig } from "./markdown"

export async function mdx(
  options: {
    componentExts?: string[]
  } = {},
): Promise<TypedFlatConfigItem[]> {
  const { componentExts = [] } = options

  const pluginMdx = await interopDefault(import("eslint-plugin-mdx"))

  return [
    {
      name: "protocol/mdx/setup",
      plugins: {
        mdx: pluginMdx,
      },
    },
    {
      name: "protocol/mdx/rules",
      files: [GLOB_MDX],
      languageOptions: {
        ...pluginMdx.configs.flat.languageOptions,
        parserOptions: {
          ecmaFeatures: {
            jsx: true,
          },
        },
      },
      processor: pluginMdx.createRemarkProcessor({ lintCodeBlocks: true }),
      rules: {
        "mdx/remark": "warn",
        "no-unused-expressions": "error",
      },
    },
    createMarkdownCodeBlocksConfig({
      name: "protocol/mdx/disables/code",
      files: [`${GLOB_MDX}/${GLOB_SRC}`, ...componentExts.map((ext) => `${GLOB_MDX}/**/*.${ext}`)],
    }),
  ]
}
