<template>
  <section class="py-10 px-4 bg-pink-100">
    <h2 class="text-3xl font-heading text-pink-700 mb-8">💝 Cerita Cinta Kami</h2>
    
    <div class="relative border-l-4 border-pink-500 pl-6 space-y-10">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="relative"
        v-motion
        :initial="{ opacity: 0, x: -50 }"
        :enter="{ opacity: 1, x: 0, transition: { delay: index * 0.3 } }"
      >
        <div class="absolute -left-6 top-1.5 w-4 h-4 bg-pink-500 rounded-full"></div>
        <h3 class="text-xl font-bold text-pink-700">{{ step.title }}</h3>
        <p class="text-sm text-gray-700">{{ step.date }}</p>
        <p class="mt-2 text-gray-600">{{ step.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    title: "Awal Bertemu",
    date: "2020",
    description: "Kami bertemu pertama kali di kampus, saat ospek berlangsung.",
  },
  {
    title: "Mulai Serius",
    date: "2021",
    description: "Hubungan kami makin dekat, banyak momen manis yang kami lewati.",
  },
  {
    title: "Lamaran",
    date: "Mei 2025",
    description: "Di hadapan keluarga, kami resmi bertunangan.",
  },
  {
    title: "Menuju Hari H",
    date: "15 Mei 2026",
    description: "Kami menantikan hari bahagia bersama orang tercinta.",
  },
];
</script>

<style scoped>
section {
  scroll-margin-top: 100px;
}
</style>
