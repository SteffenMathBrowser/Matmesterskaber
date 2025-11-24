<script setup lang="ts">
import { BApplicationWrapper } from "@firstnoodle-ui/bui";
import { useUserSettingsStore } from "./stores/user-settings-store";
import { storeToRefs } from "pinia";
import { Themes } from "@/types";

const userSettingsStore = useUserSettingsStore();
const { userSettings } = storeToRefs(userSettingsStore);
</script>

<template>
  <BApplicationWrapper :data-theme="userSettings.themeId === Themes.LIGHT ? 'light' : 'dark'">
    <RouterView />
  </BApplicationWrapper>
</template>

<style scoped></style>
