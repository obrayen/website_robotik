// IMPORTANT: replace the placeholders below with your Firebase project config
// To set up Firebase: https://firebase.google.com/docs/web/setup
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "REPLACE_WITH_APIKEY",
  authDomain: "REPLACE_WITH_AUTHDOMAIN",
  projectId: "REPLACE_WITH_PROJECTID",
  storageBucket: "REPLACE_WITH_STORAGEBUCKET",
  messagingSenderId: "REPLACE_WITH_SENDERID",
  appId: "REPLACE_WITH_APPID"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
