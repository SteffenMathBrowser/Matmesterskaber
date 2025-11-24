import { acceptHMRUpdate, defineStore } from "pinia";
import { ref } from "vue";
import { Languages, Themes } from "@/types";

export const useUserSettingsStore = defineStore("userSettingsStore", () => {
  const userSettings = ref<{ languageId: Languages; themeId: Themes }>({
    languageId: Languages.DANISH,
    themeId: Themes.LIGHT,
  });

  const showUserSettings = ref(false);

  const setThemeInHTMLTag = (themeId: Themes) => {
    const htmlTag = document.querySelector("html");
    const theme = themeId === Themes.LIGHT ? "light" : "dark";
    if (htmlTag) {
      htmlTag.setAttribute("data-theme", theme);
    }
  };

  return {
    userSettings,
    showUserSettings,
    setThemeInHTMLTag,
    setShowUserSettings: (show: boolean) => (showUserSettings.value = show),
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUserSettingsStore, import.meta.hot));
}
