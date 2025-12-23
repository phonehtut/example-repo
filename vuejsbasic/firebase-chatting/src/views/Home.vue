<template>
  <div class="home">
    <div class="chat-container">
      <UserList />
    </div>
  </div>
</template>

<script setup>
import UserList from "@/Components/UserList.vue";
import ChatWindow from "@/Components/ChatWindow.vue";
</script>

<style scoped>
.home {
  height: 100vh;
  background: #f0f2f5;
}

.chat-container {
  display: flex;
  height: 100%;
  max-width: 1200px;
  margin: 0 auto;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);
}
</style>