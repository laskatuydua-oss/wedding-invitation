import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";

// 👉 Tambahkan ini:
import { MotionPlugin } from "@vueuse/motion";

const app = createApp(App);

// 👉 Aktifkan plugin animasi:
app.use(MotionPlugin);

app.mount("#app");
