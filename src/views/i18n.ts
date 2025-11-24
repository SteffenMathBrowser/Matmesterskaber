import { Languages } from "@/types";
import type { Locale } from "@/utils";
import { getTranslations } from "@/utils";

export const k = {
  matematikmester: "B809BE8F-4526-4DC7-8567-D420EE80F5F5",
};

export const t: Locale<typeof k> = {
  [Languages.DANISH]: {
    matematikmester: "MATEMATIKMESTER",
  },
  [Languages.ENGLISH]: {
    matematikmester: "MathChampion",
  },
};

export const useT = () => {
  // ===================================
  // define keys which contain variables
  // ===================================
  const keysWithVariables = [] as Array<keyof typeof k>;

  return getTranslations<typeof k, typeof t>(k, t, keysWithVariables);
};
