import {onMounted, ref} from "vue";
import {
    onSnapshot,
    collection,
    getDocs,
    query,
    addDoc,
    serverTimestamp,
    where,
    orderBy,
    updateDoc,
    doc
} from "firebase/firestore"
import {auth, db} from "@/firebase/config.js";

export const useChat = () => {
    const users = ref([])
    const selectedUser = ref(null)
    const messages = ref([])

    onMounted(() => {
        onSnapshot(collection(db, "users"), (user) => {
            users.value = user.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })).filter(u => u.id !== auth.currentUser.uid)
        })
    })

    const getChatId = async (userId) => {

        const q = query(
            collection(db, "chats"),
            where("members", "array-contains", auth.currentUser.uid)
        )

        const snap = await getDocs(q)

        const existing = snap.docs.find(doc =>
            doc.data().members.includes(userId)
        )

        selectedUser.value = users.value.find(u => u.id === userId)

        if (existing) {
            listenMessages(existing.id)
            return existing.id
        }

        const chat = await addDoc(collection(db, "chats"), {
            members: [auth.currentUser.uid, userId],
            lastMessage: "",
            updatedAt: serverTimestamp()
        })

        selectedUser.value = users.value.find(u => u.id === userId)

        listenMessages(chat.id)

        return chat.id
    }

    const listenMessages = (chatId) => {
        onSnapshot(query(
            collection(db, "chats", chatId, "messages"),
            orderBy("createdAt")
        ), (snapshot) => {
            messages.value = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                fromMe: doc.data().senderId === auth.currentUser.uid,
            }))
        })
    }

    const setOnlineStatus = async (online) => {
        if (!auth.currentUser) return
        await updateDoc(doc(db, "users", auth.currentUser.uid), {
            online: online,
            lastOnline: serverTimestamp(),
        })
    }

    const sendMessage = async (message, chatId) => {
        if (!message.value) return

        const res = await addDoc(collection(db, "chats", chatId.value, "messages"), {
            text: message.value,
            senderId: auth.currentUser.uid,
            createdAt: serverTimestamp(),
        })

        await updateDoc(doc(db, "chats", chatId.value), {
            lastMessage: message.value,
            updatedAt: serverTimestamp(),
        })
    }

    return {users, getChatId, selectedUser, messages, setOnlineStatus, sendMessage}
}