<template>
  <div class="user-list">
    <h3>Chats</h3>
    <ul>
      <li
          v-for="user in users"
          :key="user.id"
          :class="{ active: selectedUser?.id === user.id }"
          @click="chatId(user.id)"
      >
        <div class="avatar">{{ user.name[0] }}</div>
        <div class="info">
          <strong>{{ user.name }}</strong>
          <p>{{ user.lastMessage }}</p>
        </div>
        <small :class="{ online: user.online }">{{ user.online ? "Online" : "Offline" }}</small>
      </li>
    </ul>
  </div>
  <div class="chat-window">
    <div v-if="selectedUser" class="chat-header">
      <div class="avatar">{{ selectedUser.name[0] }}</div>
      <div>
        <strong>{{ selectedUser.name }}</strong>
        <small>
          <span v-if="selectedUser.online">Active Now</span>
          <span v-else>Offline</span>
        </small>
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

    <form @submit.prevent="messageSend" class="input-area" v-if="selectedUser">
      <input
          type="text"
          v-model="message"
          placeholder="Type a message..."
          autocomplete="off"
      />
      <button type="submit">Send</button>
    </form>
  </div>
</template>

<script setup>
import {useChat} from "@/composables/useChat.js";
import {ref} from "vue";

const message = ref("");
const _chatId = ref("");

const chatId = async (userId) => {
  _chatId.value = await getChatId(userId)
}

const messageSend = () => {
  sendMessage(message, _chatId)
  message.value = ""
}

const {users, getChatId, selectedUser, messages, sendMessage} = useChat()
</script>

<style scoped>
.user-list {
  width: 320px;
  background: #fff;
  border-right: 1px solid #ddd;
  display: flex;
  flex-direction: column;
}

h3 {
  padding: 20px;
  margin: 0;
  font-size: 1.1rem;
  color: #333;
  border-bottom: 1px solid #eee;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  overflow-y: auto;
}

li {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  position: relative;
}

li:hover {
  background: #f5f5f5;
}

li.active {
  background: #e7f3ff;
}

.avatar {
  width: 50px;
  height: 50px;
  background: #007bff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.3rem;
  margin-right: 15px;
}

.info {
  flex: 1;
  min-width: 0;
}

.info strong {
  display: block;
  font-size: 1rem;
}

.info p {
  margin: 4px 0 0;
  font-size: 0.9rem;
  color: #666;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

small.online {
  color: #28a745;
  font-weight: bold;
}

small:not(.online) {
  color: #999;
}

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
  padding: 5px;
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