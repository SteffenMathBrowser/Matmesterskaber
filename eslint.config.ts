import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript";
import pluginVue from "eslint-plugin-vue";
// import skipFormatting from "@vue/eslint-config-prettier/skip-formatting";

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    ignores: [
      "dist/",
      "dist-ssr/",
      "coverage/",
      "docs/",
    ],
  },
  {
    name: "app/files-to-lint",
    files: ["**/*.{ts,mts,tsx,vue}"],
  },

  pluginVue.configs["flat/essential"],
  vueTsConfigs.recommendedTypeChecked,


  {
    rules: {
      "vue/no-v-text-v-html-on-component": "off",
      "vue/multi-word-component-names": "off",
      "no-console": "error",
      "object-shorthand": ["error", "always"],
      "@typescript-eslint/no-redundant-type-constituents": "off",
    },
  },
  // skipFormatting,
);
