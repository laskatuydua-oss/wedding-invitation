<template>
  <div class="space-y-3 max-w-md mx-auto">
    <div
      v-for="comment in comments"
      :key="comment.id"
      class="border p-3 rounded shadow bg-white"
    >
      <p class="font-semibold">{{ comment.name }}</p>
      <p>{{ comment.message }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

const comments = ref([]);

onMounted(() => {
  const q = query(collection(db, "comments"), orderBy("createdAt", "desc"));
  onSnapshot(q, (snapshot) => {
    comments.value = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  });
});
</script>
