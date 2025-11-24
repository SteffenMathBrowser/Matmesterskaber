<script setup lang="ts">
defineProps<{
  mobileShowMenu: boolean;
}>();
</script>
<template>
  <div v-if="mobileShowMenu" class="hide-on-sm absolute top-0 left-0 w-screen h-screen z-50 bg-white">
    <transition name="fade">
      <div v-if="mobileShowMenu" class="p-4 absolute top-0 left-0 w-full h-full flex flex-col gap-4">
        <nav class="w-full flex flex-row justify-center">
          <div class="flex flex-row items-center justify-between w-full max-w-4xl">
            <div class="flex flex-row items-center gap-2">
              <BIcon name="pie-chart" class="w-4 h-4" />
              <h3>MATEMATIKMESTERSKABER</h3>
            </div>

            <BButton class="hide-on-sm" variant="textSubtle" :icon="'close'" @click="mobileShowMenu = false" />
          </div>
        </nav>
        <BButton variant="textSubtle" class="w-full justify-start" label="link 1" />
        <BButton variant="textSubtle" class="w-full justify-start" label="link 2" />
        <BButton variant="textSubtle" class="w-full justify-start" label="link 3" />
        <BButton variant="textSubtle" class="w-full justify-start" label="link 4" />
      </div>
    </transition>
  </div>
</template>
