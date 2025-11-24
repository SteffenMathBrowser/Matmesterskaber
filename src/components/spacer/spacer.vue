<script setup lang="ts">
defineProps<{ text: string }>();
</script>

<template>
  <div class="w-full h-24 flex flex-col bg-mat-white py-4">
    <div class="w-full h-full flex flex-row items-center justify-between bg-mat-green p-4">
      <h3 class="text-math-green-light">{{ text }}</h3>
      <div>IKON</div>
    </div>
  </div>
</template>
