<script setup lang="ts">
import { Card } from "../card";
</script>

<template>
  <Card :reverse="true">
    <template #left>
      <img
        src="/img/math-ol.png"
        alt="Konceptet bag Matematikmesterskaberne"
        class="w-full h-auto object-cover rounded-md"
      />
    </template>
    <template #right>
      <div class="flex flex-col gap-2">
        <h5 class="text-2xl font-semibold border-b border-b-math-green-light pb-1">Hvorfor vælge os?</h5>
        <ul class="list-disc pl-4">
          <li>Dokumenteret effekt på motivation og selvværd</li>
          <li>Et stærkt, æstetisk og professionelt koncept, udviklet af matematiklærer</li>
          <li>I bliver forgangskommune for talentudvikling</li>
          <li>Lav risiko - stor værdi: Afholdes uden at belaste skolens drift eller lærernes tid</li>
        </ul>
      </div>
    </template>
  </Card>
</template>
