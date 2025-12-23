<script setup>
import NavBar from "@/Components/NavBar.vue";
import {onBeforeMount, onMounted} from "vue";
import {useChat} from "@/composables/useChat.js";

const { setOnlineStatus } = useChat()

onMounted(() => {
  window.addEventListener("focus", () => setOnlineStatus(true));

  window.addEventListener("blur", () => setOnlineStatus(false));

  setOnlineStatus(true)
})

onBeforeMount(() => {
  window.addEventListener("focus", () => setOnlineStatus(true));

  window.addEventListener("blur", () => setOnlineStatus(false));

  setOnlineStatus(true)
})
</script>

<template>
  <NavBar />
  <RouterView />
</template>

<style scoped>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f0f2f5;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.app {
  width: 100%;
}
</style>
