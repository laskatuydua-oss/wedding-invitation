<template>
  <form @submit.prevent="submitComment" class="space-y-2 max-w-md mx-auto">
    <input v-model="name" placeholder="Nama" class="border p-2 w-full" required />
    <textarea v-model="message" placeholder="Ucapan..." class="border p-2 w-full" required></textarea>
    <button type="submit" class="bg-pink-500 text-white px-4 py-2 rounded w-full">Kirim</button>
  </form>
</template>

<script setup>
import { ref } from "vue";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

const name = ref("");
const message = ref("");

const submitComment = async () => {
  if (name.value && message.value) {
    await addDoc(collection(db, "comments"), {
      name: name.value,
      message: message.value,
      createdAt: serverTimestamp(),
    });
    name.value = "";
    message.value = "";
  }
};
</script>
