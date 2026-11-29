import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC0VPssEoo1RgyVkBWEhUL7DhxcKYjQlws",
  authDomain: "productos-2a9a6.firebaseapp.com",
  projectId: "productos-2a9a6",
  storageBucket: "productos-2a9a6.firebasestorage.app",
  messagingSenderId: "582595439440",
  appId: "1:582595439440:web:0041f5db97eb5bd0895a55",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
