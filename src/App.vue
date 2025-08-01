<template>
  <div class="font-body bg-gradient-to-b from-pink-50 to-white text-center min-h-screen">
    
    <!-- 🎬 Hero Sinematik -->
    <HeroSection />

    <!-- ⏳ Countdown -->
    <section id="countdown-section" class="mt-8 px-4">
  <Countdown />
    </section>

    <!-- 📍 Lokasi Acara -->
    <section class="mt-10 px-4">
      <Location />
    </section>

    <!-- 📸 Galeri Momen -->
    <section class="mt-10 px-4">
      <Gallery />
    </section>

    <!-- 💝 Cerita Cinta -->
    <section class="mt-10 px-4">
      <LoveStory />
    </section>
    
    <!-- 💌 Komentar & Doa -->
    <section class="bg-white shadow-xl rounded-3xl p-6 max-w-xl mx-auto mt-12 border border-pink-100">
      <h2 class="text-3xl font-heading text-pink-700 mb-4">💬 Ucapan & Doa</h2>
      <CommentForm />
      <div class="mt-6">
        <CommentList />
      </div>
    </section>

    <!-- 🧾 Footer -->
    <footer class="text-xs text-gray-500 mt-12 p-6">
      © 2026 <span class="font-semibold text-pink-600">Aldi & Putri</span> — Website dibuat dengan ❤️
    </footer>

    <!-- 🎵 Musik Latar -->
    <audio autoplay loop hidden>
      <source src="/cinta_terakhir.mp3" type="audio/mpeg" />
    </audio>
  </div>
</template>

<script setup>
import HeroSection from "./components/HeroSection.vue";
import Countdown from "./components/Countdown.vue";
import Location from "./components/Location.vue";
import Gallery from "./components/Gallery.vue";
import LoveStory from "./components/LoveStory.vue";
import CommentForm from "./components/CommentForm.vue";
import CommentList from "./components/CommentList.vue";
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script&family=Inter:wght@400;700&family=Great+Vibes&display=swap');

:root {
  --pink-soft: #fce7f3;
  --pink-strong: #ec4899;
}

body {
  font-family: 'Inter', sans-serif;
  background-color: #fffafa;
  color: #333;
}

h1, h2, h3 {
  font-family: 'Dancing Script', cursive;
  letter-spacing: 0.5px;
}

.font-heading {
  font-family: 'Great Vibes', cursive;
}
</style>
