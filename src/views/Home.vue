<script setup lang="ts">
import { Intro } from "@/components/intro";
import { useT } from "./i18n";
import { Spacer, Explanation, Concept, WhyChoose, Footer } from "@/components";
import { ref } from "vue";
const t = useT();

const mobileShowMenu = ref(false);
</script>
<template>
  <div class="w-screen h-screen flex flex-col overflow-auto">
    <main class="flex flex-1 flex-row w-full justify-center bg-mat-green">
      <div class="w-full flex flex-1 flex-col max-w-4xl">
        <Intro />
        <Explanation />
        <Spacer text="" />
        <Concept />
        <Spacer text="En særlig indsats til dygtige elever" />
        <WhyChoose />
        <Footer />
      </div>
    </main>
  </div>
</template>

<style scoped>
@media (min-width: 768px) {
  .hide-on-sm {
    display: none;
  }
}
</style>
