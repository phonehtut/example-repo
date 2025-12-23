<template>
  <div class="chat-window">
    <div v-if="selectedUser" class="chat-header">
      <div class="avatar">{{ selectedUser.name[0] }}</div>
      <div>
        <strong>{{ selectedUser.name }}</strong>
        <small>Active now</small>
      </div>
    </div>

    <div v-else class="placeholder">
      <p>Select a chat to start messaging</p>
    </div>

    <div class="messages" v-if="selectedUser">
      <div
          v-for="msg in messages"
          :key="msg.id"
          :class="['message', msg.fromMe ? 'mine' : 'other']"
      >
        <div class="bubble">{{ msg.text }}</div>
        <small class="time">{{ msg.time }}</small>
      </div>
    </div>

    <form @submit.prevent="sendMessage" class="input-area" v-if="selectedUser">
      <input
          type="text"
          v-model="newMessage"
          placeholder="Type a message..."
          autocomplete="off"
      />
      <button type="submit">Send</button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useChat } from "@/composables/useChat.js";

// Get selected user from global (simple for demo)
const { selectedUser } = useChat();

console.log(selectedUser.value)

watch(
    () => window.selectedChatUser,
    (user) => {
      selectedUser.value = user;
      if (user) loadFakeMessages(user.id);
    },
    { immediate: true }
);

console.log(selectedUser.value);

// Fake messages per user
const messages = ref([]);
const newMessage = ref("");

const fakeMessageSets = {
  1: [
    { id: 1, text: "Hi there!", fromMe: false, time: "2:28 PM" },
    { id: 2, text: "Hey Alice! All good?", fromMe: true, time: "2:29 PM" },
    { id: 3, text: "Yes, just chilling 😊", fromMe: false, time: "2:30 PM" },
  ],
  2: [
    { id: 1, text: "Did you submit the report?", fromMe: false, time: "1:10 PM" },
    { id: 2, text: "Yes, just now!", fromMe: true, time: "1:12 PM" },
  ],
  3: [
    { id: 1, text: "Check this out 😂", fromMe: false, time: "Yesterday" },
    { id: 2, text: "Haha that's gold!", fromMe: true, time: "Yesterday" },
  ],
  4: [
    { id: 1, text: "Coffee tomorrow?", fromMe: false, time: "Mon" },
    { id: 2, text: "Sure! 10 AM?", fromMe: true, time: "Mon" },
  ],
};

const loadFakeMessages = (userId) => {
  messages.value = fakeMessageSets[userId] || [];
};

const sendMessage = () => {
  if (!newMessage.value.trim()) return;

  const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  messages.value.push({
    id: messages.value.length + 1,
    text: newMessage.value,
    fromMe: true,
    time: now,
  });

  newMessage.value = "";

  // Fake reply after 1 second
  setTimeout(() => {
    messages.value.push({
      id: messages.value.length + 1,
      text: "Nice! Sounds good 😄",
      fromMe: false,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
  }, 1000);
};
</script>

<style scoped>
.chat-window {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.chat-header {
  padding: 15px 20px;
  border-bottom: 1px solid #ddd;
  display: flex;
  align-items: center;
  background: #f8f9fa;
}

.chat-header .avatar {
  width: 45px;
  height: 45px;
  background: #007bff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: bold;
  margin-right: 15px;
}

.chat-header small {
  display: block;
  color: #28a745;
  font-size: 0.9rem;
}

.placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
  font-size: 1.2rem;
}

.messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message {
  max-width: 70%;
  align-self: flex-start;
}

.message.mine {
  align-self: flex-end;
}

.bubble {
  padding: 10px 16px;
  border-radius: 18px;
  background: #e9e9eb;
  word-wrap: break-word;
}

.mine .bubble {
  background: #007bff;
  color: white;
}

.time {
  font-size: 0.75rem;
  color: #888;
  margin-top: 4px;
  text-align: right;
}

.input-area {
  display: flex;
  padding: 15px;
  border-top: 1px solid #ddd;
  background: #f9f9f9;
}

.input-area input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 30px;
  font-size: 1rem;
}

.input-area button {
  margin-left: 10px;
  padding: 0 24px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  font-size: 1rem;
}

.input-area button:hover {
  background: #0056b3;
}
</style>