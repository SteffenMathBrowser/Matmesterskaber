<script setup lang="ts">
import { Card } from "../card";
</script>

<template>
  <Card :reverse="false">
    <template #left>
      <div class="flex flex-col gap-2">
        <h5 class="text-2xl font-semibold border-b border-b-math-green-light pb-1">Konceptet</h5>
        <p class="text-base">
          Matematikmesterskaberne er opbygget som en holdbaseret konkurrence, hvor hver deltagende skole stiller med et
          samlet matematikhold på 5 elever.
        </p>
        <p class="text-base">
          Konkurrencen er designet til at fremme samarbejde, kommunikation og strategisk problemløsning.
        </p>
        <p class="text-base">Holdet løser alle opgaver i fællesskab, og der afleveres én samlet besvarelse pr. hold.</p>
      </div>
    </template>
    <template #right>
      <img
        src="/img/math-award.jpg"
        alt="Konceptet bag Matematikmesterskaberne"
        class="w-full h-auto object-cover rounded-md"
      />
    </template>
  </Card>
</template>
