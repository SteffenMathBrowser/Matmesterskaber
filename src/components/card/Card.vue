<script setup lang="ts">
defineProps<{ reverse: boolean }>();
</script>

<template>
  <div class="card bg-mat-white w-full flex" :class="[reverse ? 'flex-col-reverse' : 'flex-col']">
    <div class="p-4 flex flex-1 h-full max-h-72">
      <slot class="flex flex-1" name="left" />
    </div>
    <div class="p-4 flex flex-1 h-full max-h-72">
      <slot class="flex flex-1" name="right" />
    </div>
  </div>
</template>

<style scoped>
@media (min-width: 768px) {
  .card {
    display: flex;
    flex-direction: row;
  }
}
</style>
