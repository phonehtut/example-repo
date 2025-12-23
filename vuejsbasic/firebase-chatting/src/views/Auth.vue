<template>
  <div class="container">
    <div class="tabs">
      <div
          class="tab"
          :class="{ active: isSignIn }"
          @click="isSignIn = true"
      >
        Sign In
      </div>
      <div
          class="tab"
          :class="{ active: !isSignIn }"
          @click="isSignIn = false"
      >
        Sign Up
      </div>
    </div>

    <h2>{{ isSignIn ? "Sign In" : "Sign Up" }}</h2>

    <span v-if="!isSignIn">
      <RegisterForn />
    </span>
    <span v-else>
      <LoginForm />
    </span>

    <p class="message">
      {{ isSignIn ? "Don't have an account?" : "Already have an account?" }}
      <a href="#" @click.prevent="isSignIn = !isSignIn">
        {{ isSignIn ? "Sign Up" : "Sign In" }}
      </a>
    </p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { register } from "../composables/useAuth.js"
import RegisterForn from "@/Components/RegisterForn.vue";
import LoginForm from "@/Components/LoginForm.vue";

const isSignIn = ref(true);
const name = ref("")
const email = ref("")
const password = ref("")

const {error,loading,handleSubmit} = register(name,email,password)
</script>

<style>
.container {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 350px;
  margin: 0 auto;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.tabs {
  display: flex;
  margin-bottom: 20px;
}

.tab {
  flex: 1;
  padding: 10px;
  text-align: center;
  background: #eee;
  cursor: pointer;
}

.tab.active {
  background: #007bff;
  color: white;
}

form {
  display: flex;
  flex-direction: column;
}

input {
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

button {
  padding: 10px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background: #0056b3;
}

.message {
  text-align: center;
  margin-top: 15px;
  font-size: 14px;
}

.message a {
  color: #007bff;
  text-decoration: none;
}

.message a:hover {
  text-decoration: underline;
}
</style>