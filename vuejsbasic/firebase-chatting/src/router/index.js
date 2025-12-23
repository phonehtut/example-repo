import { createRouter, createWebHistory } from 'vue-router'
import Auth from "../views/Auth.vue"
import Home from "@/views/Home.vue";
import {auth} from "@/firebase/config.js";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      "path": "/auth",
      "component": Auth,
      "name": "auth"
    },
    {
      "path": "/",
      "component": Home,
      "name": "home",
      beforeEnter: (to,from,next) => {
        let user = auth.currentUser

        if (!user) {
          next("/auth")
        } else {
          next()
        }
      }
    }
  ],
})

export default router
