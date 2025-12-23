import {ref} from "vue";
import {
    createUserWithEmailAndPassword,
    updateProfile,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "firebase/auth"
import { setDoc, doc, serverTimestamp } from 'firebase/firestore'
import router from "@/router/index.js";
import {auth, db} from "@/firebase/config.js";
import {useChat} from "@/composables/useChat.js";

const { setOnlineStatus } = useChat()

export const register = (name,email,password) => {
    const error = ref(null)
    const loading = ref(false)

    const handleSubmit = async () => {
        loading.value = true
        error.value = null
        try {
            const res = await createUserWithEmailAndPassword(auth, email.value, password.value)

            await updateProfile(res.user, {
                displayName: name.value
            })

            await setDoc(doc(db, "users", res.user.uid),{
                name: name.value,
                email: email.value,
                online: true,
                lastSeen: serverTimestamp()
            })

            router.push({"name": "home"})
        } catch (err)  {
            error.value = err
        } finally {
            loading.value = false
        }
    }

    return {error,loading,handleSubmit}
}

export const login = (email,password) => {
    const error = ref(null)
    const loading = ref(false)

    const handleSubmit = async () => {
        loading.value = true
        error.value = null
        try {
            await signInWithEmailAndPassword(auth, email.value, password.value)
            setOnlineStatus(false)
            router.push({"name": "home"})
        } catch (err) {
            error.value = err
        } finally {
            loading.value = false
        }
    }

    return {error,loading,handleSubmit}
}

export const logout = async () => {
    const error = ref(null)
    try {
        await signOut(auth)
        set
        router.push({"name": "auth"})
    } catch (err) {
        error.value = err
    }
}

export const getUser = () => {
    const user = ref(null)

    const handleGet = async () => {
        try {
            await onAuthStateChanged(auth, (u) => {
                if (u) {
                    user.value = u
                }
            })
        } catch (err) {
            console.error(err)
        }
    }

    return { user, handleGet }
}