<template>
  <section class="py-16 bg-white" id="gallery">
    <div class="text-center mb-10" ref="galleryTitleRef">
      <h2 class="text-4xl font-heading text-pink-700">📸 Galeri Kami</h2>
      <p class="text-gray-600 font-medium">Momen manis kami</p>
    </div>

    <div class="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 px-4">
      <div
        v-for="(photo, index) in photos"
        :key="index"
        :ref="el => galleryRefs[index] = el"
        class="overflow-hidden rounded-2xl shadow-lg opacity-0 transform"
      >
        <img
          :src="photo"
          alt="Galeri"
          class="w-full h-64 object-cover hover:scale-105 transition-transform duration-500 ease-in-out"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const photos = [
  '/gallery/photo1.jpg',
  '/gallery/photo2.jpg',
  '/gallery/photo3.jpg',
  '/gallery/photo4.jpg',
]

const galleryRefs = ref([])
const galleryTitleRef = ref(null)

onMounted(() => {
  // Animasi judul galeri
  gsap.fromTo(
    galleryTitleRef.value,
    { y: -40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: galleryTitleRef.value,
        start: 'top 90%',
        toggleActions: 'play reset play reset',
      },
    }
  )

  // Animasi tiap foto
  galleryRefs.value.forEach((el, i) => {
    gsap.fromTo(
      el,
      {
        x: i % 2 === 0 ? -100 : 100,
        opacity: 0,
        filter: 'blur(6px)',
      },
      {
        x: 0,
        opacity: 1,
        filter: 'blur(0px)',
        delay: i * 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play reset play reset', // Muncul lagi tiap scroll
        },
      }
    )
  })
})
</script>
