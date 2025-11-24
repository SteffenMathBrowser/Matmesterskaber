import { useUserSettingsStore } from "@/stores/user-settings-store";
import { Languages } from "@/types";
import { getActivePinia, storeToRefs } from "pinia";
import { computed } from "vue";

export type Locale<T> = {
  [key in Languages]: T;
};

const getTranslateFunction = <K extends string>(k: Record<K, string>, t: Locale<Record<K, string>>) => {
  const languageToUse = computed<Languages>(() => {
    const activePinia = getActivePinia();
    if (activePinia) {
      const store = useUserSettingsStore(activePinia);
      const currentLanguage = storeToRefs(store).userSettings.value.languageId;
      return currentLanguage;
    }
    return Languages.DANISH;
  });

  const getT = (key: keyof typeof k): string => {
    return t[languageToUse.value][key];
  };

  const getTWithVariables = (key: keyof typeof k, inputVariable: Record<string, string>): string => {
    let translation = getT(key);

    Object.keys(inputVariable).forEach((variableName) => {
      const variablePlaceholder = `{{ ${variableName} }}`;
      translation = translation.replace(new RegExp(variablePlaceholder, "g"), inputVariable[variableName] ?? "");
    });

    return translation;
  };

  return { getT, getTWithVariables };
};

export type InputObject = Record<string, string>;

export function isTFunction(value: unknown): value is (input: InputObject) => string {
  return typeof value === "function";
}

export const getTranslations = <K extends Record<string, string>, T extends Locale<K>>(
  keys: K,
  translations: T,
  keysWithVariables: Array<keyof K>,
) => {
  const { getT, getTWithVariables } = getTranslateFunction(keys, translations);
  return computed(() => {
    const text: Record<keyof typeof keys, string> = {} as Record<keyof typeof keys, string>;
    const textFunc: Record<keyof typeof keys, (input: InputObject) => string> = {} as Record<
      keyof typeof keys,
      (input: InputObject) => string
    >;

    for (const key in keys) {
      const keyName = key as keyof typeof keys;
      if (keysWithVariables.includes(keyName)) {
        textFunc[keyName] = (input: InputObject) => getTWithVariables(keyName as string, input);
        continue;
      }
      text[key as keyof typeof keys] = getT(key as string);
    }

    const t = {
      ...text,
      ...textFunc,
    };

    return t;
  });
};
