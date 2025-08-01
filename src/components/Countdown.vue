<template>
  <section ref="countdownSection" class="py-10">
    <h2 class="text-2xl md:text-3xl font-heading text-pink-600 mb-6">⏳ Menuju Hari Bahagia</h2>
    <div class="flex justify-center gap-4 flex-wrap text-center">
      <div v-for="(value, label, index) in timeLeft" :key="label" :ref="el => animatedRefs[index] = el" class="bg-white shadow-lg rounded-xl p-4 w-20">
        <div class="text-2xl font-bold text-pink-700">{{ value }}</div>
        <div class="text-xs text-gray-600 mt-1">{{ label }}</div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'

const countdownSection = ref(null)
const animatedRefs = []

// Target date: 15 Mei 2026
const targetDate = new Date("2026-05-15T00:00:00")
const timeLeft = ref({
  Hari: 0,
  Jam: 0,
  Menit: 0,
  Detik: 0
})

function updateCountdown() {
  const now = new Date()
  const diff = targetDate - now

  if (diff <= 0) return

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  timeLeft.value = {
    Hari: days,
    Jam: hours,
    Menit: minutes,
    Detik: seconds
  }
}

let interval = null

onMounted(() => {
  updateCountdown()
  interval = setInterval(updateCountdown, 1000)

  // Animasi masuk
  gsap.from(animatedRefs, {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
  })
})

onBeforeUnmount(() => {
  clearInterval(interval)
})
</script>

<style scoped>
.font-heading {
  font-family: 'Dancing Script', cursive;
}
</style>
