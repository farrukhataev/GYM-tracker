import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyBVi3-SswAhR1fFUIG5es8MJ4I9unjYn2Q",
  authDomain: "gym-training-78fa4.firebaseapp.com",
  projectId: "gym-training-78fa4",
  storageBucket: "gym-training-78fa4.firebasestorage.app",
  messagingSenderId: "739349702830",
  appId: "1:739349702830:web:31b951b4641c131778253f"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export {auth,db};




