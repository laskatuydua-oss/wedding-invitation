<template>
  <section class="relative text-center py-28 bg-gradient-to-b from-white to-pink-50">
    <div class="max-w-2xl mx-auto px-6">
      <!-- Nama Pasangan -->
      <h1 class="text-5xl md:text-6xl font-heading text-pink-700 leading-tight tracking-wide">
        <div class="capitalize">Aldi Ardiansyah</div>
        <div class="text-4xl md:text-5xl my-1">❤️</div>
        <div class="capitalize">Putri Agustina</div>
      </h1>

      <!-- Deskripsi Undangan -->
      <p class="mt-6 text-base md:text-lg text-gray-600 font-medium leading-relaxed">
        Dengan penuh cinta dan harapan,<br />
        Kami mengundang Anda menjadi saksi awal perjalanan hidup kami bersama.
      </p>

      <!-- Tombol Scroll -->
      <div class="mt-12">
        <button
          @click="scrollToCountdown"
          class="group inline-flex items-center gap-2 px-6 py-3 bg-pink-600 text-white font-semibold rounded-full shadow-lg hover:bg-pink-700 transition duration-300"
        >
          ⏳ Lihat Hitung Mundur
          <svg
            class="w-5 h-5 transform group-hover:translate-y-1 transition"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
const scrollToCountdown = () => {
  const countdownEl = document.getElementById("countdown-section");
  if (countdownEl) {
    countdownEl.scrollIntoView({ behavior: "smooth" });
  }
};
</script>
