<script setup lang="ts">
import { BButton, BIcon } from "@firstnoodle-ui/bui";
defineEmits<{
  (e: "update:mobileShowMenu", value: boolean): void;
}>();
</script>

<template>
  <nav class="w-full flex flex-row justify-center">
    <div class="p-4 flex flex-row items-center justify-between w-full max-w-4xl">
      <div class="flex flex-row items-center gap-2">
        <BIcon name="pie-chart" class="w-4 h-4" />
        <h3>Matematikmester</h3>
      </div>
      <BButton
        class="hide-on-sm"
        variant="textSubtle"
        :icon="'hamburger'"
        @click="$emit('update:mobileShowMenu', true)"
      />
    </div>
  </nav>
</template>
