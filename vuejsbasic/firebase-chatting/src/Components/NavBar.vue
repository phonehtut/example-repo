<template>
  <nav class="navbar">
    <router-link to="/" class="logo">MyChat App</router-link>
    <div class="user-info" v-if="user">
      <span>Welcome, {{ user.displayName || user.email }}</span>
      <button @click="logout" class="logout-btn">Logout</button>
    </div>
  </nav>
</template>

<script setup>
import {auth} from "@/firebase/config.js";
import { logout } from "@/composables/useAuth.js";
import { getUser } from "@/composables/useAuth.js";
import {onMounted} from "vue";

const { user, handleGet } = getUser();

onMounted(() => {
  handleGet();
})
</script>

<style scoped>
.navbar {
  background: #007bff;
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

.logo:hover {
  opacity: 0.9;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logout-btn {
  background: rgba(255,255,255,0.2);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
}

.logout-btn:hover {
  background: rgba(255,255,255,0.3);
}
</style>