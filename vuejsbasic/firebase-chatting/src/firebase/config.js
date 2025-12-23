import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
    apiKey: "AIzaSyDVUSWEX43-u_mYpkIQcr8aFNdgXf0rlEg",
    authDomain: "ing-firebase-chatting.firebaseapp.com",
    projectId: "ing-firebase-chatting",
    storageBucket: "ing-firebase-chatting.firebasestorage.app",
    messagingSenderId: "297526439296",
    appId: "1:297526439296:web:3db830a67c2ac17fada565"
};

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)

export const auth = getAuth(app)

